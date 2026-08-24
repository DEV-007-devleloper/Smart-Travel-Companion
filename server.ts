import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { SAMPLE_DESTINATIONS, getDestinationById } from './src/data/destinations.ts';
import { predictCrowd } from './src/lib/mlPrediction.ts';
import { DayType, WeatherType } from './src/types.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Lazy Gemini AI client instantiation
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  if (aiClient) return aiClient;
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('GEMINI_API_KEY environment variable is not set. Using intelligent fallback knowledgebase.');
    return null;
  }
  try {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
    return aiClient;
  } catch (error) {
    console.error('Failed to initialize GoogleGenAI client:', error);
    return null;
  }
}

async function generateTravelAssistantResponse(
  ai: GoogleGenAI,
  systemInstruction: string,
  userPrompt: string
): Promise<{ text: string; provider: string }> {
  // Try gemini-3.7-flash first, and seamlessly fall back to gemini-3.1-flash-lite if 503 or capacity spike occurs
  const candidateModels = ['gemini-3.7-flash', 'gemini-3.1-flash-lite'];

  for (const model of candidateModels) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: [
          {
            role: 'user',
            parts: [{ text: userPrompt }]
          }
        ],
        config: {
          systemInstruction,
          temperature: 0.7,
          topP: 0.95
        }
      });

      const replyText = response.text?.trim();
      if (replyText) {
        return { text: replyText, provider: model };
      }
    } catch (err: any) {
      console.warn(`Model ${model} temporarily unavailable (${err?.status || err?.message || 'busy'}), checking next model or local fallback...`);
    }
  }

  throw new Error('All AI models temporarily busy');
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // 1. Health check endpoint
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      service: 'Smart Tourist Companion API',
      timestamp: new Date().toISOString(),
      hasGeminiApiKey: Boolean(process.env.GEMINI_API_KEY)
    });
  });

  // 2. Destinations list endpoint
  app.get('/api/destinations', (_req: Request, res: Response) => {
    res.json({
      destinations: SAMPLE_DESTINATIONS,
      count: SAMPLE_DESTINATIONS.length
    });
  });

  // 3. Specific destination & crowd prediction endpoint
  app.post('/api/predict', (req: Request, res: Response) => {
    try {
      const { destinationId, targetHour, dayType, weather, month } = req.body;
      const destination = getDestinationById(destinationId || 'kashi-vishwanath') || SAMPLE_DESTINATIONS[0];
      
      const prediction = predictCrowd({
        destination,
        targetHour: typeof targetHour === 'number' ? targetHour : undefined,
        dayType: dayType as DayType,
        weather: weather as WeatherType,
        month: typeof month === 'number' ? month : undefined
      });

      res.json({
        success: true,
        destination,
        prediction
      });
    } catch (err: any) {
      console.error('Prediction API Error:', err);
      res.status(500).json({ success: false, error: err.message || 'Prediction failed' });
    }
  });

  // 4. AI Travel Assistant Chat endpoint
  app.post('/api/chat', async (req: Request, res: Response) => {
    const { message, contextDestinationId, history = [] } = req.body;

    if (!message || typeof message !== 'string') {
      res.status(400).json({ error: 'Message text is required.' });
      return;
    }

    const currentDestination = contextDestinationId ? getDestinationById(contextDestinationId) : null;
    const allDestinationsSummary = SAMPLE_DESTINATIONS.map(
      (d) => `${d.name} (${d.category}): Capacity ${d.maxCapacity}, Baseline Crowd ~${d.baseAverageCrowd}, Hours: ${d.openingHours}. Best: ${d.bestKnownFor}`
    ).join('\n');

    // System prompt grounding the assistant in Varanasi tourism, crowd management, safety, and local culture
    const systemInstruction = `You are the "Smart Tourist Companion AI Travel Assistant", an expert, polite, and deeply knowledgeable local travel guide for tourists visiting Varanasi and historic Indian cultural hubs.

Your primary mission is to help tourists make informed, comfortable, and safe travel decisions by advising them on:
1. When to visit to avoid extreme crowds.
2. How to sequence itineraries logically based on geographic proximity and crowd trends.
3. Practical tips (shoes, locker requirements, boat ride negotiations, Aarti timings, photography rules).
4. Safety precautions (crowd bottlenecks, heat hydration, ghat steps, respecting sacred rituals).

Current destination in focus: ${currentDestination ? `${currentDestination.name} (${currentDestination.tagline})` : 'General Varanasi Explorer'}
Available Destination Knowledgebase:
${allDestinationsSummary}

Guidelines for responses:
- Be warm, concise, and structured (use markdown bullet points, bold highlights, and clear time-stamps).
- Always include a helpful "Crowd & Safety Tip" or "Best Time Recommendation".
- If the user asks for an itinerary, give a structured timeline with realistic travel and visit durations.
- If asked about sacred places (like Manikarnika Ghat or Kashi Vishwanath), mention cultural etiquette and dress codes respectfully.
- Keep answers engaging and easy to read on mobile devices.`;

    const ai = getGeminiClient();

    if (ai) {
      try {
        const userPrompt = `User Question: "${message}"\nFocus destination context: ${currentDestination ? currentDestination.name : 'Varanasi'}`;
        const result = await generateTravelAssistantResponse(ai, systemInstruction, userPrompt);

        const suggestions = [
          'What is the best time to visit Kashi Vishwanath?',
          'Suggest a 1-day crowd-optimized itinerary.',
          'What should I visit after Sarnath?',
          'How safe is Dashashwamedh Ghat during Aarti?'
        ];

        res.json({
          reply: result.text,
          suggestions,
          provider: result.provider
        });
        return;
      } catch (err: any) {
        console.warn('Gemini cloud models temporarily unavailable, seamlessly activating local expert knowledgebase:', err?.message || err);
      }
    }

    // High-quality local expert fallback system (active when API key is unavailable, during transient network spikes, or offline)
    const lower = message.toLowerCase();
    let reply = '';
    const suggestions = [
      'What should I visit after Sarnath?',
      'Plan a 1-day trip in Varanasi',
      'What is the best time to visit Kashi Vishwanath?',
      'Suggest nearby attractions from Dashashwamedh'
    ];

    if (lower.includes('sarnath') && (lower.includes('after') || lower.includes('next'))) {
      reply = `**Recommended Next Stops After Sarnath:**

Since Sarnath is in the northeastern sector (~10 km from the main ghats), here is the most logical route:

1. **Ramnagar Fort & Museum** (Sandstone royal citadel & Chunar craft) — *~35 min by taxi*.
2. **Kashi Vishwanath Corridor** — *Late afternoon (3:30 PM - 5:00 PM)* when crowd levels drop by ~28% compared to morning.
3. **Dashashwamedh Ghat Evening Aarti** — *Arrive by 5:30 PM* for a prime seating spot on the river steps or a wooden boat.

**Smart Tip:** Sarnath's Archaeological Museum is air-conditioned and peaceful during mid-day heat.`;
    } else if (lower.includes('1-day') || lower.includes('1 day') || lower.includes('one day') || lower.includes('itinerary') || lower.includes('plan')) {
      reply = `**✨ Crowd-Optimized 1-Day Varanasi Itinerary:**

* **🌅 5:00 AM – 7:00 AM | Assi Ghat (Subah-e-Banaras)**
  Experience tranquil morning Vedic chanting, classical music, and sunrise boat rowing. Crowd: **Low (~450 people)** | Safety: **94/100**.
* **🛕 8:00 AM – 10:00 AM | Kashi Vishwanath Corridor**
  Morning Darshan through the wide Ganga Corridor. Pre-book Sugam Darshan to avoid general queues. Crowd: **Moderate**.
* **🍲 10:30 AM – 12:00 PM | Local Breakfast & Heritage Walk**
  Enjoy hot Kachori-Jalebi at Ram Bhandar or sweet Banarasi Thandai at Godowlia.
* **☸️ 1:30 PM – 4:00 PM | Sarnath Buddhist Complex & Museum**
  Tranquil Deer Park & Dhamek Stupa during the quietest afternoon window (~650 people).
* **🪔 5:45 PM – 7:45 PM | Dashashwamedh Ghat (Grand Ganga Aarti)**
  Witness the synchronized multi-tiered brass lamp ceremony. Board a registered boat by 5:30 PM for unobstructed views.
* **🌙 8:30 PM | Banarasi Paan & Dinner**
  Relax with classic Banarasi cuisine at riverfront rooftops.`;
    } else if (lower.includes('kashi vishwanath') || lower.includes('darshan') || lower.includes('temple')) {
      reply = `**Best Time & Tips for Kashi Vishwanath Temple:**

* **🏆 Optimal Visiting Window:** **1:30 PM – 3:30 PM** or **4:00 AM – 6:00 AM**
  * *Why:* Footfall is **~35% lower** than the morning and evening Aarti peak queues.
  * *Safety Score:* **82/100 (Good / Spacious)**
* **📋 Essential Preparation:**
  * Deposit mobile phones, leather belts, and smartwatches in authorized locker rooms at Gate No. 4 or corridor entry.
  * Keep ID proof handy if purchasing Sugam Darshan tickets.
  * Dress code: Modest traditional or comfortable attire recommended.`;
    } else if (lower.includes('safety') || lower.includes('safe') || lower.includes('crowd')) {
      reply = `**🛡️ Tourist Safety & Crowd Advisory:**

* **Ghat Steps:** Stone steps near the waterline gather algae and moisture; wear rubber-soled, non-slip footwear.
* **Evening Aarti Density:** Dashashwamedh Ghat reaches **85%+ capacity (2,500+ people)** between 6:15 PM and 7:30 PM. Keep wallet/phone in zipped inner pockets and hold hands with children.
* **Boat Safety:** Only board boats equipped with visible orange life jackets and approved registration numbers.
* **Locker & Touts:** Use only official police-assisted or shrine board token counters.`;
    } else if (lower.includes('food') || lower.includes('eat') || lower.includes('dish') || lower.includes('budget')) {
      reply = `**🍲 Must-Try Authentic Varanasi Delicacies:**

1. **Kachori Sabzi & Jalebi** at Ram Bhandar (Thattheri Bazar) or Chachi ki Dukan (Lanka).
2. **Malaiyyo (Winter Specialty)** — Frothy, saffron-infused milk dessert topped with pistachios.
3. **Banarasi Lassi** — Thick clay-cup (kulhad) curd topped with rabri and malai at Blue Lassi / Pahalwan Lassi.
4. **Tamatar Chaat & Palak Chaat** at Kashi Chaat Bhandar (Godowlia).
5. **Authentic Banarasi Meetha Paan** at Keshav Tambool Bhandar.`;
    } else {
      reply = `I am here to guide your visit to Varanasi! 

Here are some helpful insights:
* **Current Top Recommendation:** Visit **Sarnath** or **Assi Ghat** during morning/early afternoon for peaceful exploration.
* **Evening Highlight:** Reserve time for the 6:30 PM **Dashashwamedh Ghat Maha Aarti**.
* **Crowd Alert:** Temple corridors experience high rush during morning Mangala Aarti (3:00 AM - 6:00 AM) and evening Sandhya Aarti (7:00 PM - 9:00 PM).

Feel free to ask me to plan a custom trip, recommend nearby street food, or check safety conditions for any attraction!`;
    }

    res.json({
      reply,
      suggestions,
      provider: 'local-knowledgebase'
    });
  });

  // 5. Trip plan generator endpoint
  app.post('/api/trip-plan', (req: Request, res: Response) => {
    try {
      const { durationHours = 8, startingDestinationId = 'assi-ghat', pace = 'Balanced' } = req.body;
      const startDest = getDestinationById(startingDestinationId) || SAMPLE_DESTINATIONS[4]; // Assi Ghat

      let selectedPlaces = [...SAMPLE_DESTINATIONS];
      // Put starting dest first
      selectedPlaces = [startDest, ...selectedPlaces.filter((d) => d.id !== startDest.id)];

      // Limit based on hours
      const placeCount = durationHours <= 4 ? 2 : durationHours <= 8 ? 4 : 5;
      const chosen = selectedPlaces.slice(0, placeCount);

      let currentHour = 6; // Start at 6:00 AM
      const stops = chosen.map((d, index) => {
        const visitDuration = pace === 'Relaxed' ? 120 : pace === 'Fast-Paced' ? 60 : 90;
        const timeLabel = `${currentHour > 12 ? currentHour - 12 : currentHour}:00 ${currentHour >= 12 ? 'PM' : 'AM'}`;
        
        const prediction = predictCrowd({ destination: d, targetHour: currentHour });
        currentHour = (currentHour + Math.round(visitDuration / 60) + 1) % 24;

        return {
          time: timeLabel,
          destinationId: d.id,
          destinationName: d.name,
          category: d.category,
          durationMinutes: visitDuration,
          predictedCrowd: prediction.currentCrowd,
          crowdDensity: prediction.crowdDensityLevel,
          safetyScore: prediction.safetyScore,
          notes: d.travelerTips[0] || 'Enjoy the cultural heritage and scenic sights.',
          travelTimeToNextMin: index < chosen.length - 1 ? 15 : undefined,
          travelModeToNext: index < chosen.length - 1 ? 'Auto-Rickshaw / Walking' : undefined
        };
      });

      const avgSafety = Math.round(stops.reduce((acc, s) => acc + s.safetyScore, 0) / stops.length);

      res.json({
        success: true,
        tripPlan: {
          id: `plan-${Date.now()}`,
          title: `${durationHours}-Hour Varanasi Smart Discovery`,
          pace,
          durationHours,
          totalPlaces: stops.length,
          averageSafetyScore: avgSafety,
          stops,
          summary: `Carefully sequenced route starting at ${startDest.name}, designed to visit sacred shrines and cultural ghats during minimal queue hours.`,
          smartCrowdTip: 'By following this sequence, you avoid peak temple queues at noon and reach the riverfront in time for the 6:30 PM sunset Aarti.',
          budgetEstimate: `₹400 – ₹800 per person (including boat transit and local snacks)`
        }
      });
    } catch (err: any) {
      console.error('Trip plan API error:', err);
      res.status(500).json({ error: err.message || 'Failed to generate trip plan' });
    }
  });

  // Vite integration
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Smart Tourist Companion Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
