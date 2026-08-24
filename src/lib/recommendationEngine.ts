import { Destination, DayType, WeatherType, CrowdDensityLevel, UserPreferences, SmartFilterState, DestinationRecommendation, CrowdPredictionResult } from '../types';
import { predictCrowd } from './mlPrediction';

export interface RecommendationEngineParams {
  destinations: Destination[];
  evaluatedHour: number;
  dayType: DayType;
  weather: WeatherType;
  month?: number;
  preferences?: Partial<UserPreferences>;
}

export const DEFAULT_USER_PREFERENCES: UserPreferences = {
  crowdPreference: 'balanced',
  safetyPriority: 'normal',
  preferredVisitTime: 'any'
};

export const DEFAULT_SMART_FILTERS: SmartFilterState = {
  crowdLevels: [],
  highSafetyOnly: false,
  timeOfDay: 'all',
  category: 'All',
  searchQuery: ''
};

/**
 * Calculates a transparent recommendation score and generates human-readable explanations.
 * 
 * IMPORTANT: This calculation is a post-processing and ranking mechanism that ingests
 * the outputs of the Random Forest footfall regression model.
 */
export function evaluateDestinationRecommendation(
  destination: Destination,
  prediction: CrowdPredictionResult,
  evaluatedHour: number,
  preferences: UserPreferences = DEFAULT_USER_PREFERENCES
): DestinationRecommendation {
  const currentHour = (evaluatedHour % 24 + 24) % 24;

  // 1. Operating Hours Status
  const isOpenAtEvaluatedHour =
    destination.openTimeHour <= destination.closeTimeHour
      ? (currentHour >= destination.openTimeHour && currentHour <= destination.closeTimeHour)
      : (currentHour >= destination.openTimeHour || currentHour <= destination.closeTimeHour);

  // 2. Determine Dynamic Weights based on User Preferences
  let wCrowd = 0.45;
  let wSafety = 0.30;
  let wTime = 0.25;

  if (preferences.crowdPreference === 'low') {
    wCrowd = 0.55;
    wSafety = 0.25;
    wTime = 0.20;
  } else if (preferences.crowdPreference === 'any') {
    wCrowd = 0.20;
    wSafety = 0.35;
    wTime = 0.45;
  }

  if (preferences.safetyPriority === 'high') {
    wSafety += 0.15;
    // Re-normalize weights so sum is 1.0
    const remaining = 1.0 - wSafety;
    const totalOther = wCrowd + wTime;
    wCrowd = (wCrowd / totalOther) * remaining;
    wTime = (wTime / totalOther) * remaining;
  }

  // 3. Sub-Score 1: Crowd Suitability (0 - 100)
  let crowdScore = 0;
  const capacityPct = Math.min(100, Math.max(0, prediction.capacityPercentage));
  
  if (preferences.crowdPreference === 'low') {
    // Heavily penalizes high crowd density
    crowdScore = Math.max(0, 100 - capacityPct * 1.2);
    if (prediction.crowdDensityLevel === 'Low') crowdScore = Math.min(100, crowdScore + 10);
    if (prediction.crowdDensityLevel === 'Very High') crowdScore = Math.max(0, crowdScore - 20);
  } else if (preferences.crowdPreference === 'any') {
    // User enjoys lively cultural atmosphere
    crowdScore = 80 + (capacityPct > 30 ? 15 : 0);
  } else {
    // Balanced mode
    crowdScore = Math.max(0, 100 - capacityPct);
    if (prediction.crowdDensityLevel === 'Low') crowdScore = Math.min(100, crowdScore + 6);
  }
  crowdScore = Math.round(Math.min(100, Math.max(5, crowdScore)));

  // 4. Sub-Score 2: Safety Index (0 - 100)
  let safetyScoreFactor = prediction.safetyScore;
  if (preferences.safetyPriority === 'high') {
    if (prediction.safetyScore >= 80) safetyScoreFactor = Math.min(100, safetyScoreFactor + 8);
    else if (prediction.safetyScore < 50) safetyScoreFactor = Math.max(0, safetyScoreFactor - 15);
  }
  safetyScoreFactor = Math.round(Math.min(100, Math.max(5, safetyScoreFactor)));

  // 5. Sub-Score 3: Time & Visiting Window Suitability (0 - 100)
  let timeScore = 50; // default baseline

  if (!isOpenAtEvaluatedHour) {
    timeScore = 20; // Closed status penalty
  } else {
    // Check if current hour aligns with best recommended slot
    const bestStart = prediction.bestTimeSlot.startHour;
    const bestEnd = prediction.bestTimeSlot.endHour;
    const isInsideBestSlot = currentHour >= bestStart && currentHour <= bestEnd;
    const isAdjacentBestSlot = Math.abs(currentHour - bestStart) <= 1 || Math.abs(currentHour - bestEnd) <= 1;

    if (isInsideBestSlot) {
      timeScore += 35;
    } else if (isAdjacentBestSlot) {
      timeScore += 20;
    }

    // Savings vs peak bonus
    timeScore += Math.min(15, Math.round(prediction.bestTimeSlot.savingsVsPeakPercent * 0.18));

    // Preferred visit time matching
    if (preferences.preferredVisitTime === 'morning') {
      const isMorning = currentHour >= 5 && currentHour <= 11;
      if (isMorning) timeScore += 15;
      else timeScore -= 10;
    } else if (preferences.preferredVisitTime === 'afternoon') {
      const isAfternoon = currentHour >= 12 && currentHour <= 16;
      if (isAfternoon) timeScore += 15;
      else timeScore -= 10;
    } else if (preferences.preferredVisitTime === 'evening') {
      const isEvening = currentHour >= 17 && currentHour <= 21;
      if (isEvening) timeScore += 15;
      else timeScore -= 10;
    }
  }
  timeScore = Math.round(Math.min(100, Math.max(10, timeScore)));

  // 6. Overall Weighted Recommendation Score (0 - 100)
  let finalScore = (crowdScore * wCrowd) + (safetyScoreFactor * wSafety) + (timeScore * wTime);
  if (!isOpenAtEvaluatedHour) {
    finalScore = finalScore * 0.65; // Dampen closed destinations
  }
  const recommendationScore = Math.round(Math.min(99, Math.max(12, finalScore)));

  // 7. Generate Explainable "Why this?" Bullet Points
  const reasons: string[] = [];

  // Crowd reason
  if (prediction.crowdDensityLevel === 'Low') {
    reasons.push(`Low crowd levels (${prediction.currentCrowd.toLocaleString()} visitors, ${prediction.capacityPercentage}% capacity).`);
  } else if (prediction.crowdDensityLevel === 'Moderate') {
    reasons.push(`Moderate crowd flow (${prediction.currentCrowd.toLocaleString()} visitors) with steady movement.`);
  } else if (preferences.crowdPreference === 'any') {
    reasons.push(`Vibrant high-energy atmosphere (${prediction.currentCrowd.toLocaleString()} visitors).`);
  } else {
    reasons.push(`Crowd occupancy at ${prediction.capacityPercentage}% of capacity.`);
  }

  // Safety reason
  if (prediction.safetyScore >= 80) {
    reasons.push(`High safety index (${prediction.safetyScore}/100) with safe evacuation buffer.`);
  } else if (prediction.safetyScore >= 60) {
    reasons.push(`Good safety rating (${prediction.safetyScore}/100) under current weather and crowd.`);
  } else {
    reasons.push(`Safety rating: ${prediction.safetyRating} (${prediction.safetyScore}/100).`);
  }

  // Time & Slot reason
  if (!isOpenAtEvaluatedHour) {
    reasons.push(`Currently closed. Best upcoming window: ${prediction.bestTimeSlot.slot} (${prediction.bestTimeSlot.savingsVsPeakPercent}% less crowd).`);
  } else if (currentHour >= prediction.bestTimeSlot.startHour && currentHour <= prediction.bestTimeSlot.endHour) {
    reasons.push(`Ideal visiting window right now (${prediction.bestTimeSlot.savingsVsPeakPercent}% crowd savings vs peak).`);
  } else {
    reasons.push(`Recommended visiting slot: ${prediction.bestTimeSlot.slot} (${prediction.bestTimeSlot.savingsVsPeakPercent}% lower rush).`);
  }

  // User Preference Match reason
  if (preferences.preferredVisitTime !== 'any') {
    const prefLabel = preferences.preferredVisitTime.charAt(0).toUpperCase() + preferences.preferredVisitTime.slice(1);
    reasons.push(`Matches your ${prefLabel} travel preference.`);
  }

  // 8. Generate Clear Short Summary Explanation
  let summaryExplanation = '';
  if (!isOpenAtEvaluatedHour) {
    summaryExplanation = `Currently outside opening hours (${destination.openingHours}). Plan for the optimal slot at ${prediction.bestTimeSlot.slot}.`;
  } else if (prediction.crowdDensityLevel === 'Low' && prediction.safetyScore >= 75) {
    summaryExplanation = `Recommended because predicted crowd levels are low (${prediction.currentCrowd.toLocaleString()} visitors) and the safety score is high (${prediction.safetyScore}/100).`;
  } else if (prediction.safetyScore >= 85) {
    summaryExplanation = `Recommended for exceptional safety and comfort (${prediction.safetyScore}/100) during this visiting window.`;
  } else if (prediction.crowdDensityLevel === 'Low') {
    summaryExplanation = `Recommended for minimal queue times and light footfall (${prediction.capacityPercentage}% capacity).`;
  } else {
    summaryExplanation = `Recommended based on balanced crowd density and optimal visiting window at ${prediction.bestTimeSlot.slot}.`;
  }

  return {
    destination,
    prediction,
    recommendationScore,
    rank: 1, // will be set after sorting
    summaryExplanation,
    reasons,
    scoreBreakdown: {
      crowdScore,
      safetyScore: safetyScoreFactor,
      timeScore,
      weights: {
        crowd: Math.round(wCrowd * 100),
        safety: Math.round(wSafety * 100),
        time: Math.round(wTime * 100)
      }
    },
    isOpenAtEvaluatedHour
  };
}

