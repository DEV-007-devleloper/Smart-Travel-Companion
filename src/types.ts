export type CrowdDensityLevel = 'Low' | 'Moderate' | 'High' | 'Very High';
export type SafetyRating = 'Excellent' | 'Good' | 'Moderate' | 'Low' | 'Very Low';
export type TrendDirection = 'Increasing' | 'Decreasing' | 'Stable';
export type WeatherType = 'Clear & Sunny' | 'Pleasant & Cool' | 'Rainy / Monsoon' | 'Hot & Humid';
export type DayType = 'Weekday' | 'Weekend' | 'Festival / Public Holiday';

export interface NearbyAttraction {
  id: string;
  name: string;
  category: string;
  distanceKm: number;
  travelTimeMin: {
    walking: number;
    auto: number;
    taxi: number;
  };
  description: string;
  image: string;
  recommendedComboTip: string;
}

export interface Destination {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  category: 'Spiritual & Temples' | 'Ghats & Riverside' | 'Historical & Heritage' | 'Cultural & Arts';
  location: string;
  city: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  rating: number;
  reviewCount: number;
  openingHours: string;
  openTimeHour: number; // 0-23
  closeTimeHour: number; // 0-23
  entryFee: string;
  bestKnownFor: string;
  description: string;
  historicalSignificance: string;
  travelerTips: string[];
  safetyGuidelines: string[];
  image: string;
  galleryImages: string[];
  tags: string[];
  maxCapacity: number; // maximum safe human capacity
  baseAverageCrowd: number; // baseline historical footfall
  peakHours: string[];
  hourlyDistributionCoeff: number[]; // 24 factors for hours 0..23
  nearbyAttractions: NearbyAttraction[];
}

export interface HourlyCrowdPrediction {
  hour: number;
  label: string; // e.g. "1:00 PM"
  predictedCrowd: number;
  capacityPercentage: number;
  densityLevel: CrowdDensityLevel;
  safetyScore: number;
  safetyRating: SafetyRating;
  isPeak: boolean;
  isOpen: boolean;
}

export interface TimeSlotRecommendation {
  slot: string; // e.g. "3:00 PM – 4:00 PM"
  startHour: number;
  endHour: number;
  expectedCrowd: number;
  expectedSafetyScore: number;
  expectedDensity: CrowdDensityLevel;
  savingsVsPeakPercent: number;
  reason: string;
}

export interface CrowdPredictionResult {
  destinationId: string;
  destinationName: string;
  evaluatedHour: number;
  evaluatedDayType: DayType;
  evaluatedWeather: WeatherType;
  currentCrowd: number;
  averageCrowd: number;
  percentageDiffFromAverage: number; // e.g. +18 or -12
  crowdDensityLevel: CrowdDensityLevel;
  capacityPercentage: number;
  trend: TrendDirection;
  safetyScore: number;
  safetyRating: SafetyRating;
  safetyExplanation: string;
  upcomingHours: HourlyCrowdPrediction[]; // next 3 hours
  fullDayPredictions: HourlyCrowdPrediction[]; // 24 hours
  bestTimeSlot: TimeSlotRecommendation;
  alternativeTimeSlots: TimeSlotRecommendation[];
  modelStatus?: 'trained_random_forest' | 'fallback_heuristic';
  modelMetadata: {
    algorithm: string;
    modelStatus: 'trained_random_forest' | 'fallback_heuristic';
    featuresUsed: string[];
    confidenceScore: number;
    sampleSize: string;
    isSimulated: boolean;
    lastUpdated: string;
    r2Score?: number;
    rmse?: number;
    mae?: number;
    trainSampleCount?: number;
    testSampleCount?: number;
    totalSampleCount?: number;
    nEstimators?: number;
    maxDepth?: number;
  };
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestions?: string[];
  highlightDestinationId?: string;
  isTyping?: boolean;
}

export interface TripStop {
  time: string;
  timeWindow?: string;
  startHour?: number;
  endHour?: number;
  startTimeFormatted?: string;
  endTimeFormatted?: string;
  destinationId: string;
  destinationName: string;
  destinationImage?: string;
  category: string;
  durationMinutes: number;
  predictedCrowd: number;
  crowdDensity: CrowdDensityLevel;
  safetyScore: number;
  notes: string;
  schedulingReason?: string;
  openingHours?: string;
  isOpen?: boolean;
  travelTimeToNextMin?: number;
  travelModeToNext?: string;
  distanceToNextKm?: number;
}

export interface TripPlan {
  id: string;
  title: string;
  tripDate?: string;
  availableStartTime?: string;
  availableEndTime?: string;
  pace: 'Relaxed' | 'Balanced' | 'Fast-Paced';
  durationHours: number;
  totalPlaces: number;
  averageSafetyScore: number;
  totalTravelTimeMin?: number;
  stops: TripStop[];
  summary: string;
  smartCrowdTip: string;
  budgetEstimate: string;
  explanations?: string[];
  conflicts?: string[];
  savedAt?: string;
}

export interface UserPreferences {
  crowdPreference: 'low' | 'balanced' | 'any'; // 'Low Crowd' | 'Balanced' | "Don't Mind Crowds"
  safetyPriority: 'normal' | 'high'; // 'Normal' | 'High'
  preferredVisitTime: 'any' | 'morning' | 'afternoon' | 'evening'; // 'Any Time' | 'Morning' | 'Afternoon' | 'Evening'
}

export interface SmartFilterState {
  crowdLevels: CrowdDensityLevel[];
  highSafetyOnly: boolean;
  timeOfDay: 'all' | 'morning' | 'afternoon' | 'evening';
  category: string;
  searchQuery: string;
}

export interface DestinationRecommendation {
  destination: Destination;
  prediction: CrowdPredictionResult;
  recommendationScore: number; // 0 to 100
  rank: number;
  summaryExplanation: string;
  reasons: string[];
  scoreBreakdown: {
    crowdScore: number;
    safetyScore: number;
    timeScore: number;
    weights: {
      crowd: number;
      safety: number;
      time: number;
    };
  };
  isOpenAtEvaluatedHour: boolean;
}

