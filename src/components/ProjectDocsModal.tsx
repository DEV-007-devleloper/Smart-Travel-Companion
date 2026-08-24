import React, { useState } from 'react';
import {
  BookOpen, X, Code, Database, Cpu, ShieldCheck, Sparkles,
  GitBranch, Terminal, Layers, CheckCircle2, ChevronRight, Copy, Check,
  AlertTriangle, Compass, Wifi, WifiOff, HelpCircle
} from 'lucide-react';

interface ProjectDocsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectDocsModal: React.FC<ProjectDocsModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'ml' | 'safety' | 'gemini' | 'viva'>('overview');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (key: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(key);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const sections = [
    { id: 'overview', label: '1. Problem & Architecture', icon: Layers },
    { id: 'ml', label: '2. Random Forest ML Model', icon: Cpu },
    { id: 'safety', label: '3. Safety, Ranking & Offline', icon: ShieldCheck },
    { id: 'gemini', label: '4. Gemini AI & Integration', icon: Sparkles },
    { id: 'viva', label: '5. Viva Guide & Scope', icon: HelpCircle }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#12151C] border border-[#2D3748] w-full max-w-4xl max-h-[92vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden text-gray-100">
        
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-[#1F2937] flex items-center justify-between bg-[#0A0C10]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#1A1F26] text-[#D4AF37] border border-[#D4AF37]/30">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base sm:text-xl font-serif font-bold text-white">
                Technical Documentation & Viva Guide
              </h2>
              <p className="text-xs text-gray-400">
                Machine Learning Specs, Formulations, Offline PWA, and Academic Review Reference
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-[#1A1F26] hover:bg-[#2D3748] text-gray-400 hover:text-white border border-[#2D3748] transition-colors"
            aria-label="Close Documentation"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#1F2937] bg-[#0A0C10] overflow-x-auto p-2 gap-1.5 scrollbar-none">
          {sections.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-[#D4AF37] text-black shadow-md font-bold'
                    : 'text-gray-400 hover:text-white hover:bg-[#1A1F26]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Body Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 text-sm">
          
          {/* TAB 1: PROBLEM STATEMENT, SOLUTION & ARCHITECTURE */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              
              {/* Problem Statement Card */}
              <div className="bg-[#1A1F26] border border-[#D4AF37]/30 p-4 sm:p-5 rounded-2xl space-y-2">
                <div className="flex items-center gap-2 text-[#D4AF37]">
                  <Compass className="w-4 h-4" />
                  <h3 className="font-bold text-base font-serif">1. Problem Statement</h3>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Historic cultural tourism hubs like Varanasi suffer from extreme over-tourism, unpredictable temple queues, bottleneck congestions in narrow heritage alleys (galis), and lack of real-time safety advisories for first-time visitors. Traditional tourism guides are static and cannot predict diurnal footfall peaks (such as morning poojas or Ganga Aarti surges) or provide safety guidance under varying weather and calendar conditions.
                </p>
              </div>

              {/* Proposed Solution Card */}
              <div className="bg-[#1A1F26] border border-[#2D3748] p-4 sm:p-5 rounded-2xl space-y-2">
                <div className="flex items-center gap-2 text-emerald-400">
                  <Sparkles className="w-4 h-4" />
                  <h3 className="font-bold text-base font-serif text-white">2. Proposed Solution</h3>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">
                  <strong>Smart Tourist Companion</strong> is an intelligent, full-stack tourist guidance and crowd prediction platform. It integrates a 40-tree Random Forest Regression model that predicts hourly footfall based on time, calendar cycles, and weather; a dynamic crowd safety scoring engine; daylight-optimized visit window calculators; a multi-stop crowd-optimized itinerary builder; verified emergency helplines; offline PWA resilience; and an intelligent Gemini AI Travel Assistant.
                </p>
              </div>

              {/* Major System Features */}
              <div className="space-y-3">
                <h4 className="font-bold text-white text-xs uppercase tracking-wider">3. Major Application Modules:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#0A0C10] border border-[#2D3748]">
                    <span className="font-bold text-[#D4AF37] block">👥 ML Crowd Prediction Engine</span>
                    <span className="text-gray-400 text-[11px]">Ensemble Random Forest regression forecasting footfall & queues across 24-hour diurnal curves.</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0A0C10] border border-[#2D3748]">
                    <span className="font-bold text-emerald-400 block">🛡️ Dynamic Safety Center</span>
                    <span className="text-gray-400 text-[11px]">Real-time density safety scores (0–100) paired with one-tap verified Varanasi emergency helplines.</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0A0C10] border border-[#2D3748]">
                    <span className="font-bold text-cyan-300 block">✨ Smart Recommendation Studio</span>
                    <span className="text-gray-400 text-[11px]">Multi-criteria ranking engine balancing crowd suitability, safety index, and diurnal match.</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0A0C10] border border-[#2D3748]">
                    <span className="font-bold text-amber-300 block">🗺️ Smart Trip Planner</span>
                    <span className="text-gray-400 text-[11px]">Automated multi-stop schedule optimizer with transit backtrack minimization and plain-language reasoning.</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0A0C10] border border-[#2D3748]">
                    <span className="font-bold text-indigo-400 block">🤖 Gemini AI Travel Assistant</span>
                    <span className="text-gray-400 text-[11px]">Context-grounded natural language assistance with prompt engineering and local fallback rules.</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0A0C10] border border-[#2D3748]">
                    <span className="font-bold text-teal-300 block">📶 Offline-First Architecture</span>
                    <span className="text-gray-400 text-[11px]">Zero-dependency in-browser ML inference & local emergency guides functioning without internet.</span>
                  </div>
                </div>
              </div>

              {/* Folder & File Structure */}
              <div className="space-y-3">
                <h4 className="font-bold text-white text-xs uppercase tracking-wider">4. Modular File Architecture:</h4>
                <div className="bg-[#0A0C10] p-4 rounded-2xl border border-[#2D3748] font-mono text-xs text-[#D4AF37] space-y-1 overflow-x-auto">
                  <p>📁 /</p>
                  <p>├── 📄 server.ts               # Express Backend + Gemini API + ML Prediction Routes</p>
                  <p>├── 📁 src/</p>
                  <p>│   ├── 📄 types.ts             # Global TypeScript Interfaces (Destination, Prediction, Safety)</p>
                  <p>│   ├── 📁 data/</p>
                  <p>│   │   ├── 📄 destinations.ts   # Varanasi Destination Dataset & Historical Baselines</p>
                  <p>│   │   └── 📄 emergencyData.ts   # Emergency Helplines & Safety Guidelines</p>
                  <p>│   ├── 📁 lib/</p>
                  <p>│   │   ├── 📁 ml/</p>
                  <p>│   │   │   ├── 📄 inference.ts       # Zero-dependency Random Forest Decision Tree Engine</p>
                  <p>│   │   │   └── 📄 modelWeights.json  # Serialized 40 Decision Trees & Training Metrics</p>
                  <p>│   │   ├── 📄 mlPrediction.ts   # Multi-Factor ML Regression & Safety Scoring Bridge</p>
                  <p>│   │   ├── 📄 recommendationEngine.ts # Phase 4 Smart Ranking & Personalization Engine</p>
                  <p>│   │   ├── 📄 itineraryPlanner.ts # Phase 5 Smart Trip Planner & Route Optimization</p>
                  <p>│   │   └── 📄 useNetworkStatus.ts # Phase 6 Offline Detection Hook & Local State Sync</p>
                  <p>│   ├── 📁 components/</p>
                  <p>│   │   ├── 📄 Navbar.tsx        # Header & Navigation with Offline Indicator</p>
                  <p>│   │   ├── 📄 HeroSection.tsx   # Search, Autocomplete & Simulation Parameters</p>
                  <p>│   │   ├── 📄 DestinationCard.tsx  # Tourism Card Component</p>
                  <p>│   │   ├── 📄 SmartRecommendationsSection.tsx # Phase 4 Smart Recommendation Studio</p>
                  <p>│   │   ├── 📄 DestinationDashboard.tsx # Comprehensive Crowd, Safety & Nearby Hub</p>
                  <p>│   │   ├── 📄 CrowdPredictionStudio.tsx # City-wide Comparative Matrix & Forecast Studio</p>
                  <p>│   │   ├── 📄 TripPlannerView.tsx  # AI Crowd-Optimized Itinerary Generator</p>
                  <p>│   │   ├── 📄 SafetyCenterView.tsx # ML Safety Score & Emergency Helplines Hub</p>
                  <p>│   │   ├── 📄 AiAssistantView.tsx  # Gemini-Powered Travel Assistant Chat UI</p>
                  <p>│   │   ├── 📄 ProjectDocsModal.tsx # Technical Architecture Reference Modal</p>
                  <p>│   │   └── 📄 Footer.tsx        # Application Footer</p>
                  <p>│   ├── 📄 App.tsx              # Main State Controller & View Router</p>
                  <p>│   └── 📄 main.tsx             # React Application Bootstrap</p>
                  <p>└── 📄 package.json          # Node.js Full-Stack Configuration</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ML CROWD PREDICTION ENGINE */}
          {activeTab === 'ml' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="font-bold text-white text-base font-serif">Trained Random Forest Regression Engine</h3>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full font-bold">
                  scikit-learn 1.2.1 • 40 Trees • Zero Dependencies
                </span>
              </div>

              {/* Synthetic Dataset Disclaimer Banner */}
              <div className="bg-amber-500/15 border border-amber-500/40 p-4 rounded-2xl space-y-1.5 text-xs text-amber-200">
                <div className="flex items-center gap-2 font-bold text-amber-300">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>Important Academic & Dataset Disclaimer</span>
                </div>
                <p className="leading-relaxed">
                  The prototype model is trained on an engineered synthetic dataset (12,000 samples) capturing real-world Varanasi footfall dynamics, Aarti surges, weekend tourist multipliers (+28%), festive pilgrim influx (+62%), and monsoon reductions. <strong>For real-world municipal or commercial deployment, the model should be retrained using empirical sensor, turnstile, or ticketing data.</strong>
                </p>
              </div>

              {/* Evaluation Metrics Card */}
              <div className="bg-[#1A1F26] border border-[#D4AF37]/30 p-4 rounded-2xl space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h4 className="font-bold text-white text-xs uppercase tracking-wider">Holdout Test Set Evaluation (20% Split):</h4>
                  <span className="text-[10px] text-gray-400 font-mono">2,400 test samples / 9,600 training samples</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-center font-mono">
                  <div className="bg-[#12151C] p-3 rounded-xl border border-[#2D3748]">
                    <span className="text-[10px] text-gray-400 uppercase block">R² Score (Coeff. of Det.)</span>
                    <span className="text-emerald-400 font-bold text-base">0.9672</span>
                    <span className="text-[9px] text-gray-500 block mt-0.5">High variance explained</span>
                  </div>
                  <div className="bg-[#12151C] p-3 rounded-xl border border-[#2D3748]">
                    <span className="text-[10px] text-gray-400 uppercase block">Root Mean Squared Error (RMSE)</span>
                    <span className="text-cyan-300 font-bold text-base">174.19</span>
                    <span className="text-[9px] text-gray-500 block mt-0.5">Penalizes large outliers</span>
                  </div>
                  <div className="bg-[#12151C] p-3 rounded-xl border border-[#2D3748]">
                    <span className="text-[10px] text-gray-400 uppercase block">Mean Absolute Error (MAE)</span>
                    <span className="text-amber-300 font-bold text-base">107.87</span>
                    <span className="text-[9px] text-gray-500 block mt-0.5">Average visitor discrepancy</span>
                  </div>
                </div>
                <p className="text-[11px] text-gray-400 italic">
                  * Note: In academic regression evaluation, R² represents the <strong>Coefficient of Determination</strong> (variance proportion explained), not a classification accuracy percentage.
                </p>
              </div>

              {/* Feature Vector & Encoding Pipeline */}
              <div className="space-y-3 text-xs text-gray-300">
                <h4 className="font-bold text-white text-xs uppercase tracking-wider">Feature Selection & Vectorization (6 Dimensions):</h4>
                <div className="bg-[#0A0C10] p-4 rounded-2xl border border-[#2D3748] font-mono text-xs text-[#D4AF37] space-y-1.5">
                  <p className="text-cyan-300">// Feature Vector X [6 Dimensions]:</p>
                  <p>X[0] = Destination_Index&nbsp;&nbsp;[0: Kashi Vishwanath, 1: Sarnath, 2: Dashashwamedh, 3: Ramnagar, 4: Assi, 5: Manikarnika]</p>
                  <p>X[1] = Hour_of_Day&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[0 to 23 - diurnal curve with Aarti peaks]</p>
                  <p>X[2] = Day_Type_Index&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[0: Weekday, 1: Weekend (+28%), 2: Festival/Holiday (+62%)]</p>
                  <p>X[3] = Month_of_Year&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[0 to 11 - winter peak season vs summer lull]</p>
                  <p>X[4] = Weather_Index&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[0: Clear, 1: Pleasant, 2: Hot/Humid (-18%), 3: Rainy (-32%)]</p>
                  <p>X[5] = Holiday_Flag&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[0: Regular Day, 1: Public/Gazetted Holiday]</p>
                </div>

                <h4 className="font-bold text-white text-xs uppercase tracking-wider pt-2">Zero-Dependency TypeScript Tree Traversal:</h4>
                <p className="leading-relaxed">
                  The trained 40 scikit-learn decision trees are exported into a compact recursive JSON hierarchy (<code>modelWeights.json</code>). Client and server infer predictions natively via recursive binary tree branching without external Python or heavy runtime dependencies:
                </p>
                <div className="bg-[#0A0C10] p-3 rounded-xl border border-[#2D3748] font-mono text-[11px] text-emerald-400">
                  Predicted_Crowd = (1 / 40) × Σ Tree_i.Traverse(X)&nbsp;&nbsp;&nbsp;&nbsp;// Evaluates 40 decision trees
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SAFETY, RECOMMENDATIONS & OFFLINE */}
          {activeTab === 'safety' && (
            <div className="space-y-5">
              <h3 className="font-bold text-white text-base font-serif">Safety Formulas, Smart Ranking & Offline Architecture</h3>

              {/* Safety Score Formula */}
              <div className="bg-[#0A0C10] p-4 rounded-2xl border border-[#2D3748] font-mono text-xs text-cyan-400 space-y-2">
                <p className="font-bold text-[#D4AF37]">// 1. Dynamic ML Safety Score Equation (0 to 100)</p>
                <p>Capacity_Ratio = Predicted_Crowd / Max_Physical_Capacity;</p>
                <p>Safety_Score = Clamp(95 - (Capacity_Ratio × 70) - Night_Alley_Penalty, 8, 98);</p>
                <p className="text-gray-400">// Clear differentiation: ML Safety Score is algorithmically computed; Emergency contacts are verified official numbers.</p>
              </div>

              {/* Smart Ranking Formula */}
              <div className="bg-[#0A0C10] p-4 rounded-2xl border border-[#2D3748] font-mono text-xs text-green-400 space-y-2">
                <p className="font-bold text-[#D4AF37]">// 2. Transparent Multi-Criteria Ranking Algorithm (Phase 4)</p>
                <p>Recommendation_Score = (W_Crowd × S_Crowd) + (W_Safety × S_Safety) + (W_Time × S_Time);</p>
                <p className="text-gray-400">// Baseline Weights: 45% Crowd Suitability • 30% Safety Index • 25% Best-Time Alignment</p>
              </div>

              {/* Itinerary Optimizer */}
              <div className="space-y-2 text-xs text-gray-300">
                <h4 className="font-bold text-white text-xs uppercase tracking-wider">3. Trip Planner Route & Time Optimization:</h4>
                <p className="leading-relaxed">
                  The optimizer verifies opening/closing constraints, computes geographical distance matrices, and schedules stops to avoid peak crowds (e.g., placing Dashashwamedh Ghat at evening Aarti and Assi Ghat at sunrise Subah-e-Banaras).
                </p>
              </div>

              {/* Offline PWA Resilience */}
              <div className="bg-[#1A1F26] p-4 rounded-2xl border border-teal-500/30 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-teal-300 font-bold">
                  <Wifi className="w-4 h-4" />
                  <span>4. Offline-First Resilience (Phase 6)</span>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  Real-time network state detection via <code>useNetworkStatus</code> hook. When offline, all Random Forest inference calculations, destination dashboards, crowd matrices, and emergency helplines run 100% locally from bundled application state.
                </p>
              </div>
            </div>
          )}

          {/* TAB 4: GEMINI AI INTEGRATION */}
          {activeTab === 'gemini' && (
            <div className="space-y-5">
              <h3 className="font-bold text-white text-base font-serif">Gemini API Integration & Server Architecture</h3>

              <p className="text-xs text-gray-300 leading-relaxed">
                The AI Travel Assistant communicates securely via an Express backend endpoint (<code>POST /api/chat</code>) utilizing the official <code>@google/genai</code> TypeScript SDK with <code>gemini-3.7-flash</code> and automatic fallback handling.
              </p>

              <pre className="bg-[#0A0C10] p-4 rounded-2xl border border-[#2D3748] font-mono text-xs text-[#D4AF37] overflow-x-auto whitespace-pre">
{`// Server-side implementation (server.ts)
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
});

// Generates contextual answers with prompt grounding
const response = await ai.models.generateContent({
  model: 'gemini-3.7-flash',
  contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
  config: { systemInstruction: VARANASI_GUIDE_PROMPT }
});`}
              </pre>

              <div className="bg-[#1A1F26] p-4 rounded-2xl border border-[#2D3748] text-xs text-gray-300 space-y-2">
                <h4 className="font-bold text-white">Graceful Fallback Handling:</h4>
                <p>
                  If the API key is not configured or in an offline environment, the system seamlessly activates a local rule-based expert system, guaranteeing zero application crashes during presentations or testing.
                </p>
              </div>
            </div>
          )}

          {/* TAB 5: VIVA GUIDE, LIMITATIONS & FUTURE SCOPE */}
          {activeTab === 'viva' && (
            <div className="space-y-5">
              <h3 className="font-bold text-white text-base font-serif">College Viva Q&A, Project Limitations & Future Scope</h3>

              {/* Viva Rapid-Fire Q&A */}
              <div className="space-y-3">
                <h4 className="font-bold text-[#D4AF37] text-xs uppercase tracking-wider">Top Viva Questions & Answers:</h4>
                
                <div className="space-y-2.5 text-xs text-gray-300">
                  <div className="bg-[#1A1F26] p-3 rounded-xl border border-[#2D3748]">
                    <p className="font-bold text-white">Q1: Why choose Random Forest over a Single Decision Tree or Linear Regression?</p>
                    <p className="text-gray-400 mt-1">Ans: Random Forest averages 40 decorrelated decision trees, significantly mitigating overfitting, handling non-linear diurnal patterns, and capturing complex feature interactions between weather, day types, and hours.</p>
                  </div>

                  <div className="bg-[#1A1F26] p-3 rounded-xl border border-[#2D3748]">
                    <p className="font-bold text-white">Q2: How does the model run in the browser without Python?</p>
                    <p className="text-gray-400 mt-1">Ans: The scikit-learn decision trees are exported as a serialized JSON graph of node split thresholds (<code>modelWeights.json</code>). A lightweight TypeScript function traverses the binary tree recursively in sub-millisecond time.</p>
                  </div>

                  <div className="bg-[#1A1F26] p-3 rounded-xl border border-[#2D3748]">
                    <p className="font-bold text-white">Q3: What is the difference between R² and Accuracy?</p>
                    <p className="text-gray-400 mt-1">Ans: In continuous regression problems, footfall is a numerical value, not a discrete class. The R² score (0.9672) is the Coefficient of Determination measuring the proportion of variance explained. MAE (107.87) and RMSE (174.19) measure absolute numerical error.</p>
                  </div>
                </div>
              </div>

              {/* Project Limitations */}
              <div className="bg-[#1A1F26] p-4 rounded-2xl border border-amber-500/30 space-y-2 text-xs text-gray-300">
                <h4 className="font-bold text-amber-300 uppercase tracking-wider">Project Limitations:</h4>
                <ul className="list-disc pl-5 space-y-1 text-gray-400">
                  <li>Current baseline dataset uses synthetic historical modeling and requires empirical calibration for real-world deployment.</li>
                  <li>Real-time traffic delays between ghats are simulated via distance-speed formulas rather than live municipal GPS feeds.</li>
                  <li>Gemini conversational features require cloud connectivity (though local heuristic fallback operates offline).</li>
                </ul>
              </div>

              {/* Future Scope */}
              <div className="bg-[#1A1F26] p-4 rounded-2xl border border-emerald-500/30 space-y-2 text-xs text-gray-300">
                <h4 className="font-bold text-emerald-400 uppercase tracking-wider">Recommended Future Scope:</h4>
                <ul className="list-disc pl-5 space-y-1 text-gray-400">
                  <li><strong>Live IoT Vision Sensors:</strong> Integrate camera-based pedestrian counting streams via WebSockets.</li>
                  <li><strong>Multi-City Scaling:</strong> Expand dataset schema to cover Agra, Jaipur, Ayodhya, and Delhi heritage corridors.</li>
                  <li><strong>Dynamic Ticket Integration:</strong> Link with temple e-darshan portals for automatic slot booking.</li>
                </ul>
              </div>

            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-[#0A0C10] border-t border-[#1F2937] flex items-center justify-between text-xs text-gray-400">
          <span>Smart Tourist Companion • BTech CSE Capstone Project</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#D4AF37] text-black font-bold uppercase tracking-wider text-xs hover:bg-[#c49f2e] transition-colors"
          >
            Close Documentation
          </button>
        </div>

      </div>
    </div>
  );
};