/**
 * Computes recommendations for all destinations and ranks them descending by score
 */
export function getSmartDestinationRecommendations(
  params: RecommendationEngineParams
): DestinationRecommendation[] {
  const { destinations, evaluatedHour, dayType, weather, month, preferences } = params;
  const mergedPrefs: UserPreferences = {
    ...DEFAULT_USER_PREFERENCES,
    ...(preferences || {})
  };

  const results: DestinationRecommendation[] = destinations.map((dest) => {
    const prediction = predictCrowd({
      destination: dest,
      targetHour: evaluatedHour,
      dayType,
      weather,
      month
    });

    return evaluateDestinationRecommendation(
      dest,
      prediction,
      evaluatedHour,
      mergedPrefs
    );
  });

  // Sort descending by recommendation score
  results.sort((a, b) => b.recommendationScore - a.recommendationScore);

  // Assign 1-indexed ranks
  results.forEach((rec, idx) => {
    rec.rank = idx + 1;
  });

  return results;
}

/**
 * Filters ranked recommendations according to Smart Filter criteria
 */
export function filterRecommendations(
  recommendations: DestinationRecommendation[],
  filters: Partial<SmartFilterState>,
  evaluatedHour: number
): DestinationRecommendation[] {
  const hour = (evaluatedHour % 24 + 24) % 24;

  return recommendations.filter((rec) => {
    const { destination, prediction } = rec;

    // 1. Search Query
    if (filters.searchQuery && filters.searchQuery.trim()) {
      const q = filters.searchQuery.toLowerCase().trim();
      const matchSearch =
        destination.name.toLowerCase().includes(q) ||
        destination.shortName.toLowerCase().includes(q) ||
        destination.category.toLowerCase().includes(q) ||
        destination.tags.some((t) => t.toLowerCase().includes(q)) ||
        destination.bestKnownFor.toLowerCase().includes(q);
      if (!matchSearch) return false;
    }

    // 2. Category Filter
    if (filters.category && filters.category !== 'All') {
      if (destination.category !== filters.category) return false;
    }

    // 3. Crowd Level Filter
    if (filters.crowdLevels && filters.crowdLevels.length > 0) {
      if (!filters.crowdLevels.includes(prediction.crowdDensityLevel)) {
        return false;
      }
    }

    // 4. High Safety Filter (Score >= 80)
    if (filters.highSafetyOnly) {
      if (prediction.safetyScore < 80) return false;
    }

    // 5. Time of Day Filter
    if (filters.timeOfDay && filters.timeOfDay !== 'all') {
      if (filters.timeOfDay === 'morning') {
        // Morning is 5:00 AM to 11:59 AM
        const isMorningHour = hour >= 5 && hour < 12;
        const bestIsMorning = prediction.bestTimeSlot.startHour >= 5 && prediction.bestTimeSlot.startHour < 12;
        if (!isMorningHour && !bestIsMorning) return false;
      } else if (filters.timeOfDay === 'afternoon') {
        // Afternoon is 12:00 PM to 4:59 PM
        const isAfternoonHour = hour >= 12 && hour < 17;
        const bestIsAfternoon = prediction.bestTimeSlot.startHour >= 12 && prediction.bestTimeSlot.startHour < 17;
        if (!isAfternoonHour && !bestIsAfternoon) return false;
      } else if (filters.timeOfDay === 'evening') {
        // Evening is 5:00 PM to 9:59 PM
        const isEveningHour = hour >= 17 && hour <= 22;
        const bestIsEvening = prediction.bestTimeSlot.startHour >= 17 && prediction.bestTimeSlot.startHour <= 22;
        if (!isEveningHour && !bestIsEvening) return false;
      }
    }

    return true;
  });
}
