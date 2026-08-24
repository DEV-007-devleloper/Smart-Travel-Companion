import { Destination } from '../types';

export const SAMPLE_DESTINATIONS: Destination[] = [
  {
    id: 'kashi-vishwanath',
    name: 'Kashi Vishwanath Temple',
    shortName: 'Kashi Vishwanath',
    tagline: 'The Sacred Golden Temple of Lord Shiva on the Holy Banks of Ganga',
    category: 'Spiritual & Temples',
    location: 'Vishwanath Gali, Lahori Tola, Varanasi, Uttar Pradesh 221001',
    city: 'Varanasi',
    coordinates: { lat: 25.3109, lng: 83.0107 },
    rating: 4.9,
    reviewCount: 48200,
    openingHours: '3:00 AM – 11:00 PM (Aarti Timings Apply)',
    openTimeHour: 3,
    closeTimeHour: 23,
    entryFee: 'Free (Special Darshan passes: ₹300 - ₹500)',
    bestKnownFor: 'Jyotirlinga Darshan, Ganga Corridor, Spiritual Serenity',
    description: 'One of the most revered Hindu shrines dedicated to Lord Shiva, Kashi Vishwanath stands as the spiritual heart of Varanasi. The recently inaugurated Kashi Vishwanath Corridor directly connects the holy temple complex to the ghats of the Ganges River with expansive pedestrian walkways.',
    historicalSignificance: 'Mentioned in ancient Puranas, reconstructed by Queen Ahilyabai Holkar of Indore in 1780. The iconic gold spire was donated by Maharaja Ranjit Singh in 1839.',
    travelerTips: [
      'Mobile phones and electronic gadgets must be deposited in official lockers outside.',
      'VIP Sugam Darshan tickets can be pre-booked online to skip long general queues.',
      'Early morning (4:00 AM – 6:00 AM) and afternoon (1:30 PM – 3:30 PM) have noticeably lower queue times.'
    ],
    safetyGuidelines: [
      'Follow designated security queues within the Corridor.',
      'Keep hydrated during hot summer hours in the queue pavilions.',
      'Wheelchair assistance is readily accessible via Gate No. 4.'
    ],
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['Holy Temple', 'Ganga Corridor', 'Spiritual', 'Must Visit', 'Ancient Heritage'],
    maxCapacity: 3500,
    baseAverageCrowd: 1450,
    peakHours: ['6:00 AM – 9:00 AM', '6:00 PM – 9:00 PM'],
    // Hourly distribution curve (0 to 23 hours)
    hourlyDistributionCoeff: [
      0.05, 0.1, 0.2, 0.75, 1.35, 1.45, 1.6, 1.5, 1.2, 0.95,
      0.8, 0.75, 0.7, 0.65, 0.7, 0.85, 1.1, 1.45, 1.7, 1.55,
      1.15, 0.6, 0.25, 0.1
    ],
    nearbyAttractions: [
      {
        id: 'dashashwamedh-ghat',
        name: 'Dashashwamedh Ghat',
        category: 'Ghats & Riverside',
        distanceKm: 0.7,
        travelTimeMin: { walking: 9, auto: 6, taxi: 8 },
        description: 'The liveliest and oldest ghat, famous for the magnificent evening Ganga Aarti ritual.',
        image: 'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Walk via the corridor after temple darshan to catch sunset boat rides.'
      },
      {
        id: 'manikarnika-ghat',
        name: 'Manikarnika Ghat',
        category: 'Spiritual & Heritage',
        distanceKm: 0.9,
        travelTimeMin: { walking: 11, auto: 8, taxi: 10 },
        description: 'The legendary primary cremation ghat where perpetual holy pyres symbolize liberation (Moksha).',
        image: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Observe respectfully from boat or elevated walkways; no photography permitted.'
      },
      {
        id: 'assi-ghat',
        name: 'Assi Ghat',
        category: 'Cultural & Riverside',
        distanceKm: 3.2,
        travelTimeMin: { walking: 40, auto: 15, taxi: 18 },
        description: 'Vibrant southern ghat renowned for morning yoga, classical music, and Subah-e-Banaras.',
        image: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Take a hand-rowed boat from Dashashwamedh to Assi Ghat for panoramic ghat views.'
      },
      {
        id: 'sarnath',
        name: 'Sarnath Buddhist Complex',
        category: 'Historical & Heritage',
        distanceKm: 10.5,
        travelTimeMin: { walking: 130, auto: 35, taxi: 28 },
        description: 'Where Lord Buddha preached his first sermon (Dharmachakra Pravartana) after enlightenment.',
        image: 'https://images.unsplash.com/photo-1590076215667-875d4ef2d7ee?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Best paired for an afternoon cultural tour with museum visit.'
      }
    ]
  },
  {
    id: 'sarnath',
    name: 'Sarnath Buddhist Complex & Deer Park',
    shortName: 'Sarnath',
    tagline: 'The Tranquil Cradle of Buddhism and the Ashoka Lion Capital',
    category: 'Historical & Heritage',
    location: 'Sarnath, Varanasi, Uttar Pradesh 221007',
    city: 'Varanasi',
    coordinates: { lat: 25.3811, lng: 83.0214 },
    rating: 4.8,
    reviewCount: 22100,
    openingHours: '6:00 AM – 6:00 PM (Archaeological Museum closed Fridays)',
    openTimeHour: 6,
    closeTimeHour: 18,
    entryFee: '₹25 for Indians, ₹300 for Foreign Tourists (Museum: ₹5)',
    bestKnownFor: 'Dhamek Stupa, Ashoka Pillar, Deer Park, Archaeological Museum',
    description: 'Located 10 km northeast of Varanasi city center, Sarnath is one of the four principal pilgrimage sites of Buddhism. Here, under tranquil deer gardens, Gautama Buddha taught the Four Noble Truths and Eightfold Path.',
    historicalSignificance: 'Home to the massive 43.6m Dhamek Stupa constructed during the Gupta Dynasty (500 CE) and the National Emblem of India (Lion Capital of Ashoka, 250 BCE).',
    travelerTips: [
      'The Archaeological Museum right opposite the monument holds the original Lion Capital and is air-conditioned.',
      'Hire a verified ASI audio guide or authorized guide for deep historical context.',
      'Winters and early afternoons on weekdays provide the quietest and most meditative atmosphere.'
    ],
    safetyGuidelines: [
      'Paved paths suitable for elders and strollers throughout the deer park.',
      'Stay on designated heritage trails and do not climb ruins.',
      'Shaded benches and drinking water kiosks are located across the perimeter.'
    ],
    image: 'https://images.unsplash.com/photo-1590076215667-875d4ef2d7ee?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1590076215667-875d4ef2d7ee?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1627894006066-b45785089304?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['UNESCO Tentative', 'Buddhism', 'Dhamek Stupa', 'Museum', 'Peaceful Gardens'],
    maxCapacity: 2800,
    baseAverageCrowd: 780,
    peakHours: ['11:00 AM – 1:00 PM', '3:30 PM – 5:30 PM'],
    hourlyDistributionCoeff: [
      0.0, 0.0, 0.0, 0.0, 0.0, 0.05, 0.25, 0.45, 0.7, 1.05,
      1.3, 1.45, 1.35, 1.15, 1.25, 1.5, 1.4, 0.6, 0.1, 0.0,
      0.0, 0.0, 0.0, 0.0
    ],
    nearbyAttractions: [
      {
        id: 'kashi-vishwanath',
        name: 'Kashi Vishwanath Temple',
        category: 'Spiritual & Temples',
        distanceKm: 10.5,
        travelTimeMin: { walking: 130, auto: 35, taxi: 28 },
        description: 'Prime Shiva shrine in central Varanasi on Ganga riverbanks.',
        image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Combine morning Sarnath tour with late afternoon Vishwanath Darshan.'
      },
      {
        id: 'ramnagar-fort',
        name: 'Ramnagar Fort & Museum',
        category: 'Historical & Fort',
        distanceKm: 16.0,
        travelTimeMin: { walking: 190, auto: 45, taxi: 38 },
        description: '18th-century sandstone fortress overlooking the river with vintage car and weapon exhibits.',
        image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Catch a scenic taxi via the Malviya Bridge.'
      }
    ]
  },
  {
    id: 'dashashwamedh-ghat',
    name: 'Dashashwamedh Ghat',
    shortName: 'Dashashwamedh',
    tagline: 'The Epicenter of Sacred Ganga Aarti and Timeless Riverfront Life',
    category: 'Ghats & Riverside',
    location: 'Dashashwamedh Ghat Rd, Godowlia, Varanasi, Uttar Pradesh 221001',
    city: 'Varanasi',
    coordinates: { lat: 25.3076, lng: 83.0106 },
    rating: 4.9,
    reviewCount: 54300,
    openingHours: 'Open 24 Hours (Grand Ganga Aarti: 6:30 PM – 7:30 PM)',
    openTimeHour: 0,
    closeTimeHour: 23,
    entryFee: 'Free (Boat rides: ₹100 - ₹500 per person)',
    bestKnownFor: 'Grand Maha Aarti, Sunrise Boat Rides, Vibrant Street Markets',
    description: 'The most celebrated and bustling ghat along the sacred Ganges. According to myth, Lord Brahma created it to welcome Lord Shiva and sacrificed ten horses (dasa-aswamedha) here. Every evening, young priests perform the synchronized, mesmerizing Maha Aarti with multi-tiered brass lamps.',
    historicalSignificance: 'Rebuilt by Peshwa Balaji Baji Rao in 1748, later modified by Queen Ahilyabai Holkar in 1774.',
    travelerTips: [
      'To get a good front-row seat on steps or wooden boats for the 6:30 PM Aarti, arrive by 5:30 PM.',
      'Hire government-registered rowing or motor boats with life jackets.',
      'Godowlia crossing nearby is pedestrian-only in evenings—rickshaws drop you ~500m away.'
    ],
    safetyGuidelines: [
      'High crowd density during sunset aarti; keep small children and valuables close.',
      'Wet stone steps can be slippery near water level; wear footwear with strong grip.',
      'Listen to loudspeaker announcements and stay within safety railing zones.'
    ],
    image: 'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['Ganga Aarti', 'Riverside', 'Boat Rides', 'Sunset Point', 'Must Visit'],
    maxCapacity: 4500,
    baseAverageCrowd: 1800,
    peakHours: ['5:30 AM – 7:30 AM', '6:00 PM – 8:30 PM'],
    hourlyDistributionCoeff: [
      0.1, 0.08, 0.05, 0.15, 0.6, 1.25, 1.4, 1.1, 0.7, 0.55,
      0.5, 0.45, 0.45, 0.5, 0.65, 0.9, 1.3, 1.85, 2.1, 1.7,
      1.15, 0.65, 0.35, 0.2
    ],
    nearbyAttractions: [
      {
        id: 'kashi-vishwanath',
        name: 'Kashi Vishwanath Temple',
        category: 'Spiritual & Temples',
        distanceKm: 0.7,
        travelTimeMin: { walking: 9, auto: 6, taxi: 8 },
        description: 'Golden Shiva temple connected via the pedestrian heritage corridor.',
        image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Direct 5-minute walk along the clean corridor.'
      },
      {
        id: 'manikarnika-ghat',
        name: 'Manikarnika Ghat',
        category: 'Spiritual & Heritage',
        distanceKm: 0.8,
        travelTimeMin: { walking: 10, auto: 8, taxi: 10 },
        description: 'Venerated cremation ghat with eternal flames and historical chhatris.',
        image: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Accessible via a leisurely 10-minute walk along the riverfront stone promenade.'
      },
      {
        id: 'assi-ghat',
        name: 'Assi Ghat',
        category: 'Cultural & Riverside',
        distanceKm: 2.8,
        travelTimeMin: { walking: 35, auto: 12, taxi: 15 },
        description: 'Vibrant cultural ghat with cozy cafes, artisan stores, and morning music.',
        image: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Hop on a shared wooden boat for ₹100 per head.'
      }
    ]
  },
  {
    id: 'ramnagar-fort',
    name: 'Ramnagar Fort & Royal Museum',
    shortName: 'Ramnagar Fort',
    tagline: '18th-Century Sandstone Citadel of the Kashi Naresh on the Eastern Shore',
    category: 'Historical & Heritage',
    location: 'Ramnagar Fort, Ram Nagar, Varanasi, Uttar Pradesh 221008',
    city: 'Varanasi',
    coordinates: { lat: 25.2677, lng: 83.0257 },
    rating: 4.4,
    reviewCount: 16500,
    openingHours: '10:00 AM – 5:00 PM (Daily)',
    openTimeHour: 10,
    closeTimeHour: 17,
    entryFee: '₹75 for Indians, ₹300 for Foreign Tourists',
    bestKnownFor: 'Mughal Architecture, Vintage Royal Cars, Astronomical Clock, River Views',
    description: 'Constructed in Chunar red sandstone on the opposite bank of the Ganges, Ramnagar Fort served as the fortified residence of the Maharaja of Kashi (Kashi Naresh). The museum displays rare antique cars, palanquins, bejeweled weaponry, and a unique 19th-century astronomical clock.',
    historicalSignificance: 'Built in 1750 by Maharaja Balwant Singh, showcasing distinctive Mughal and Hindu blend of ramparts, carved balconies, and courtyard pavilions.',
    travelerTips: [
      'Do not miss trying the famous creamy "Shiv Prasad Lassi" right outside the main gateway of the fort.',
      'Photography is restricted inside certain museum galleries; store bags at the token counter.',
      'Crossing via pontoon bridge (in non-monsoon winter months) or boat ride is a memorable experience.'
    ],
    safetyGuidelines: [
      'Cobblestone stairs and ramps can be uneven in historical sectors; tread carefully.',
      'Watch your step along river-facing open battlements.',
      'Pre-arrange return transportation as autos can be scarce late in the evening.'
    ],
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['Royal Palace', 'Chunar Sandstone', 'Vintage Weapons', 'Riverfront Views', 'Lassi'],
    maxCapacity: 1800,
    baseAverageCrowd: 490,
    peakHours: ['1:00 PM – 3:30 PM'],
    hourlyDistributionCoeff: [
      0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.1,
      0.75, 1.2, 1.45, 1.6, 1.5, 1.25, 0.8, 0.2, 0.0, 0.0,
      0.0, 0.0, 0.0, 0.0
    ],
    nearbyAttractions: [
      {
        id: 'assi-ghat',
        name: 'Assi Ghat',
        category: 'Cultural & Riverside',
        distanceKm: 4.5,
        travelTimeMin: { walking: 55, auto: 18, taxi: 16 },
        description: 'Vibrant cultural hub on the opposite bank with cafes and morning aarti.',
        image: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Take a direct boat crossing across the river for quick transit.'
      },
      {
        id: 'kashi-vishwanath',
        name: 'Kashi Vishwanath Temple',
        category: 'Spiritual & Temples',
        distanceKm: 7.8,
        travelTimeMin: { walking: 95, auto: 25, taxi: 22 },
        description: 'Prime Shiva shrine in central Varanasi.',
        image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Visit Ramnagar in mid-afternoon, then head to Vishwanath corridor for evening.'
      }
    ]
  },
  {
    id: 'assi-ghat',
    name: 'Assi Ghat & Subah-e-Banaras',
    shortName: 'Assi Ghat',
    tagline: 'Where the Assi River Meets the Ganges — Hub of Morning Aarti & Art',
    category: 'Cultural & Arts',
    location: 'Assi Ghat, Shivala, Varanasi, Uttar Pradesh 221005',
    city: 'Varanasi',
    coordinates: { lat: 25.2905, lng: 83.0069 },
    rating: 4.8,
    reviewCount: 31200,
    openingHours: 'Open 24 Hours (Subah-e-Banaras: 5:00 AM – 6:30 AM)',
    openTimeHour: 0,
    closeTimeHour: 23,
    entryFee: 'Free (Morning boat rides & yoga sessions free to attend)',
    bestKnownFor: 'Subah-e-Banaras, Morning Yoga, Open Air Music, Bohemian Cafes, Pizzeria Vatika',
    description: 'Situated at the southernmost point of the continuous 84 ghats where the sacred Assi river joins the Ganga. Assi Ghat is beloved by scholars, yoga practitioners, artists, and travelers. Every dawn, "Subah-e-Banaras" welcomes the rising sun with Vedic chants, classical sitar/flute recitals, and public hatha yoga.',
    historicalSignificance: 'Referenced in the Matsya and Kurma Puranas where Goddess Durga dropped her sword (Asi) after slaying demons Shumbha and Nishumbha.',
    travelerTips: [
      'Wake up at 4:45 AM at least once during your trip to experience the peaceful morning prayer and yoga at dawn.',
      'Great cafes like Pizzeria Vatika and Aadha-Aadha Cafe are located right along the upper alleyways.',
      'A great departure point for extended 2-hour sunrise rowing boat tours across all 84 ghats.'
    ],
    safetyGuidelines: [
      'Very relaxed, safe, and student-friendly environment day and night.',
      'Only bathe in shallow roped areas if swimming during morning dip.',
      'Comfortable seating stone steps with wide open promenade space.'
    ],
    image: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['Subah-e-Banaras', 'Morning Yoga', 'Cafes', 'Sunrise', 'Art & Music'],
    maxCapacity: 3000,
    baseAverageCrowd: 1120,
    peakHours: ['5:00 AM – 7:30 AM', '6:30 PM – 9:00 PM'],
    hourlyDistributionCoeff: [
      0.15, 0.1, 0.08, 0.25, 0.85, 1.8, 1.6, 1.1, 0.7, 0.55,
      0.5, 0.45, 0.45, 0.55, 0.7, 0.95, 1.25, 1.5, 1.7, 1.5,
      1.1, 0.75, 0.45, 0.25
    ],
    nearbyAttractions: [
      {
        id: 'dashashwamedh-ghat',
        name: 'Dashashwamedh Ghat',
        category: 'Ghats & Riverside',
        distanceKm: 2.8,
        travelTimeMin: { walking: 35, auto: 12, taxi: 15 },
        description: 'Vibrant center of the city and evening Maha Aarti spectacle.',
        image: 'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Take a morning sunrise boat from Assi down to Dashashwamedh.'
      },
      {
        id: 'ramnagar-fort',
        name: 'Ramnagar Fort',
        category: 'Historical & Fort',
        distanceKm: 4.5,
        travelTimeMin: { walking: 55, auto: 18, taxi: 16 },
        description: 'Royal sandstone fort directly across the riverbank.',
        image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Short boat ride or auto ride via Samne Ghat bridge.'
      }
    ]
  },
  {
    id: 'manikarnika-ghat',
    name: 'Manikarnika Ghat & Heritage Alleys',
    shortName: 'Manikarnika Ghat',
    tagline: 'The Sacred Gateway to Moksha with 3000-Year-Old Eternal Flame',
    category: 'Spiritual & Temples',
    location: 'Manikarnika Ghat, Manikarnika Kund, Varanasi, UP 221001',
    city: 'Varanasi',
    coordinates: { lat: 25.3106, lng: 83.0142 },
    rating: 4.7,
    reviewCount: 19800,
    openingHours: 'Open 24 Hours Continuously',
    openTimeHour: 0,
    closeTimeHour: 23,
    entryFee: 'Free',
    bestKnownFor: 'Moksha Kund, Ratneshwar Leaning Temple, Ancient Heritage Mazes',
    description: 'Known as the Mahasmasana (The Great Cremation Ground), Manikarnika is spiritually considered the most auspicious place in the Hindu world for cremation. It is believed that Lord Shiva himself whispers the Taraka mantra into the ears of departed souls. Nearby stands the famous 19th-century Ratneshwar leaning temple.',
    historicalSignificance: 'Features the sacred Manikarnika Kund (pond) dug by Lord Vishnu with his Chakra before the creation of the Ganges. The sacred fire has burned uninterrupted for over 3,000 years.',
    travelerTips: [
      'Strict etiquette: Never take photographs or film near the funeral pyres out of respect for mourning families.',
      'Beware of touts asking for "wood donations for poor bodies"; do not hand money to unsolicited guides.',
      'View respectfully from the high stone pavilions or from river boats 30 meters offshore.'
    ],
    safetyGuidelines: [
      'Alleys leading down are very narrow, with cattle and foot traffic; move patiently.',
      'High heat from fires near lower ghat steps; observe from safe upper gallery levels.',
      'Slippery soot on steps near water; use solid footwear.'
    ],
    image: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['Moksha', 'Eternal Fire', 'Leaning Temple', 'Ancient Alleys', 'Deep Spirituality'],
    maxCapacity: 2200,
    baseAverageCrowd: 850,
    peakHours: ['10:00 AM – 1:00 PM', '4:30 PM – 7:30 PM'],
    hourlyDistributionCoeff: [
      0.3, 0.25, 0.2, 0.3, 0.55, 0.8, 1.1, 1.25, 1.35, 1.4,
      1.3, 1.2, 1.1, 1.15, 1.25, 1.35, 1.45, 1.5, 1.4, 1.2,
      0.9, 0.7, 0.5, 0.35
    ],
    nearbyAttractions: [
      {
        id: 'kashi-vishwanath',
        name: 'Kashi Vishwanath Temple',
        category: 'Spiritual & Temples',
        distanceKm: 0.9,
        travelTimeMin: { walking: 11, auto: 8, taxi: 10 },
        description: 'Prime Shiva shrine located directly inland from Manikarnika.',
        image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Follow the corridor path directly connecting Manikarnika Gate.'
      },
      {
        id: 'dashashwamedh-ghat',
        name: 'Dashashwamedh Ghat',
        category: 'Ghats & Riverside',
        distanceKm: 0.8,
        travelTimeMin: { walking: 10, auto: 8, taxi: 10 },
        description: 'Vibrant ghat for evening Ganga Aarti.',
        image: 'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Take a relaxing 10-minute stone walkway stroll.'
      }
    ]
  },
  {
    id: 'sankat-mochan-temple',
    name: 'Sankat Mochan Hanuman Temple',
    shortName: 'Sankat Mochan',
    tagline: 'Ancient Hanuman Shrine Established by Goswami Tulsidas on the Assi River Bank',
    category: 'Spiritual & Temples',
    location: 'Sankat Mochan Rd, Saket Nagar Colony, Lanka, Varanasi, UP 221005',
    city: 'Varanasi',
    coordinates: { lat: 25.2818, lng: 82.9972 },
    rating: 4.8,
    reviewCount: 32400,
    openingHours: '5:00 AM – 10:00 PM (Daily)',
    openTimeHour: 5,
    closeTimeHour: 22,
    entryFee: 'Free (Donations Welcome)',
    bestKnownFor: 'Tuesday & Saturday Hanuman Darshan, Besan Laddoo Prasad, Classical Music Sangeet Samaroh',
    description: 'Founded by Saint Tulsidas, author of the Ramcharitmanas, Sankat Mochan is one of the most visited temples in Varanasi. Devotees flock here especially on Tuesdays and Saturdays seeking liberation from sorrows (Sankat). The temple grounds are famous for peaceful courtyards, sacred chantings, and playful resident monkeys.',
    historicalSignificance: 'Established in the early 16th century by Goswami Tulsidas where he had a vision of Lord Hanuman. The annual Sankat Mochan Sangeet Samaroh brings India\'s greatest classical musicians together.',
    travelerTips: [
      'Tuesdays and Saturdays experience massive devotee queues (especially 7:00 AM – 11:00 AM and 6:00 PM – 9:00 PM).',
      'Electronic items and mobile phones are strictly restricted inside the main sanctum.',
      'Try the famous pure ghee Besan Laddoo prasad prepared fresh at the temple stalls.'
    ],
    safetyGuidelines: [
      'Watch out for resident monkeys around open courtyards; keep prasad bags concealed.',
      'Deposit shoes safely at the free official shoe stand near the outer gate.',
      'Senior citizens and families should prefer early morning hours on weekdays (Wed–Fri).'
    ],
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['Hanuman Temple', 'Tulsidas', 'Spiritual', 'Lanka', 'Varanasi Heritage'],
    maxCapacity: 3200,
    baseAverageCrowd: 1200,
    peakHours: ['7:00 AM – 11:00 AM', '6:00 PM – 9:30 PM'],
    hourlyDistributionCoeff: [
      0.05, 0.05, 0.1, 0.25, 0.6, 1.25, 1.45, 1.55, 1.4, 1.1,
      0.85, 0.75, 0.7, 0.65, 0.75, 0.95, 1.25, 1.5, 1.65, 1.4,
      0.95, 0.5, 0.2, 0.05
    ],
    nearbyAttractions: [
      {
        id: 'durga-temple',
        name: 'Durga Temple (Durga Kund)',
        category: 'Spiritual & Temples',
        distanceKm: 0.8,
        travelTimeMin: { walking: 10, auto: 5, taxi: 6 },
        description: 'Vibrant 18th-century red ochre temple with holy water tank.',
        image: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Combine Sankat Mochan and Durga Kund in a single South Varanasi morning circuit.'
      },
      {
        id: 'tulsi-manas-temple',
        name: 'Tulsi Manas Temple',
        category: 'Spiritual & Temples',
        distanceKm: 0.7,
        travelTimeMin: { walking: 9, auto: 4, taxi: 5 },
        description: 'White marble temple engraved with entire Ramcharitmanas verses.',
        image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Walk across the neighborhood to explore both temples together.'
      }
    ]
  },
  {
    id: 'durga-temple',
    name: 'Durga Temple (Durga Kund)',
    shortName: 'Durga Kund Mandir',
    tagline: 'Iconic 18th-Century Red Ochre Temple Dedicated to Goddess Durga',
    category: 'Spiritual & Temples',
    location: 'Durga Kund Road, Jawahar Nagar Colony, Bhelupur, Varanasi, UP 221005',
    city: 'Varanasi',
    coordinates: { lat: 25.2869, lng: 82.9997 },
    rating: 4.7,
    reviewCount: 24100,
    openingHours: '5:00 AM – 10:00 PM (Daily)',
    openTimeHour: 5,
    closeTimeHour: 22,
    entryFee: 'Free',
    bestKnownFor: 'Nagara Architecture, Durga Kund Water Tank, Navratri Pilgrimage',
    description: 'Built in the striking North Indian Nagara architectural style with multi-tiered red spires (shikhara), Durga Temple is one of Varanasi\'s most iconic shrines. It overlooks the historic Durga Kund reservoir. Legend states the idol of Goddess Durga is self-manifested (Swayambhu).',
    historicalSignificance: 'Constructed in the 18th century by Rani Bhabani of Natore (Bengal). The sacred kund adjacent was once connected directly to the Ganges.',
    travelerTips: [
      'Navratri and Tuesdays witness huge crowds; visit during early morning hours for peaceful darshan.',
      'Take a walk around the perimeter of the Durga Kund tank for tranquil views of the spires.',
      'Sweets and flower offerings are readily available at fixed-price stalls outside.'
    ],
    safetyGuidelines: [
      'Beware of temple monkeys near the outer boundary walls.',
      'Keep footwear at designated stalls near the entrance gate.',
      'Watch your step along the stone steps surrounding the water kund.'
    ],
    image: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['Durga Mandir', 'Durga Kund', 'Nagara Style', 'Shakti Peeth', 'Bhelupur'],
    maxCapacity: 2600,
    baseAverageCrowd: 950,
    peakHours: ['8:00 AM – 11:30 AM', '6:00 PM – 8:30 PM'],
    hourlyDistributionCoeff: [
      0.05, 0.05, 0.1, 0.2, 0.55, 1.1, 1.35, 1.45, 1.3, 1.0,
      0.8, 0.7, 0.65, 0.6, 0.7, 0.85, 1.15, 1.45, 1.55, 1.3,
      0.85, 0.45, 0.15, 0.05
    ],
    nearbyAttractions: [
      {
        id: 'tulsi-manas-temple',
        name: 'Tulsi Manas Temple',
        category: 'Spiritual & Temples',
        distanceKm: 0.3,
        travelTimeMin: { walking: 4, auto: 2, taxi: 3 },
        description: 'Modern white marble temple celebrating the Ramcharitmanas.',
        image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Located right next door—a 3-minute easy walk.'
      },
      {
        id: 'sankat-mochan-temple',
        name: 'Sankat Mochan Hanuman Temple',
        category: 'Spiritual & Temples',
        distanceKm: 0.8,
        travelTimeMin: { walking: 10, auto: 5, taxi: 6 },
        description: 'Venerable Hanuman temple founded by Goswami Tulsidas.',
        image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Head south along Sankat Mochan Road.'
      }
    ]
  },
  {
    id: 'tulsi-manas-temple',
    name: 'Tulsi Manas Temple',
    shortName: 'Tulsi Manas',
    tagline: 'Magnificent White Marble Shrine Where Tulsidas Penned the Ramcharitmanas',
    category: 'Spiritual & Temples',
    location: 'Sankat Mochan Rd, Durgakund, Varanasi, Uttar Pradesh 221005',
    city: 'Varanasi',
    coordinates: { lat: 25.2844, lng: 83.0016 },
    rating: 4.6,
    reviewCount: 18500,
    openingHours: '5:30 AM – 12:00 PM, 3:30 PM – 9:00 PM',
    openTimeHour: 5,
    closeTimeHour: 21,
    entryFee: 'Free',
    bestKnownFor: 'Marble Wall Engravings of Ramcharitmanas, Moving Mechanical Dioramas, Landscaped Gardens',
    description: 'Constructed from pure white Makrana marble, Tulsi Manas Temple stands on the sacred ground where Saint Tulsidas composed the Awadhi epic Shri Ramcharitmanas. The entire text of the epic is intricately engraved along the pristine marble walls, complemented by illuminated mechanical dioramas of scenes from the Ramayana on the upper floor.',
    historicalSignificance: 'Built in 1964 by the Birla family to honor Tulsidas. The site commemorates the transition of the Sanskrit Ramayana into the accessible Awadhi vernacular.',
    travelerTips: [
      'Visit the upper level to see the automated mechanical puppet displays enacting Ramayana episodes.',
      'The temple gardens offer a calm, shaded place to rest after visiting nearby shrines.',
      'Photography inside the main hall is permitted without flash.'
    ],
    safetyGuidelines: [
      'Note the afternoon temple closing break (12:00 PM to 3:30 PM).',
      'Marble floors can be slippery in monsoon; walk carefully on designated rubber carpets.',
      'Deposit shoes at the covered shoe stall at the garden entrance.'
    ],
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['Ramcharitmanas', 'White Marble', 'Tulsidas', 'Durgakund', 'Spiritual Art'],
    maxCapacity: 2000,
    baseAverageCrowd: 680,
    peakHours: ['9:00 AM – 11:30 AM', '5:30 PM – 8:00 PM'],
    hourlyDistributionCoeff: [
      0.05, 0.05, 0.05, 0.1, 0.4, 0.85, 1.15, 1.35, 1.4, 1.1,
      0.6, 0.2, 0.05, 0.05, 0.2, 0.8, 1.2, 1.45, 1.5, 1.25,
      0.7, 0.25, 0.1, 0.05
    ],
    nearbyAttractions: [
      {
        id: 'durga-temple',
        name: 'Durga Temple (Durga Kund)',
        category: 'Spiritual & Temples',
        distanceKm: 0.3,
        travelTimeMin: { walking: 4, auto: 2, taxi: 3 },
        description: 'Vibrant red shrine and historic sacred kund.',
        image: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Cross the street corner to Durga Temple.'
      },
      {
        id: 'assi-ghat',
        name: 'Assi Ghat',
        category: 'Cultural & Arts',
        distanceKm: 1.2,
        travelTimeMin: { walking: 15, auto: 7, taxi: 8 },
        description: 'Cultural southernmost ghat known for sunrise aarti and yoga.',
        image: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Head eastward toward the river for evening music and cafes.'
      }
    ]
  },
  {
    id: 'bharat-mata-temple',
    name: 'Bharat Mata Temple',
    shortName: 'Bharat Mata Mandir',
    tagline: 'Unique National Shrine Featuring a Huge Relief Map of Undivided India in Marble',
    category: 'Cultural & Arts',
    location: 'Mahatma Gandhi Kashi Vidyapith Campus, Chandua Chittupur, Varanasi, UP 221002',
    city: 'Varanasi',
    coordinates: { lat: 25.3176, lng: 82.9892 },
    rating: 4.5,
    reviewCount: 14200,
    openingHours: '7:00 AM – 7:30 PM (Daily)',
    openTimeHour: 7,
    closeTimeHour: 19,
    entryFee: 'Free',
    bestKnownFor: 'Topographical Relief Map of India, Patriotic Heritage, Inaugurated by Mahatma Gandhi',
    description: 'Unlike traditional Hindu temples with deity idols, Bharat Mata Mandir is dedicated to Mother India (Bharat Mata). It houses a monumental relief map of undivided India carved out of 762 square meters of Makrana marble, showing detailed elevations of mountain ranges, rivers, plateaus, and ocean coastlines to scale.',
    historicalSignificance: 'Constructed by Babu Shiv Prasad Gupta and inaugurated by Mahatma Gandhi in 1936 during the Indian Independence movement as a symbol of unity.',
    travelerTips: [
      'Walk up to the first-floor balcony to get the best top-down panoramic view of the marble topographical map.',
      'Located within the Kashi Vidyapith campus, only 1.5 km from Varanasi Junction Railway Station.',
      'Great educational visit for students and geography enthusiasts.'
    ],
    safetyGuidelines: [
      'Do not lean over the second-tier viewing railings.',
      'Respect campus quiet zones around the university building.',
      'Keep luggage at the luggage counter near the railway station before visiting.'
    ],
    image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['National Heritage', 'Mahatma Gandhi', 'Marble Map', 'Kashi Vidyapith', 'Patriotic'],
    maxCapacity: 1400,
    baseAverageCrowd: 420,
    peakHours: ['10:00 AM – 1:00 PM', '3:30 PM – 6:00 PM'],
    hourlyDistributionCoeff: [
      0.0, 0.0, 0.0, 0.0, 0.05, 0.1, 0.25, 0.6, 0.95, 1.25,
      1.4, 1.45, 1.3, 1.15, 1.2, 1.35, 1.4, 1.2, 0.65, 0.2,
      0.05, 0.0, 0.0, 0.0
    ],
    nearbyAttractions: [
      {
        id: 'godowlia-market',
        name: 'Godowlia Crossing & Heritage Bazaar',
        category: 'Cultural & Arts',
        distanceKm: 2.2,
        travelTimeMin: { walking: 25, auto: 12, taxi: 15 },
        description: 'Lively commercial hub for silk shopping and authentic street chaat.',
        image: 'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Take a direct e-rickshaw from Kashi Vidyapith down to Godowlia.'
      },
      {
        id: 'kashi-vishwanath',
        name: 'Kashi Vishwanath Temple',
        category: 'Spiritual & Temples',
        distanceKm: 2.8,
        travelTimeMin: { walking: 32, auto: 15, taxi: 18 },
        description: 'Prime Jyotirlinga shrine on the Ganges.',
        image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Combine with an afternoon temple visit.'
      }
    ]
  },
  {
    id: 'kal-bhairav-temple',
    name: 'Kal Bhairav Temple',
    shortName: 'Kal Bhairav',
    tagline: 'Fierce Guardian Deity & Celestial Kotwal (Chief of Police) of Kashi',
    category: 'Spiritual & Temples',
    location: 'Kashipura, Vishweshwarganj, Varanasi, Uttar Pradesh 221001',
    city: 'Varanasi',
    coordinates: { lat: 25.3182, lng: 83.0137 },
    rating: 4.8,
    reviewCount: 29800,
    openingHours: '5:00 AM – 1:30 PM, 4:30 PM – 11:30 PM',
    openTimeHour: 5,
    closeTimeHour: 23,
    entryFee: 'Free',
    bestKnownFor: 'Kotwal of Varanasi Darshan, Black Thread Protection (Kalka Dhaga), Mustard Oil Lamps',
    description: 'Kal Bhairav is revered as the guardian protector and celestial administrator (Kotwal) of Varanasi. According to sacred tradition, anyone visiting or living in Kashi must seek permission and blessings from Kal Bhairav. The idol features a silver-faced deity holding a trident, garlanded with skulls and seated upon a dog.',
    historicalSignificance: 'One of the oldest Shiva-Bhairav shrines mentioned in the Kashi Khanda. Rebuilt in the 17th century with classic North Indian stone pavilions.',
    travelerTips: [
      'Priests tie the auspicious black protective thread (Gand-Mool / Kal Dhaga) on devotees’ wrists.',
      'Sundays and Ashtami days see heavy footfall; early morning (6:00 AM – 8:00 AM) is recommended.',
      'Located in narrow traditional alleys (galis); walking or cycle rickshaw is the best way to reach.'
    ],
    safetyGuidelines: [
      'Alleys around Vishweshwarganj can be crowded; guard mobile phones and wallets.',
      'Beware of unregulated street touts claiming expedited queue access.',
      'Mind the midday sanctum closure between 1:30 PM and 4:30 PM.'
    ],
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['Kotwal of Kashi', 'Kal Bhairav', 'Ancient Temple', 'Vishweshwarganj', 'Tantric Shiva'],
    maxCapacity: 2800,
    baseAverageCrowd: 1100,
    peakHours: ['7:30 AM – 11:00 AM', '6:30 PM – 9:30 PM'],
    hourlyDistributionCoeff: [
      0.05, 0.05, 0.1, 0.2, 0.55, 1.15, 1.4, 1.5, 1.35, 1.1,
      0.75, 0.3, 0.05, 0.05, 0.1, 0.7, 1.2, 1.5, 1.6, 1.4,
      1.0, 0.5, 0.2, 0.05
    ],
    nearbyAttractions: [
      {
        id: 'kashi-vishwanath',
        name: 'Kashi Vishwanath Temple',
        category: 'Spiritual & Temples',
        distanceKm: 1.1,
        travelTimeMin: { walking: 14, auto: 8, taxi: 10 },
        description: 'The supreme Golden Temple of Kashi.',
        image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Tradition dictates visiting Kal Bhairav after Kashi Vishwanath Darshan.'
      },
      {
        id: 'manikarnika-ghat',
        name: 'Manikarnika Ghat',
        category: 'Spiritual & Temples',
        distanceKm: 1.3,
        travelTimeMin: { walking: 16, auto: 9, taxi: 12 },
        description: 'Venerated cremation ghat and sacred Kund.',
        image: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Walk down the heritage gallis toward the river bank.'
      }
    ]
  },
  {
    id: 'dhamek-stupa',
    name: 'Dhamek Stupa & Monastic Ruins',
    shortName: 'Dhamek Stupa',
    tagline: 'Colossal 5th-Century Stupa Marking Lord Buddha\'s First Sermon',
    category: 'Historical & Heritage',
    location: 'Sarnath, Varanasi, Uttar Pradesh 221007',
    city: 'Varanasi',
    coordinates: { lat: 25.3809, lng: 83.0247 },
    rating: 4.8,
    reviewCount: 36200,
    openingHours: '6:00 AM – 6:00 PM (Sunrise to Sunset)',
    openTimeHour: 6,
    closeTimeHour: 18,
    entryFee: '₹25 (Indians), ₹300 (Foreign Nationals), Free under 15',
    bestKnownFor: 'Dharmachakra Pravartana Site, Mauryan & Gupta Carvings, Buddhist Meditation Gardens',
    description: 'The monumental cylindrical Dhamek Stupa rises 43.6 meters in Sarnath Deer Park. It marks the exact spot where Gautama Buddha preached his first sermon (Dharmachakra Pravartana) to his first five disciples after attaining enlightenment. The lower stone masonry displays exquisite 5th-century Gupta-period floral and geometric carvings.',
    historicalSignificance: 'Originally commissioned by Emperor Ashoka in 249 BCE and enlarged during the Gupta Empire in 500 CE. Surrounding ruins contain ancient monastery foundations (Viharas).',
    travelerTips: [
      'Book entry tickets online via the ASI portal or QR code at the gate to skip ticket booth lines.',
      'Winter afternoons (2:00 PM – 4:30 PM) offer pleasant weather for walking around the sprawling ruins.',
      'Audio guides and ASI certified guides are available at the entrance.'
    ],
    safetyGuidelines: [
      'Do not climb or deface the ancient stone friezes and brick ruins.',
      'Stay on designated paved walking paths and manicured lawns.',
      'Carry sun hats and water bottles as open areas have direct sunlight.'
    ],
    image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['UNESCO Tentative', 'Dhamek Stupa', 'Sarnath', 'Buddhism', 'Gupta Art'],
    maxCapacity: 2200,
    baseAverageCrowd: 620,
    peakHours: ['10:30 AM – 1:30 PM', '3:00 PM – 5:00 PM'],
    hourlyDistributionCoeff: [
      0.0, 0.0, 0.0, 0.0, 0.05, 0.2, 0.5, 0.85, 1.2, 1.45,
      1.55, 1.5, 1.35, 1.25, 1.35, 1.45, 1.3, 0.8, 0.2, 0.05,
      0.0, 0.0, 0.0, 0.0
    ],
    nearbyAttractions: [
      {
        id: 'sarnath-archaeological-museum',
        name: 'Sarnath Archaeological Museum',
        category: 'Historical & Heritage',
        distanceKm: 0.4,
        travelTimeMin: { walking: 5, auto: 2, taxi: 3 },
        description: 'Houses the original Ashoka Lion Capital (National Emblem of India).',
        image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Walk directly across the garden to the museum complex.'
      },
      {
        id: 'chaukhandi-stupa',
        name: 'Chaukhandi Stupa',
        category: 'Historical & Heritage',
        distanceKm: 0.9,
        travelTimeMin: { walking: 11, auto: 4, taxi: 5 },
        description: 'Terraced Buddhist stupa crowned with an octagonal Mughal tower.',
        image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Visit Chaukhandi on your return path toward Varanasi city.'
      }
    ]
  },
  {
    id: 'sarnath-archaeological-museum',
    name: 'Sarnath Archaeological Museum',
    shortName: 'Sarnath Museum',
    tagline: 'Home of the Original Ashokan Lion Capital — National Emblem of India',
    category: 'Historical & Heritage',
    location: 'Sarnath, Varanasi, Uttar Pradesh 221007',
    city: 'Varanasi',
    coordinates: { lat: 25.3789, lng: 83.0229 },
    rating: 4.7,
    reviewCount: 22400,
    openingHours: '9:00 AM – 5:00 PM (Closed on Fridays)',
    openTimeHour: 9,
    closeTimeHour: 17,
    entryFee: '₹5 (Indians), ₹100 (Foreign Nationals), Free under 15',
    bestKnownFor: 'Ashoka Lion Capital (250 BCE), Preaching Buddha of Sarnath, Mauryan Polished Sculptures',
    description: 'The oldest site museum of the Archaeological Survey of India (ASI), established in 1910. It houses world-renowned masterworks of ancient Indian sculpture, foremost among them the 3rd-century BCE polished sandstone Lion Capital of Ashoka adopted as India’s National Emblem.',
    historicalSignificance: 'Designed by James Ransome in the style of a Buddhist Vihara (monastery). Contains over 6,800 antiquities spanning 3rd century BCE to 12th century CE.',
    travelerTips: [
      'Remember that the museum is strictly CLOSED ON FRIDAYS.',
      'Cameras and video gear require locker deposit; mobile photography may have restrictions in specific galleries.',
      'Spend at least 1 hour exploring the central gallery and the iconic Preaching Buddha statue.'
    ],
    safetyGuidelines: [
      'Do not touch antique stone sculptures or glass display cases.',
      'Air-conditioned galleries provide cool shelter during hot midday hours.',
      'Follow directional queue markers through the five exhibition galleries.'
    ],
    image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['National Emblem', 'Ashoka Capital', 'ASI Museum', 'Sarnath', 'Ancient Sculpture'],
    maxCapacity: 1600,
    baseAverageCrowd: 510,
    peakHours: ['11:00 AM – 1:30 PM', '2:30 PM – 4:30 PM'],
    hourlyDistributionCoeff: [
      0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.2, 0.7,
      1.15, 1.45, 1.5, 1.35, 1.4, 1.3, 0.8, 0.15, 0.0, 0.0,
      0.0, 0.0, 0.0, 0.0
    ],
    nearbyAttractions: [
      {
        id: 'dhamek-stupa',
        name: 'Dhamek Stupa & Monastic Ruins',
        category: 'Historical & Heritage',
        distanceKm: 0.4,
        travelTimeMin: { walking: 5, auto: 2, taxi: 3 },
        description: 'Ancient Buddhist stupa marking the first sermon.',
        image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Tour the museum first, then walk over to Dhamek Stupa.'
      },
      {
        id: 'sarnath',
        name: 'Sarnath Buddhist Complex & Deer Park',
        category: 'Historical & Heritage',
        distanceKm: 0.5,
        travelTimeMin: { walking: 6, auto: 3, taxi: 4 },
        description: 'Complete archaeological complex and monastic grounds.',
        image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'A unified archaeological walking tour.'
      }
    ]
  },
  {
    id: 'chaukhandi-stupa',
    name: 'Chaukhandi Stupa',
    shortName: 'Chaukhandi Stupa',
    tagline: 'Ancient Terraced Buddhist Monument Crowned by a Mughal Octagonal Tower',
    category: 'Historical & Heritage',
    location: 'Rishpattan Rd, Sarnath, Varanasi, Uttar Pradesh 221007',
    city: 'Varanasi',
    coordinates: { lat: 25.3732, lng: 83.0219 },
    rating: 4.5,
    reviewCount: 9800,
    openingHours: '6:00 AM – 6:00 PM (Sunrise to Sunset)',
    openTimeHour: 6,
    closeTimeHour: 18,
    entryFee: '₹25 (Indians), ₹300 (Foreign Nationals), Free under 15',
    bestKnownFor: 'Humayun Mughal Tower, Terraced Brick Stupa, Peaceful Garden Setting',
    description: 'Chaukhandi Stupa is a lofty brick structure perched upon a terraced rectangular mound. It marks the auspicious site where Lord Buddha first met his five former ascetic companions upon arriving in Sarnath from Bodh Gaya. In 1588 CE, an octagonal Mughal pavilion was added atop the stupa to commemorate Emperor Humayun\'s visit.',
    historicalSignificance: 'Built between 4th and 6th centuries CE during the Gupta era. The octagonal tower atop was erected by Raja Todar Mal\'s son Govardhan in 1588 to honor Mughal Emperor Humayun.',
    travelerTips: [
      'A quieter alternative to the main Dhamek Stupa complex with minimal crowds.',
      'Great location for landscape photography during early morning or golden hour sunset.',
      'ASI combined tickets for Sarnath monuments apply here.'
    ],
    safetyGuidelines: [
      'Climbing onto the brick terraces is restricted for monument preservation.',
      'Stay on the green lawn perimeters and gravel pathways.',
      'Carry hydration during hot afternoon hours.'
    ],
    image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['Chaukhandi Stupa', 'Mughal Architecture', 'Gupta Period', 'Humayun', 'Sarnath'],
    maxCapacity: 1200,
    baseAverageCrowd: 340,
    peakHours: ['10:00 AM – 12:30 PM', '3:30 PM – 5:30 PM'],
    hourlyDistributionCoeff: [
      0.0, 0.0, 0.0, 0.0, 0.05, 0.2, 0.45, 0.8, 1.1, 1.35,
      1.45, 1.4, 1.25, 1.15, 1.25, 1.4, 1.3, 0.75, 0.2, 0.05,
      0.0, 0.0, 0.0, 0.0
    ],
    nearbyAttractions: [
      {
        id: 'dhamek-stupa',
        name: 'Dhamek Stupa & Monastic Ruins',
        category: 'Historical & Heritage',
        distanceKm: 0.9,
        travelTimeMin: { walking: 11, auto: 4, taxi: 5 },
        description: 'The primary cylindrical stupa and Deer Park ruins.',
        image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Drive 2 minutes north up Rishpattan Road.'
      },
      {
        id: 'sarnath-archaeological-museum',
        name: 'Sarnath Archaeological Museum',
        category: 'Historical & Heritage',
        distanceKm: 0.8,
        travelTimeMin: { walking: 10, auto: 3, taxi: 4 },
        description: 'Museum with Lion Capital of Ashoka.',
        image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Combine both Sarnath heritage monuments.'
      }
    ]
  },
  {
    id: 'banaras-hindu-university',
    name: 'Banaras Hindu University (BHU Campus)',
    shortName: 'BHU Main Campus',
    tagline: 'Asia\'s Largest Residential University Campus Founded by Pandit Madan Mohan Malaviya',
    category: 'Cultural & Arts',
    location: 'Lanka, Varanasi, Uttar Pradesh 221005',
    city: 'Varanasi',
    coordinates: { lat: 25.2677, lng: 82.9913 },
    rating: 4.8,
    reviewCount: 41200,
    openingHours: '6:00 AM – 9:00 PM (Campus Gates)',
    openTimeHour: 6,
    closeTimeHour: 21,
    entryFee: 'Free',
    bestKnownFor: 'Lush Green Semi-Circular Campus, Tree-Lined Avenues, Heritage Indo-Gothic Architecture',
    description: 'Spanning over 1,300 acres with an iconic semi-circular road layout, Banaras Hindu University (BHU) is a premier seat of learning. The sprawling green campus offers serene tree-lined boulevards, peaceful parks, traditional sweet shops, and major cultural attractions including the New Vishwanath Temple (VT) and Bharat Kala Bhavan museum.',
    historicalSignificance: 'Founded in 1916 by nationalist leader Pandit Madan Mohan Malaviya with support from Dr. Annie Besant and Maharaja Prabhu Narayan Singh of Kashi.',
    travelerTips: [
      'Rent a bicycle or take an e-rickshaw to navigate the vast 1,300-acre semi-circular campus.',
      'Stop by the famous VT Cold Coffee and Chacha ki Lassi stalls near the university gates.',
      'Early morning (6:00 AM – 8:30 AM) is ideal for cycling and peaceful jogging along tree-lined roads.'
    ],
    safetyGuidelines: [
      'Follow campus traffic speed limits (25 km/h) and yield to university students.',
      'Keep personal ID handy as university security checks may occur at main gates at night.',
      'Do not litter in the university gardens or hostel zones.'
    ],
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['BHU Campus', 'Malaviya', 'Academic Heritage', 'Lush Greenery', 'Lanka'],
    maxCapacity: 3500,
    baseAverageCrowd: 850,
    peakHours: ['10:00 AM – 1:30 PM', '4:30 PM – 7:30 PM'],
    hourlyDistributionCoeff: [
      0.05, 0.05, 0.05, 0.05, 0.15, 0.45, 0.8, 1.1, 1.35, 1.45,
      1.5, 1.4, 1.3, 1.25, 1.35, 1.45, 1.5, 1.4, 1.15, 0.7,
      0.35, 0.15, 0.1, 0.05
    ],
    nearbyAttractions: [
      {
        id: 'new-vishwanath-temple',
        name: 'New Vishwanath Temple (VT Birla Mandir)',
        category: 'Spiritual & Temples',
        distanceKm: 0.6,
        travelTimeMin: { walking: 8, auto: 3, taxi: 4 },
        description: 'Towering marble temple in the central heart of the BHU campus.',
        image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'The central centerpiece of any BHU campus visit.'
      },
      {
        id: 'bharat-kala-bhavan',
        name: 'Bharat Kala Bhavan Museum',
        category: 'Cultural & Arts',
        distanceKm: 0.8,
        travelTimeMin: { walking: 10, auto: 4, taxi: 5 },
        description: 'University art museum with rare miniature paintings and sculptures.',
        image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Explore historical artifacts within walking distance.'
      }
    ]
  },
  {
    id: 'new-vishwanath-temple',
    name: 'New Vishwanath Temple (VT Birla Mandir)',
    shortName: 'New VT (Birla Mandir)',
    tagline: 'Tallest Temple Tower (Shikhara) in Asia Situated Inside BHU Campus',
    category: 'Spiritual & Temples',
    location: 'Banaras Hindu University Campus, Varanasi, Uttar Pradesh 221005',
    city: 'Varanasi',
    coordinates: { lat: 25.2656, lng: 82.9898 },
    rating: 4.9,
    reviewCount: 38900,
    openingHours: '4:00 AM – 12:00 PM, 1:00 PM – 9:00 PM',
    openTimeHour: 4,
    closeTimeHour: 21,
    entryFee: 'Free',
    bestKnownFor: '77-Meter Marble Shikhara, Gita Verses on Marble Walls, Serene Campus Atmosphere',
    description: 'Designed as an exact replica of the original Kashi Vishwanath temple, the New Vishwanath Temple (popularly called VT) boasts the tallest temple tower in Asia (77 meters / 253 feet). The interior walls are sculpted with the complete text of the Bhagavad Gita and verses from ancient scriptures. Surrounded by lush gardens, it is open to all visitors irrespective of caste or creed.',
    historicalSignificance: 'Conceived by Pandit Madan Mohan Malaviya and built with patronage from the industrialist Birla family between 1931 and 1966.',
    travelerTips: [
      'Unlike old city temples, cameras and mobile phones are generally allowed in the garden and courtyard.',
      'Evening aarti (7:00 PM) in the central sanctum is peaceful with spiritual resonance.',
      'Try the student-favorite cold coffee, samosas, and South Indian snacks at the temple complex cafeteria.'
    ],
    safetyGuidelines: [
      'Quiet decorum is expected inside the sanctum and prayer halls.',
      'Keep shoes in the organized token-based shoe counter outside.',
      'Sanctum is briefly closed for cleaning between 12:00 PM and 1:00 PM.'
    ],
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['Birla Mandir', 'BHU VT', 'Tallest Shikhara', 'Bhagavad Gita', 'Peaceful'],
    maxCapacity: 2800,
    baseAverageCrowd: 980,
    peakHours: ['8:30 AM – 11:30 AM', '5:00 PM – 8:00 PM'],
    hourlyDistributionCoeff: [
      0.05, 0.05, 0.05, 0.05, 0.3, 0.7, 1.1, 1.35, 1.45, 1.3,
      0.9, 0.35, 0.1, 0.3, 0.75, 1.15, 1.45, 1.6, 1.5, 1.2,
      0.65, 0.25, 0.1, 0.05
    ],
    nearbyAttractions: [
      {
        id: 'banaras-hindu-university',
        name: 'Banaras Hindu University (BHU Campus)',
        category: 'Cultural & Arts',
        distanceKm: 0.6,
        travelTimeMin: { walking: 8, auto: 3, taxi: 4 },
        description: 'Expansive historic university grounds.',
        image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Stroll around the surrounding green boulevards.'
      },
      {
        id: 'sankat-mochan-temple',
        name: 'Sankat Mochan Hanuman Temple',
        category: 'Spiritual & Temples',
        distanceKm: 1.6,
        travelTimeMin: { walking: 20, auto: 8, taxi: 10 },
        description: 'Sacred Hanuman temple near Lanka Gate.',
        image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Exit through BHU Lanka Gate and take a quick 5-minute auto.'
      }
    ]
  },
  {
    id: 'lalita-ghat',
    name: 'Lalita Ghat',
    shortName: 'Lalita Ghat',
    tagline: 'Scenic Ghat Housing the Historic Wooden Nepali Temple & Ganga Corridor Link',
    category: 'Ghats & Riverside',
    location: 'Lalita Ghat, Lahori Tola, Varanasi, Uttar Pradesh 221001',
    city: 'Varanasi',
    coordinates: { lat: 25.3093, lng: 83.0135 },
    rating: 4.7,
    reviewCount: 16800,
    openingHours: 'Open 24 Hours (Daily)',
    openTimeHour: 0,
    closeTimeHour: 23,
    entryFee: 'Free',
    bestKnownFor: 'Nepali Wood Pagoda Temple, Direct Gateway to Kashi Corridor, Sunrise Ganga Views',
    description: 'Named after Goddess Lalita Tripura Sundari, Lalita Ghat is one of Varanasi\'s most picturesque riverfront locations. It is renowned for the ornate wooden Nepali Temple (Kathwala Mandir) built in classic Pagoda style, and serves as a major river entrance to the modern Kashi Vishwanath Corridor.',
    historicalSignificance: 'Built by King Rana Bahadur Shah of Nepal during his exile in Varanasi in 1800–1804. Extensively restored and integrated into the Kashi Vishwanath Dham riverfront promenade in 2021.',
    travelerTips: [
      'Take the newly paved escalator/ramp access directly up into Kashi Vishwanath Corridor.',
      'Visit the wooden Nepali Temple situated at the top steps of the ghat.',
      'Great spot to hire private rowboats or motorboats with less congestion than Dashashwamedh.'
    ],
    safetyGuidelines: [
      'Algae can make wet lower steps slippery during morning bathing hours; step carefully.',
      'Always wear a life jacket when boarding riverboats from the pontoon jetty.',
      'Corridor security points operate baggage scanners near the upper plaza.'
    ],
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['Nepali Mandir', 'Kashi Corridor', 'Ganga Ghat', 'Riverfront', 'Wooden Pagoda'],
    maxCapacity: 2400,
    baseAverageCrowd: 720,
    peakHours: ['5:30 AM – 8:00 AM', '5:00 PM – 7:30 PM'],
    hourlyDistributionCoeff: [
      0.1, 0.1, 0.15, 0.35, 0.8, 1.35, 1.45, 1.3, 1.05, 0.85,
      0.75, 0.7, 0.65, 0.6, 0.7, 0.9, 1.25, 1.5, 1.55, 1.35,
      0.95, 0.55, 0.3, 0.15
    ],
    nearbyAttractions: [
      {
        id: 'nepali-temple',
        name: 'Nepali Temple (Kathwala Mandir)',
        category: 'Cultural & Arts',
        distanceKm: 0.1,
        travelTimeMin: { walking: 1, auto: 1, taxi: 1 },
        description: 'Traditional terracotta and timber pagoda temple overlooking the ghat.',
        image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Located directly at the top steps of Lalita Ghat.'
      },
      {
        id: 'kashi-vishwanath',
        name: 'Kashi Vishwanath Temple',
        category: 'Spiritual & Temples',
        distanceKm: 0.4,
        travelTimeMin: { walking: 5, auto: 3, taxi: 4 },
        description: 'Prime temple connected directly via the new Corridor.',
        image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Walk directly up the grand corridor stairs.'
      }
    ]
  },
  {
    id: 'scindia-ghat',
    name: 'Scindia Ghat (Leaning Shiva Temple)',
    shortName: 'Scindia Ghat',
    tagline: 'Historic Ghat Renowned for the Submerged Leaning Temple of Shiva',
    category: 'Ghats & Riverside',
    location: 'Scindia Ghat, Manikarnika Gali, Varanasi, Uttar Pradesh 221001',
    city: 'Varanasi',
    coordinates: { lat: 25.3121, lng: 83.0152 },
    rating: 4.6,
    reviewCount: 15400,
    openingHours: 'Open 24 Hours (Daily)',
    openTimeHour: 0,
    closeTimeHour: 23,
    entryFee: 'Free',
    bestKnownFor: 'Ratneshwar Mahadev (Leaning Temple), Agni Sandhya, Peaceful Ghat Atmosphere',
    description: 'Located just north of Manikarnika Ghat, Scindia Ghat is famous for the partially submerged Ratneshwar Mahadev temple, which leans at a dramatic 9-degree tilt into the river waters—even more pronounced than the Leaning Tower of Pisa. It is considered the birthplace of Agni (the God of Fire) according to Hindu mythology.',
    historicalSignificance: 'Built in 1830 by Maharani Baija Bai Scindia of Gwalior. The massive stone ghat collapsed partially during construction due to excessive weight on river silt, causing the temple to tilt permanently.',
    travelerTips: [
      'Best photographed from a rowboat on the river to capture the full 9-degree leaning angle of the spire.',
      'A serene, meditative spot compared to the bustling crowd at nearby Dashashwamedh Ghat.',
      'Explore the ancient narrow galis behind the ghat leading to hidden sweet shops and silk weavers.'
    ],
    safetyGuidelines: [
      'Do not attempt to swim or climb into the partially submerged leaning temple structure.',
      'Steps can be steep and uneven; wear shoes with good grip.',
      'Respect morning sadhus and local bathers performing rituals.'
    ],
    image: 'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['Leaning Temple', 'Ratneshwar Mahadev', 'Gwalior Heritage', 'Riverfront', 'Photography'],
    maxCapacity: 2000,
    baseAverageCrowd: 650,
    peakHours: ['6:00 AM – 8:30 AM', '4:30 PM – 7:00 PM'],
    hourlyDistributionCoeff: [
      0.1, 0.1, 0.15, 0.3, 0.75, 1.3, 1.4, 1.25, 1.0, 0.8,
      0.75, 0.7, 0.65, 0.65, 0.7, 0.9, 1.2, 1.45, 1.5, 1.3,
      0.9, 0.5, 0.25, 0.15
    ],
    nearbyAttractions: [
      {
        id: 'manikarnika-ghat',
        name: 'Manikarnika Ghat',
        category: 'Spiritual & Temples',
        distanceKm: 0.3,
        travelTimeMin: { walking: 4, auto: 2, taxi: 3 },
        description: 'Venerated cremation ghat located right next door.',
        image: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Walk south along the continuous river stone embankment.'
      },
      {
        id: 'alamgir-mosque',
        name: 'Alamgir Mosque (Panchganga Ghat)',
        category: 'Historical & Heritage',
        distanceKm: 0.5,
        travelTimeMin: { walking: 6, auto: 3, taxi: 4 },
        description: '17th-century Mughal mosque on high bluffs overlooking the river.',
        image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Continue northward along the ghats toward Panchganga.'
      }
    ]
  },
  {
    id: 'man-mandir-ghat',
    name: 'Man Mandir Ghat & Observatory',
    shortName: 'Man Mandir Ghat',
    tagline: 'Spectacular Rajput Palace Featuring Raja Man Singh\'s Medieval Astronomical Observatory',
    category: 'Ghats & Riverside',
    location: 'Man Mandir Ghat, Dashashwamedh Gali, Varanasi, UP 221001',
    city: 'Varanasi',
    coordinates: { lat: 25.3081, lng: 83.0122 },
    rating: 4.6,
    reviewCount: 13900,
    openingHours: 'Ghat: Open 24 Hours | Observatory: 6:00 AM – 6:00 PM',
    openTimeHour: 6,
    closeTimeHour: 18,
    entryFee: 'Ghat: Free | ASI Observatory: ₹25 (Indians), ₹300 (Foreigners)',
    bestKnownFor: 'Jantar Mantar Stone Astronomy Instruments, Intricate Rajput Stone Balconies (Jharokhas), Riverfront Views',
    description: 'Man Mandir Ghat is adorned with a magnificent palace built by Raja Man Singh of Amber (Jaipur) in 1585. In 1710, his descendant Sawai Jai Singh II added an open-air stone astronomical observatory (Jantar Mantar) on the roof terrace to calculate planetary positions and solar eclipses.',
    historicalSignificance: 'Built by Rajput royalty in the late 16th century. The rooftop observatory is one of the five historic Jantar Mantars built across Northern India by Sawai Jai Singh.',
    travelerTips: [
      'Visit the rooftop observatory for one of the most stunning panoramic views of the entire crescent curve of Varanasi ghats.',
      'The palace features ornate stone oriel windows (Jharokhas) and corbelled Rajput balconies.',
      'Located just a 3-minute stroll north from Dashashwamedh Ghat.'
    ],
    safetyGuidelines: [
      'Exercise caution along the rooftop observatory low parapets.',
      'Keep entry tickets safe for inspection by ASI staff.',
      'Steep stone stairs connect the palace roof to the river level.'
    ],
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['Jantar Mantar', 'Rajput Palace', 'Man Singh', 'Observatory', 'Ganga View'],
    maxCapacity: 1900,
    baseAverageCrowd: 590,
    peakHours: ['8:00 AM – 11:00 AM', '3:30 PM – 6:00 PM'],
    hourlyDistributionCoeff: [
      0.05, 0.05, 0.1, 0.2, 0.5, 1.0, 1.3, 1.4, 1.25, 1.0,
      0.8, 0.75, 0.7, 0.65, 0.75, 1.0, 1.35, 1.5, 1.45, 1.1,
      0.65, 0.3, 0.15, 0.05
    ],
    nearbyAttractions: [
      {
        id: 'dashashwamedh-ghat',
        name: 'Dashashwamedh Ghat',
        category: 'Ghats & Riverside',
        distanceKm: 0.3,
        travelTimeMin: { walking: 4, auto: 2, taxi: 3 },
        description: 'Epicenter of Varanasi ghat life and evening Ganga Aarti.',
        image: 'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Watch sunset from Man Mandir roof, then head to Dashashwamedh for Aarti.'
      },
      {
        id: 'lalita-ghat',
        name: 'Lalita Ghat',
        category: 'Ghats & Riverside',
        distanceKm: 0.3,
        travelTimeMin: { walking: 4, auto: 2, taxi: 3 },
        description: 'Wooden Nepali temple and direct Kashi Corridor access.',
        image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Easy 4-minute riverside stroll northward.'
      }
    ]
  },
  {
    id: 'chet-singh-ghat',
    name: 'Chet Singh Ghat & Fortified Palace',
    shortName: 'Chet Singh Ghat',
    tagline: 'Imposing 18th-Century Riverfront Fortress & Historic Battlefield of Maharaja Chet Singh',
    category: 'Ghats & Riverside',
    location: 'Chet Singh Ghat, Shivala, Varanasi, Uttar Pradesh 221001',
    city: 'Varanasi',
    coordinates: { lat: 25.2974, lng: 83.0069 },
    rating: 4.7,
    reviewCount: 14700,
    openingHours: 'Open 24 Hours (Daily)',
    openTimeHour: 0,
    closeTimeHour: 23,
    entryFee: 'Free',
    bestKnownFor: 'Towering Stone Fortress Bastions, Battle of Warren Hastings Site, Dramatic Sunset Architecture',
    description: 'Chet Singh Ghat is distinguished by a colossal fortified stone palace with high crenellated battlements and corner watchtowers directly meeting the river waters. It witnessed a fierce historic battle in 1781 when Maharaja Chet Singh resisted British troops led by Governor-General Warren Hastings.',
    historicalSignificance: 'Constructed by Maharaja Chet Singh in the 1770s. The site of a daring escape when the Maharaja scaled down the fortress walls using turbans tied together.',
    travelerTips: [
      'One of the best architectural photo spots along the entire riverfront, especially during golden hour.',
      'Music festivals and cultural performances often take place on the wide stone pavilion during winter.',
      'Significantly less crowded than central ghats, making it great for peaceful walks.'
    ],
    safetyGuidelines: [
      'The river drops steeply at the base of the fortress walls; avoid swimming in deep sections.',
      'Keep away from secluded corners of the fort ruins after late evening hours.',
      'Walk carefully on the broad stone steps.'
    ],
    image: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['Fortress Ghat', 'Chet Singh', 'Historic Palace', 'Shivala', 'River Architecture'],
    maxCapacity: 2100,
    baseAverageCrowd: 530,
    peakHours: ['6:30 AM – 9:00 AM', '4:30 PM – 7:00 PM'],
    hourlyDistributionCoeff: [
      0.1, 0.05, 0.1, 0.25, 0.65, 1.25, 1.35, 1.2, 0.95, 0.75,
      0.7, 0.65, 0.6, 0.6, 0.65, 0.85, 1.15, 1.45, 1.5, 1.25,
      0.8, 0.45, 0.2, 0.1
    ],
    nearbyAttractions: [
      {
        id: 'assi-ghat',
        name: 'Assi Ghat',
        category: 'Cultural & Arts',
        distanceKm: 0.9,
        travelTimeMin: { walking: 11, auto: 5, taxi: 6 },
        description: 'Southern cultural ghat for morning Subah-e-Banaras.',
        image: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Walk south along the riverbank path toward Assi.'
      },
      {
        id: 'harishchandra-ghat',
        name: 'Harishchandra Ghat',
        category: 'Ghats & Riverside',
        distanceKm: 0.4,
        travelTimeMin: { walking: 5, auto: 2, taxi: 3 },
        description: 'Ancient secondary cremation ghat named after King Harishchandra.',
        image: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Short 5-minute walk north along the steps.'
      }
    ]
  },
  {
    id: 'kedar-ghat',
    name: 'Kedar Ghat & Gauri Kedar Temple',
    shortName: 'Kedar Ghat',
    tagline: 'Vibrant Red-and-White Striped Steps Leading to the Ancient Kedareshwar Temple',
    category: 'Ghats & Riverside',
    location: 'Kedar Ghat, Sonarpura, Varanasi, Uttar Pradesh 221001',
    city: 'Varanasi',
    coordinates: { lat: 25.3015, lng: 83.0089 },
    rating: 4.7,
    reviewCount: 17200,
    openingHours: 'Open 24 Hours (Daily)',
    openTimeHour: 0,
    closeTimeHour: 23,
    entryFee: 'Free',
    bestKnownFor: 'Gauri Kund Holy Well, Red-White Striped Southern Architecture, South Indian Pilgrim Hub',
    description: 'Instantly recognizable by its eye-catching alternating red and white vertical stripes painted on the temple and riverside steps, Kedar Ghat is the spiritual heart for South Indian pilgrims in Kashi. The ancient Sri Kedareshwar temple enshrines a self-manifested Shiva lingam considered equivalent in merit to the Himalayan Kedarnath.',
    historicalSignificance: 'One of the oldest documented ghats in Varanasi, dating back to Vedic times. Mentioned prominently in the Kashi Khanda as a primary Pancha Tirtha.',
    travelerTips: [
      'Visit the Gauri Kund, a historic holy water reservoir situated on the ghat steps.',
      'The neighborhood behind Kedar Ghat is filled with authentic South Indian tiffin cafes serving hot filter coffee and dosas.',
      'Sawan (monsoon festival) brings colorful devotee processions and devotional music.'
    ],
    safetyGuidelines: [
      'Stone steps can become slippery from ritual water offerings; walk on textured surfaces.',
      'Take care when descending the lower bathing tiers into the Ganges.',
      'Be mindful of traditional rituals being conducted along the steps.'
    ],
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['Kedareshwar', 'Red White Stripes', 'South Indian Hub', 'Gauri Kund', 'Sacred Bathing'],
    maxCapacity: 2300,
    baseAverageCrowd: 740,
    peakHours: ['5:30 AM – 8:30 AM', '5:00 PM – 7:30 PM'],
    hourlyDistributionCoeff: [
      0.1, 0.05, 0.15, 0.35, 0.8, 1.4, 1.45, 1.3, 1.0, 0.8,
      0.75, 0.7, 0.65, 0.6, 0.7, 0.9, 1.25, 1.5, 1.55, 1.35,
      0.9, 0.5, 0.25, 0.1
    ],
    nearbyAttractions: [
      {
        id: 'harishchandra-ghat',
        name: 'Harishchandra Ghat',
        category: 'Ghats & Riverside',
        distanceKm: 0.3,
        travelTimeMin: { walking: 4, auto: 2, taxi: 3 },
        description: 'Cremation ghat associated with King Harishchandra.',
        image: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Located just south of Kedar Ghat.'
      },
      {
        id: 'dashashwamedh-ghat',
        name: 'Dashashwamedh Ghat',
        category: 'Ghats & Riverside',
        distanceKm: 0.8,
        travelTimeMin: { walking: 10, auto: 6, taxi: 8 },
        description: 'The liveliest central ghat for evening Ganga Aarti.',
        image: 'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Stroll north along the riverbank stone steps.'
      }
    ]
  },
  {
    id: 'harishchandra-ghat',
    name: 'Harishchandra Ghat',
    shortName: 'Harishchandra Ghat',
    tagline: 'Ancient Cremation Ground Honoring the Legendary King of Truth',
    category: 'Ghats & Riverside',
    location: 'Harishchandra Ghat, Bangali Tola, Varanasi, Uttar Pradesh 221001',
    city: 'Varanasi',
    coordinates: { lat: 25.2995, lng: 83.0078 },
    rating: 4.5,
    reviewCount: 11600,
    openingHours: 'Open 24 Hours (Daily)',
    openTimeHour: 0,
    closeTimeHour: 23,
    entryFee: 'Free',
    bestKnownFor: 'King Harishchandra Legend, Moksha Cremation Rites, Eco-Friendly Electric Crematorium',
    description: 'One of the two sacred cremation ghats of Varanasi (along with Manikarnika), Harishchandra Ghat is named after King Harishchandra who worked at this cremation ground to uphold truth and righteousness. It is revered as a gateway to Moksha (liberation from the cycle of rebirth).',
    historicalSignificance: 'Associated with the ancient Puranic story of King Harishchandra of Ayodhya. Houses one of India\'s earliest electric crematoriums installed in the late 1980s alongside traditional wood pyres.',
    travelerTips: [
      'Maintain solemn respect and quiet demeanor; photography of cremation rituals is strictly prohibited.',
      'Boat tours provide a respectful perspective from a distance on the river.',
      'Learn about the philosophical ethos of impermanence that defines Varanasi\'s spiritual culture.'
    ],
    safetyGuidelines: [
      'Do not take close-up photos of families performing funeral rites.',
      'Stay on designated upper walkways to avoid smoke and pyre areas.',
      'Decline aggressive donation solicitations from unofficial touts.'
    ],
    image: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['Harishchandra', 'Moksha', 'Sacred Cremation', 'Ghat Heritage', 'Philosophical'],
    maxCapacity: 1800,
    baseAverageCrowd: 610,
    peakHours: ['9:00 AM – 12:00 PM', '4:00 PM – 7:00 PM'],
    hourlyDistributionCoeff: [
      0.2, 0.15, 0.15, 0.25, 0.5, 0.85, 1.1, 1.3, 1.4, 1.35,
      1.25, 1.2, 1.15, 1.1, 1.15, 1.25, 1.35, 1.45, 1.3, 1.1,
      0.8, 0.55, 0.35, 0.25
    ],
    nearbyAttractions: [
      {
        id: 'chet-singh-ghat',
        name: 'Chet Singh Ghat & Fortified Palace',
        category: 'Ghats & Riverside',
        distanceKm: 0.4,
        travelTimeMin: { walking: 5, auto: 2, taxi: 3 },
        description: 'Imposing fortified palace with massive corner bastions.',
        image: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Walk 5 minutes south to see the fortress facade.'
      },
      {
        id: 'kedar-ghat',
        name: 'Kedar Ghat & Gauri Kedar Temple',
        category: 'Ghats & Riverside',
        distanceKm: 0.3,
        travelTimeMin: { walking: 4, auto: 2, taxi: 3 },
        description: 'Iconic red-and-white striped steps and Kedareshwar shrine.',
        image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Walk 4 minutes north along the river path.'
      }
    ]
  },
  {
    id: 'nepali-temple',
    name: 'Nepali Temple (Kathwala Mandir)',
    shortName: 'Nepali Mandir',
    tagline: '19th-Century Terracotta & Timber Pagoda Temple Dedicated to Lord Pashupatinath',
    category: 'Cultural & Arts',
    location: 'Near Lalita Ghat, Lahori Tola, Varanasi, Uttar Pradesh 221001',
    city: 'Varanasi',
    coordinates: { lat: 25.3097, lng: 83.0138 },
    rating: 4.7,
    reviewCount: 14800,
    openingHours: '5:00 AM – 12:00 PM, 4:00 AM – 9:00 PM',
    openTimeHour: 5,
    closeTimeHour: 21,
    entryFee: '₹20 (Temple Maintenance)',
    bestKnownFor: 'Intricate Wood Carvings, Kathmandu Pagoda Style Architecture, Panoramic River Terraces',
    description: 'Also known as Shri Samrajeswar Pashupatinath Mandir, the Nepali Temple is a marvel of wooden architecture built entirely of terracotta, stone, and termite-resistant timber. Master artisans from Kathmandu spent three decades crafting the intricate erotic carvings, multi-tiered pagoda roofs, and brass finials that mirror the famous Pashupatinath Temple in Nepal.',
    historicalSignificance: 'Initiated by King Rana Bahadur Shah of Nepal in 1800 and completed by his son Girvan Yuddha Bikram Shah in 1843.',
    travelerTips: [
      'Examine the intricate timber brackets beneath the eaves depicting detailed miniature figurines.',
      'The open courtyard provides a quiet terrace with scenic views overlooking Lalita Ghat and the Ganges.',
      'Located directly above Lalita Ghat, easily accessible from the Kashi Corridor river entrance.'
    ],
    safetyGuidelines: [
      'Remove footwear at the stone threshold of the wooden sanctum.',
      'Do not touch or lean on delicate ancient wooden carvings.',
      'Beware of temple monkeys sitting along the pagoda eaves.'
    ],
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['Nepali Temple', 'Kathmandu Art', 'Wooden Pagoda', 'Pashupatinath', 'Lalita Ghat'],
    maxCapacity: 1200,
    baseAverageCrowd: 380,
    peakHours: ['8:00 AM – 11:00 AM', '4:30 PM – 7:00 PM'],
    hourlyDistributionCoeff: [
      0.05, 0.05, 0.05, 0.1, 0.35, 0.8, 1.15, 1.35, 1.4, 1.15,
      0.8, 0.3, 0.1, 0.1, 0.25, 0.75, 1.2, 1.45, 1.5, 1.25,
      0.7, 0.25, 0.1, 0.05
    ],
    nearbyAttractions: [
      {
        id: 'lalita-ghat',
        name: 'Lalita Ghat',
        category: 'Ghats & Riverside',
        distanceKm: 0.1,
        travelTimeMin: { walking: 1, auto: 1, taxi: 1 },
        description: 'Picturesque riverfront with Kashi Corridor connection.',
        image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Step directly onto the ghat from the temple gate.'
      },
      {
        id: 'kashi-vishwanath',
        name: 'Kashi Vishwanath Temple',
        category: 'Spiritual & Temples',
        distanceKm: 0.4,
        travelTimeMin: { walking: 5, auto: 3, taxi: 4 },
        description: 'Prime Jyotirlinga shrine reachable via the corridor.',
        image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Walk straight into the temple corridor plaza.'
      }
    ]
  },
  {
    id: 'bharat-kala-bhavan',
    name: 'Bharat Kala Bhavan Museum',
    shortName: 'Bharat Kala Bhavan',
    tagline: 'World-Class University Museum Housing Rare Mughal Miniatures & Ancient Terracottas',
    category: 'Cultural & Arts',
    location: 'Banaras Hindu University Campus, Semi-Circle Rd, Varanasi, UP 221005',
    city: 'Varanasi',
    coordinates: { lat: 25.2662, lng: 82.9934 },
    rating: 4.7,
    reviewCount: 16100,
    openingHours: '10:00 AM – 5:00 PM (Closed on Sundays & University Holidays)',
    openTimeHour: 10,
    closeTimeHour: 17,
    entryFee: '₹20 (Indians), ₹150 (Foreign Nationals)',
    bestKnownFor: 'Mughal & Rajasthani Miniature Paintings, Gupta Terracottas, Textiles & Coin Collections',
    description: 'Situated inside the BHU campus, Bharat Kala Bhavan is one of India\'s finest university museums. It boasts an extraordinary collection of over 100,000 artifacts, including priceless Mughal miniature paintings, ancient Chola bronzes, Gupta terracottas, and historical textile heirlooms.',
    historicalSignificance: 'Founded in 1920 with pioneering art historian Rai Krishnadasa as founding director and Rabindranath Tagore as honorary first chairman.',
    travelerTips: [
      'Do not miss the Nicholas Roerich gallery featuring vibrant Himalayan oil paintings.',
      'Spend time examining the fine brushwork in the Hamzanama Mughal miniature folios.',
      'Photography permits can be obtained at the museum ticket desk.'
    ],
    safetyGuidelines: [
      'Touchscreens and tactile artifacts must be handled gently.',
      'Backpacks must be placed in the free token locker counter near the lobby.',
      'Museum is closed on Sundays and university gazetted holidays.'
    ],
    image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['Art Museum', 'BHU', 'Miniature Paintings', 'Terracotta', 'Tagore'],
    maxCapacity: 1300,
    baseAverageCrowd: 410,
    peakHours: ['11:30 AM – 1:30 PM', '2:30 PM – 4:30 PM'],
    hourlyDistributionCoeff: [
      0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.1, 0.4,
      1.0, 1.4, 1.5, 1.35, 1.45, 1.35, 0.85, 0.1, 0.0, 0.0,
      0.0, 0.0, 0.0, 0.0
    ],
    nearbyAttractions: [
      {
        id: 'new-vishwanath-temple',
        name: 'New Vishwanath Temple (VT Birla Mandir)',
        category: 'Spiritual & Temples',
        distanceKm: 0.7,
        travelTimeMin: { walking: 9, auto: 3, taxi: 4 },
        description: 'Tallest temple tower in Asia inside BHU campus.',
        image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Combine with lunch near the VT cafeteria.'
      },
      {
        id: 'banaras-hindu-university',
        name: 'Banaras Hindu University (BHU Campus)',
        category: 'Cultural & Arts',
        distanceKm: 0.8,
        travelTimeMin: { walking: 10, auto: 4, taxi: 5 },
        description: 'Lush campus boulevards and university grounds.',
        image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Enjoy cycling through the surrounding university campus.'
      }
    ]
  },
  {
    id: 'alamgir-mosque',
    name: 'Alamgir Mosque (Panchganga Ghat)',
    shortName: 'Alamgir Mosque',
    tagline: '17th-Century Mughal Minarets Perched Majestically Overlooking Panchganga Ghat',
    category: 'Historical & Heritage',
    location: 'Panchganga Ghat, Ghasi Tola, Varanasi, Uttar Pradesh 221001',
    city: 'Varanasi',
    coordinates: { lat: 25.3149, lng: 83.0175 },
    rating: 4.6,
    reviewCount: 12100,
    openingHours: '6:00 AM – 7:00 PM (Daily)',
    openTimeHour: 6,
    closeTimeHour: 19,
    entryFee: 'Free',
    bestKnownFor: 'Panchganga Bluffs, Indo-Islamic Architecture, Dramatic Riverfront Panoramic Viewpoint',
    description: 'Also known as Beni Madhav Ka Darera, Alamgir Mosque dominates the Varanasi river skyline from the high cliff-like steps of Panchganga Ghat. Its graceful domes and architecture combine Islamic elegance with Hindu stone craftsmanship, providing breathtaking views across the Ganges river bend.',
    historicalSignificance: 'Constructed by Mughal Emperor Aurangzeb in 1669 on the high bluffs overlooking the sacred confluence of five mythical rivers at Panchganga Ghat.',
    travelerTips: [
      'The terrace of the mosque offers an exceptional vantage point for morning sunrise photography over the river.',
      'Reach the mosque by climbing the wide stone staircase from Panchganga Ghat or navigating the historic Chaukhamba gallis.',
      'Modest attire covering shoulders and knees is required when entering the prayer courtyard.'
    ],
    safetyGuidelines: [
      'The climb up the Panchganga steps is steep; take resting breaks on landings.',
      'Remove footwear at the entrance courtyard.',
      'Non-Muslim visitors should avoid visiting during Friday congregational prayer times (12:30 PM – 1:30 PM).'
    ],
    image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['Alamgir Mosque', 'Panchganga', 'Aurangzeb', 'Mughal Architecture', 'River Skyline'],
    maxCapacity: 1500,
    baseAverageCrowd: 460,
    peakHours: ['8:30 AM – 11:00 AM', '4:00 PM – 6:30 PM'],
    hourlyDistributionCoeff: [
      0.05, 0.05, 0.05, 0.1, 0.35, 0.8, 1.25, 1.4, 1.3, 1.0,
      0.8, 0.75, 0.7, 0.65, 0.75, 0.95, 1.25, 1.45, 1.35, 0.9,
      0.5, 0.2, 0.1, 0.05
    ],
    nearbyAttractions: [
      {
        id: 'scindia-ghat',
        name: 'Scindia Ghat (Leaning Shiva Temple)',
        category: 'Ghats & Riverside',
        distanceKm: 0.5,
        travelTimeMin: { walking: 6, auto: 3, taxi: 4 },
        description: 'Historic leaning Shiva temple tilting into the river.',
        image: 'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Walk south down the riverbank steps to Scindia Ghat.'
      },
      {
        id: 'kal-bhairav-temple',
        name: 'Kal Bhairav Temple',
        category: 'Spiritual & Temples',
        distanceKm: 0.9,
        travelTimeMin: { walking: 12, auto: 6, taxi: 8 },
        description: 'Ancient temple of the guardian deity of Varanasi.',
        image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Navigate through the heritage Chaukhamba alleyways.'
      }
    ]
  },
  {
    id: 'godowlia-market',
    name: 'Godowlia Crossing & Heritage Bazaar',
    shortName: 'Godowlia Market',
    tagline: 'Vibrant Pulsing Epicenter of Banarasi Silk Sarees, Street Food & Heritage Bazaars',
    category: 'Cultural & Arts',
    location: 'Godowlia Crossing, Luxa Rd, Godowlia, Varanasi, UP 221001',
    city: 'Varanasi',
    coordinates: { lat: 25.3088, lng: 83.0076 },
    rating: 4.8,
    reviewCount: 46500,
    openingHours: '9:00 AM – 11:00 PM (Daily)',
    openTimeHour: 9,
    closeTimeHour: 23,
    entryFee: 'Free (Public Market Street)',
    bestKnownFor: 'Banarasi Silk Sarees, Blue Lassi & Kashi Chaat Bhandar, Wooden Toys & Brassware',
    description: 'Godowlia Crossing is the bustling commercial and cultural nexus of Varanasi. Radiating outward into vibrant pedestrian lanes, it connects directly to Dashashwamedh Ghat and the Kashi Vishwanath corridors. It is world-famous for authentic Banarasi silk emporiums, gulab jamuns, malaiyyo (winter milk froth dessert), and historic street food shops.',
    historicalSignificance: 'The historic marketplace of ancient Kashi for centuries, remodeled with heritage pink sandstone facades, decorative vintage lampposts, and pedestrianized walkways in recent city renewals.',
    travelerTips: [
      'Try the famous Tamatar Chaat and Palak Papdi Chaat at Kashi Chaat Bhandar near the crossing.',
      'During winter (Nov–Feb), relish Malaiyyo—a delicate, saffron-flavored saffron milk foam served in clay pots.',
      'Evening (5:30 PM – 9:00 PM) is pedestrian-only with lively street energy and shopping.'
    ],
    safetyGuidelines: [
      'High pedestrian foot traffic; keep wallets, purses, and mobile phones securely in front pockets.',
      'Motor vehicles are restricted in the evening; enjoy walking or take authorized cycle-rickshaws.',
      'Always verify silk authenticity with Government Silk Mark tags when buying premium sarees.'
    ],
    image: 'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['Banarasi Silk', 'Street Food', 'Godowlia', 'Chaat Bhandar', 'Shopping Bazaar'],
    maxCapacity: 4000,
    baseAverageCrowd: 1650,
    peakHours: ['5:00 PM – 9:30 PM', '11:00 AM – 2:00 PM'],
    hourlyDistributionCoeff: [
      0.05, 0.05, 0.05, 0.05, 0.1, 0.25, 0.5, 0.85, 1.15, 1.35,
      1.4, 1.45, 1.3, 1.15, 1.25, 1.45, 1.65, 1.8, 1.85, 1.7,
      1.3, 0.75, 0.35, 0.1
    ],
    nearbyAttractions: [
      {
        id: 'dashashwamedh-ghat',
        name: 'Dashashwamedh Ghat',
        category: 'Ghats & Riverside',
        distanceKm: 0.5,
        travelTimeMin: { walking: 6, auto: 4, taxi: 5 },
        description: 'Direct pedestrian walk straight down Dashashwamedh Road to the river.',
        image: 'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Follow the illuminated pedestrian street to the Ganga Aarti.'
      },
      {
        id: 'kashi-vishwanath',
        name: 'Kashi Vishwanath Temple',
        category: 'Spiritual & Temples',
        distanceKm: 0.6,
        travelTimeMin: { walking: 7, auto: 5, taxi: 6 },
        description: 'Prime temple accessed through Vishwanath Gali.',
        image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=600&q=80',
        recommendedComboTip: 'Walk through the famous Vishwanath Gali directly from Godowlia.'
      }
    ]
  }
];

export const sampleDestinations = SAMPLE_DESTINATIONS;

export function getDestinationById(id: string): Destination | undefined {
  return SAMPLE_DESTINATIONS.find((d) => d.id.toLowerCase() === id.toLowerCase());
}

export function searchDestinations(query: string): Destination[] {
  if (!query.trim()) return SAMPLE_DESTINATIONS;
  const q = query.toLowerCase().trim();
  return SAMPLE_DESTINATIONS.filter(
    (d) =>
      d.name.toLowerCase().includes(q) ||
      d.shortName.toLowerCase().includes(q) ||
      d.category.toLowerCase().includes(q) ||
      d.tags.some((t) => t.toLowerCase().includes(q)) ||
      d.bestKnownFor.toLowerCase().includes(q)
  );
}
