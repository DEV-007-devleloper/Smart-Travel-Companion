import React, { useState, useMemo } from 'react';
import {
  Sparkles,
  Users,
  ShieldCheck,
  Clock,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  SlidersHorizontal,
  Filter,
  ArrowRight,
  TrendingDown,
  Star,
  MapPin,
  Bot,
  RotateCcw,
  Sun,
  Sunset,
  Sunrise,
  Shield,
  Info
} from 'lucide-react';
import {
  Destination,
  DayType,
  WeatherType,
  UserPreferences,
  SmartFilterState,
  CrowdDensityLevel,
  DestinationRecommendation
} from '../types';
import {
  getSmartDestinationRecommendations,
  filterRecommendations,
  DEFAULT_USER_PREFERENCES,
  DEFAULT_SMART_FILTERS
} from '../lib/recommendationEngine';

interface SmartRecommendationsSectionProps {
  destinations: Destination[];
  onSelectDestination: (destination: Destination) => void;
  onAskAi?: (question: string) => void;
  onPlanTripWithPlace?: (destination: Destination) => void;
  evaluatedHour: number;
  setEvaluatedHour?: (hour: number) => void;
  dayType: DayType;
  weather: WeatherType;
}

export const SmartRecommendationsSection: React.FC<SmartRecommendationsSectionProps> = ({
  destinations,
  onSelectDestination,
  onAskAi,
  onPlanTripWithPlace,
  evaluatedHour,
  setEvaluatedHour,
  dayType,
  weather
}) => {
  // User Preferences State
  const [preferences, setPreferences] = useState<UserPreferences>(DEFAULT_USER_PREFERENCES);
  const [showPreferencesPanel, setShowPreferencesPanel] = useState<boolean>(false);

  // Smart Filters State
  const [activeCrowdFilter, setActiveCrowdFilter] = useState<'ALL' | 'Low' | 'Moderate' | 'High'>('ALL');
  const [highSafetyOnly, setHighSafetyOnly] = useState<boolean>(false);
  const [timeFilter, setTimeFilter] = useState<'all' | 'morning' | 'afternoon' | 'evening'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // UI Expand state for "Why this?" drawers (keyed by destination id)
  const [expandedWhyThis, setExpandedWhyThis] = useState<Record<string, boolean>>({});
  
  // Show all ranked destinations toggle
  const [showAllRanked, setShowAllRanked] = useState<boolean>(false);

  // 1. Calculate All Ranked Recommendations (Memoized for peak performance)
  const allRankedRecommendations = useMemo(() => {
    return getSmartDestinationRecommendations({
      destinations,
      evaluatedHour,
      dayType,
      weather,
      preferences
    });
  }, [destinations, evaluatedHour, dayType, weather, preferences]);

  // 2. Apply Smart Filters
  const filteredRecommendations = useMemo(() => {
    const crowdLevels: CrowdDensityLevel[] =
      activeCrowdFilter === 'ALL'
        ? []
        : activeCrowdFilter === 'High'
        ? ['High', 'Very High']
        : [activeCrowdFilter];

    const filterCriteria: Partial<SmartFilterState> = {
      crowdLevels,
      highSafetyOnly,
      timeOfDay: timeFilter,
      category: selectedCategory
    };

    return filterRecommendations(allRankedRecommendations, filterCriteria, evaluatedHour);
  }, [allRankedRecommendations, activeCrowdFilter, highSafetyOnly, timeFilter, selectedCategory, evaluatedHour]);

  // Top 3 Recommendations
  const topRecommendations = useMemo(() => {
    return filteredRecommendations.slice(0, 3);
  }, [filteredRecommendations]);

  // Remaining recommendations after top 3
  const remainingRecommendations = useMemo(() => {
    return filteredRecommendations.slice(3);
  }, [filteredRecommendations]);

  const toggleWhyThis = (id: string) => {
    setExpandedWhyThis((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const resetPreferences = () => {
    setPreferences(DEFAULT_USER_PREFERENCES);
    setActiveCrowdFilter('ALL');
    setHighSafetyOnly(false);
    setTimeFilter('all');
    setSelectedCategory('All');
  };

  const formatHour = (hour: number) => {
    const h = (hour % 24 + 24) % 24;
    const ampm = h >= 12 ? 'PM' : 'AM';
    const displayH = h % 12 === 0 ? 12 : h % 12;
    return `${displayH}:00 ${ampm}`;
  };

  const getDensityBadge = (level: CrowdDensityLevel) => {
    switch (level) {
      case 'Low':
        return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      case 'Moderate':
        return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
      case 'High':
        return 'bg-orange-500/15 text-orange-300 border-orange-500/30';
      default:
        return 'bg-rose-500/15 text-rose-400 border-rose-500/30';
    }
  };

  const getSafetyBadge = (score: number) => {
    if (score >= 80) return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
    if (score >= 60) return 'text-teal-300 bg-teal-500/10 border-teal-500/30';
    if (score >= 40) return 'text-amber-300 bg-amber-500/10 border-amber-500/30';
    return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
  };

  const hasActivePreferencesOrFilters =
    preferences.crowdPreference !== 'balanced' ||
    preferences.safetyPriority !== 'normal' ||
    preferences.preferredVisitTime !== 'any' ||
    activeCrowdFilter !== 'ALL' ||
    highSafetyOnly ||
    timeFilter !== 'all' ||
    selectedCategory !== 'All';

  return (
    <section id="smart-recommendations-section" className="space-y-6">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI + Random Forest Synergy</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
            Smart Recommendations
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-1 max-w-2xl leading-relaxed">
            Personalized destination rankings powered by real-time Random Forest footfall estimates at{' '}
            <span className="text-[#D4AF37] font-mono font-semibold">{formatHour(evaluatedHour)}</span> ({dayType}, {weather}).
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            id="toggle-preferences-btn"
            onClick={() => setShowPreferencesPanel(!showPreferencesPanel)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
              showPreferencesPanel || preferences.crowdPreference !== 'balanced' || preferences.safetyPriority !== 'normal' || preferences.preferredVisitTime !== 'any'
                ? 'bg-[#D4AF37] text-black border-[#D4AF37] shadow-lg shadow-[#D4AF37]/20'
                : 'bg-[#12151C] text-gray-300 border-[#2D3748] hover:border-[#D4AF37]/50 hover:text-white'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>User Preferences</span>
            {(preferences.crowdPreference !== 'balanced' || preferences.safetyPriority !== 'normal' || preferences.preferredVisitTime !== 'any') && (
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            )}
          </button>

          {hasActivePreferencesOrFilters && (
            <button
              id="reset-preferences-btn"
              onClick={resetPreferences}
              title="Reset all preferences and filters"
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[#1A1F26] text-gray-400 hover:text-white hover:bg-[#212731] border border-[#2D3748] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* USER PREFERENCES DRAWER / CONTROLS PANEL */}
      {showPreferencesPanel && (
        <div className="bg-[#12151C] rounded-2xl border border-[#D4AF37]/40 p-5 space-y-4 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between border-b border-[#2D3748] pb-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#D4AF37]" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Custom Ranking Preferences</h3>
            </div>
            <span className="text-[11px] text-gray-400">
              Adjusts recommendation score weighting (45% Crowd • 30% Safety • 25% Best Time)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            
            {/* 1. Crowd Preference */}
            <div className="bg-[#1A1F26] p-3.5 rounded-xl border border-[#2D3748] space-y-2">
              <label className="font-bold text-gray-200 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Crowd Preference</span>
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: 'low', label: 'Low Crowd' },
                  { id: 'balanced', label: 'Balanced' },
                  { id: 'any', label: "Don't Mind" }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    id={`pref-crowd-${opt.id}`}
                    onClick={() => setPreferences({ ...preferences, crowdPreference: opt.id as any })}
                    className={`py-1.5 px-2 rounded-lg font-semibold text-[11px] transition-all text-center ${
                      preferences.crowdPreference === opt.id
                        ? 'bg-[#D4AF37] text-black font-bold shadow'
                        : 'bg-[#12151C] text-gray-400 hover:text-white hover:bg-[#212731]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-gray-400">
                {preferences.crowdPreference === 'low'
                  ? 'Prioritizes peaceful locations with <30% occupancy.'
                  : preferences.crowdPreference === 'any'
                  ? 'Includes bustling ceremonial spots (Aarti, darshan).'
                  : 'Balances light crowds with iconic landmark status.'}
              </p>
            </div>

            {/* 2. Safety Priority */}
            <div className="bg-[#1A1F26] p-3.5 rounded-xl border border-[#2D3748] space-y-2">
              <label className="font-bold text-gray-200 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Safety Priority</span>
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { id: 'normal', label: 'Normal' },
                  { id: 'high', label: 'High Priority' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    id={`pref-safety-${opt.id}`}
                    onClick={() => setPreferences({ ...preferences, safetyPriority: opt.id as any })}
                    className={`py-1.5 px-2 rounded-lg font-semibold text-[11px] transition-all text-center ${
                      preferences.safetyPriority === opt.id
                        ? 'bg-emerald-500 text-black font-bold shadow'
                        : 'bg-[#12151C] text-gray-400 hover:text-white hover:bg-[#212731]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-gray-400">
                {preferences.safetyPriority === 'high'
                  ? 'Boosts locations with Safety Index ≥ 80/100 and safe corridors.'
                  : 'Standard safety weighting alongside crowd comfort.'}
              </p>
            </div>

            {/* 3. Preferred Visit Time */}
            <div className="bg-[#1A1F26] p-3.5 rounded-xl border border-[#2D3748] space-y-2">
              <label className="font-bold text-gray-200 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                <span>Preferred Visit Time</span>
              </label>
              <div className="grid grid-cols-4 gap-1">
                {[
                  { id: 'any', label: 'Any' },
                  { id: 'morning', label: 'Morning' },
                  { id: 'afternoon', label: 'Noon' },
                  { id: 'evening', label: 'Eve' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    id={`pref-time-${opt.id}`}
                    onClick={() => setPreferences({ ...preferences, preferredVisitTime: opt.id as any })}
                    className={`py-1.5 px-1 rounded-lg font-semibold text-[11px] transition-all text-center ${
                      preferences.preferredVisitTime === opt.id
                        ? 'bg-cyan-500 text-black font-bold shadow'
                        : 'bg-[#12151C] text-gray-400 hover:text-white hover:bg-[#212731]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-gray-400">
                {preferences.preferredVisitTime === 'morning'
                  ? 'Favors sunrise ghats and early morning darshans.'
                  : preferences.preferredVisitTime === 'afternoon'
                  ? 'Favors indoor museums, quiet temple hours, and forts.'
                  : preferences.preferredVisitTime === 'evening'
                  ? 'Favors sunset riverside Aarti and illuminated ghats.'
                  : 'Ranks according to simulated hour.'}
              </p>
            </div>

          </div>
        </div>
      )}

      {/* SMART FILTERS TOOLBAR */}
      <div className="bg-[#12151C] p-3.5 rounded-2xl border border-[#1F2937] flex flex-wrap items-center justify-between gap-3 text-xs">
        
        {/* Left: Quick Filter Chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-gray-400 text-[11px] font-semibold flex items-center gap-1 mr-1">
            <Filter className="w-3 h-3 text-[#D4AF37]" />
            <span>Filter:</span>
          </span>

          {/* Crowd level buttons */}
          {[
            { id: 'ALL', label: 'All Crowds' },
            { id: 'Low', label: '🟢 Low Crowd' },
            { id: 'Moderate', label: '🟡 Moderate' },
            { id: 'High', label: '🟠 High Crowd' }
          ].map((btn) => (
            <button
              key={btn.id}
              id={`filter-crowd-${btn.id}`}
              onClick={() => setActiveCrowdFilter(btn.id as any)}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
                activeCrowdFilter === btn.id
                  ? 'bg-[#1A1F26] text-white border border-[#D4AF37] shadow-sm'
                  : 'bg-[#0A0C10] text-gray-400 hover:text-gray-200 border border-transparent'
              }`}
            >
              {btn.label}
            </button>
          ))}

          {/* High safety chip */}
          <button
            id="filter-high-safety"
            onClick={() => setHighSafetyOnly(!highSafetyOnly)}
            className={`px-3 py-1.5 rounded-xl font-semibold transition-all flex items-center gap-1 ${
              highSafetyOnly
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 shadow-sm'
                : 'bg-[#0A0C10] text-gray-400 hover:text-gray-200 border border-transparent'
            }`}
          >
            <Shield className="w-3 h-3 text-emerald-400" />
            <span>High Safety (80+)</span>
          </button>
        </div>

        {/* Right: Time-of-day & Category Filters */}
        <div className="flex items-center gap-2 ml-auto">
          {/* Time of day selector */}
          <div className="flex items-center gap-1 bg-[#0A0C10] p-1 rounded-xl border border-[#2D3748]">
            {[
              { id: 'all', label: 'All Day' },
              { id: 'morning', label: 'Morning', icon: Sunrise },
              { id: 'afternoon', label: 'Afternoon', icon: Sun },
              { id: 'evening', label: 'Evening', icon: Sunset }
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  id={`filter-time-${t.id}`}
                  onClick={() => setTimeFilter(t.id as any)}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                    timeFilter === t.id
                      ? 'bg-[#D4AF37] text-black font-bold'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {Icon && <Icon className="w-3 h-3" />}
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* TOP 3 RECOMMENDATION CARDS SHOWCASE */}
      {topRecommendations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topRecommendations.map((rec) => {
            const { destination, prediction, recommendationScore, rank, summaryExplanation, reasons, scoreBreakdown, isOpenAtEvaluatedHour } = rec;
            const isExpanded = !!expandedWhyThis[destination.id];

            return (
              <div
                key={destination.id}
                id={`smart-recommendation-card-${destination.id}`}
                className="group bg-[#12151C] rounded-3xl border border-[#1F2937] hover:border-[#D4AF37]/60 shadow-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#D4AF37]/15 relative"
              >
                {/* TOP RANK RIBBON & MATCH SCORE */}
                <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-xl text-xs font-bold shadow-lg flex items-center gap-1.5 uppercase tracking-wider ${
                    rank === 1
                      ? 'bg-gradient-to-r from-[#D4AF37] to-amber-300 text-black shadow-[#D4AF37]/30 ring-2 ring-[#D4AF37]/40'
                      : rank === 2
                      ? 'bg-gradient-to-r from-slate-200 to-gray-400 text-black shadow-white/20'
                      : 'bg-gradient-to-r from-amber-700 to-amber-900 text-amber-100 border border-amber-500/40'
                  }`}>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>#{rank} Top Pick</span>
                  </span>
                </div>

                <div className="absolute top-3 right-3 z-10">
                  <div className="px-3 py-1 rounded-xl bg-[#0A0C10]/90 backdrop-blur-md border border-[#D4AF37]/50 text-right shadow-lg">
                    <span className="text-[10px] text-gray-400 uppercase tracking-widest block font-medium">Match</span>
                    <span className="text-sm font-extrabold text-[#D4AF37] font-mono leading-none">
                      {recommendationScore}<span className="text-[10px] text-gray-400 font-normal">/100</span>
                    </span>
                  </div>
                </div>

                {/* DESTINATION IMAGE BANNER */}
                <div className="relative h-52 w-full overflow-hidden bg-[#1A1F26]">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12151C] via-[#12151C]/40 to-transparent" />

                  {/* Destination Category & Location */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-gray-300">
                    <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-[#1A1F26]/90 text-gray-200 border border-[#2D3748] uppercase tracking-wider">
                      {destination.category}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-gray-300">
                      <MapPin className="w-3 h-3 text-[#D4AF37]" />
                      <span>{destination.city}</span>
                    </span>
                  </div>
                </div>

                {/* CARD BODY */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  
                  {/* Title & Short Description */}
                  <div>
                    <h3 
                      onClick={() => onSelectDestination(destination)}
                      className="text-lg sm:text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors cursor-pointer line-clamp-1"
                    >
                      {destination.name}
                    </h3>
                    <p className="text-xs text-gray-400 mt-1 line-clamp-2 leading-relaxed">
                      {destination.tagline || destination.description}
                    </p>
                  </div>

                  {/* ML PREDICTED METRICS GRID */}
                  <div className="grid grid-cols-2 gap-2.5 bg-[#1A1F26] p-3.5 rounded-2xl border border-[#2D3748]">
                    
                    {/* Footfall Prediction */}
                    <div>
                      <div className="flex items-center gap-1 text-[10px] text-gray-400 uppercase tracking-wider font-semibold">
                        <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>Est. Crowd</span>
                      </div>
                      <div className="flex items-baseline gap-1.5 mt-1">
                        <span className="text-base font-bold text-white font-mono">
                          {prediction.currentCrowd.toLocaleString()}
                        </span>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold border uppercase ${getDensityBadge(prediction.crowdDensityLevel)}`}>
                          {prediction.crowdDensityLevel}
                        </span>
                      </div>
                      <span className="text-[10px] text-gray-500 font-mono block mt-0.5">
                        {prediction.capacityPercentage}% capacity
                      </span>
                    </div>

                    {/* Safety Score */}
                    <div>
                      <div className="flex items-center gap-1 text-[10px] text-gray-400 uppercase tracking-wider font-semibold">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Safety Index</span>
                      </div>
                      <div className="flex items-baseline gap-1.5 mt-1">
                        <span className="text-base font-bold text-white font-mono">
                          {prediction.safetyScore}
                          <span className="text-[10px] text-gray-500 font-normal">/100</span>
                        </span>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold border uppercase ${getSafetyBadge(prediction.safetyScore)}`}>
                          {prediction.safetyRating}
                        </span>
                      </div>
                      <span className="text-[10px] text-emerald-400/80 font-mono block mt-0.5">
                        evacuation safe
                      </span>
                    </div>

                  </div>

                  {/* RECOMMENDED TIME SLOT */}
                  <div className="bg-[#0A0C10] p-3 rounded-xl border border-[#2D3748] flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-[#1A1F26] text-[#D4AF37]">
                        <Clock className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-400 uppercase tracking-wider block font-semibold">Best Visiting Window</span>
                        <span className="text-white font-semibold font-mono text-xs">{prediction.bestTimeSlot.slot}</span>
                      </div>
                    </div>
                    <span className="text-emerald-400 font-mono text-xs font-bold px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                      -{prediction.bestTimeSlot.savingsVsPeakPercent}% rush
                    </span>
                  </div>

                  {/* SUMMARY EXPLANATION BANNER */}
                  <div className="bg-[#1A1F26]/70 p-3 rounded-xl border border-[#2D3748] text-xs text-gray-300 leading-relaxed flex items-start gap-2">
                    <Info className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <p className="text-[11px] text-gray-300">
                      {summaryExplanation}
                    </p>
                  </div>

                  {/* "WHY THIS RECOMMENDATION?" EXPANDABLE ACCORDION */}
                  <div className="border-t border-[#1F2937] pt-3">
                    <button
                      id={`why-this-toggle-${destination.id}`}
                      onClick={() => toggleWhyThis(destination.id)}
                      className="w-full flex items-center justify-between text-xs font-bold text-[#D4AF37] hover:text-[#e4c45b] transition-colors py-1 select-none"
                    >
                      <span className="flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Why this recommendation?</span>
                      </span>
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>

                    {isExpanded && (
                      <div className="mt-3 space-y-3 bg-[#0A0C10] p-3.5 rounded-xl border border-[#2D3748] text-xs animate-in fade-in duration-200">
                        {/* Bullet points */}
                        <div className="space-y-2">
                          {reasons.map((r, i) => (
                            <div key={i} className="flex items-start gap-2 text-gray-300">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span className="text-[11px] leading-tight">{r}</span>
                            </div>
                          ))}
                        </div>

                        {/* Score Breakdown Bar */}
                        <div className="pt-2 border-t border-[#1F2937] space-y-1.5">
                          <div className="flex items-center justify-between text-[10px] text-gray-400 font-mono">
                            <span>Score Composition:</span>
                            <span className="text-[#D4AF37] font-bold">Total: {recommendationScore}/100</span>
                          </div>
                          
                          <div className="grid grid-cols-3 gap-1.5 text-center font-mono text-[10px]">
                            <div className="bg-[#12151C] p-1 rounded border border-[#2D3748]">
                              <span className="text-gray-400 block text-[9px]">Crowd ({scoreBreakdown.weights.crowd}%)</span>
                              <span className="text-white font-bold">{scoreBreakdown.crowdScore}</span>
                            </div>
                            <div className="bg-[#12151C] p-1 rounded border border-[#2D3748]">
                              <span className="text-gray-400 block text-[9px]">Safety ({scoreBreakdown.weights.safety}%)</span>
                              <span className="text-emerald-400 font-bold">{scoreBreakdown.safetyScore}</span>
                            </div>
                            <div className="bg-[#12151C] p-1 rounded border border-[#2D3748]">
                              <span className="text-gray-400 block text-[9px]">Time ({scoreBreakdown.weights.time}%)</span>
                              <span className="text-cyan-300 font-bold">{scoreBreakdown.timeScore}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="pt-2 flex items-center gap-2">
                    <button
                      id={`rec-view-forecast-${destination.id}`}
                      onClick={() => onSelectDestination(destination)}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-[#D4AF37] text-black font-bold text-xs hover:bg-[#e4c45b] transition-all shadow-md active:scale-95 flex items-center justify-center gap-1.5"
                    >
                      <span>Live Forecast & Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    {onPlanTripWithPlace && (
                      <button
                        id={`rec-plan-trip-${destination.id}`}
                        onClick={() => onPlanTripWithPlace(destination)}
                        title="Add to Itinerary Planner"
                        className="p-2.5 rounded-xl bg-[#1A1F26] text-gray-300 hover:text-white hover:bg-[#212731] border border-[#2D3748] transition-colors"
                      >
                        <Clock className="w-4 h-4 text-cyan-400" />
                      </button>
                    )}

                    {onAskAi && (
                      <button
                        id={`rec-ask-ai-${destination.id}`}
                        onClick={() => onAskAi(`What are the travel tips and optimal Aarti times for ${destination.name}?`)}
                        title="Ask AI Assistant about this place"
                        className="p-2.5 rounded-xl bg-[#1A1F26] text-gray-300 hover:text-[#D4AF37] hover:bg-[#212731] border border-[#2D3748] transition-colors"
                      >
                        <Bot className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12 bg-[#12151C] rounded-3xl border border-[#1F2937] space-y-3">
          <Filter className="w-10 h-10 text-gray-500 mx-auto" />
          <h3 className="text-base font-bold text-white">No destinations match the active filters</h3>
          <p className="text-xs text-gray-400">Try broadening your crowd level or safety filter criteria.</p>
          <button
            onClick={resetPreferences}
            className="px-4 py-2 rounded-xl bg-[#1A1F26] text-[#D4AF37] text-xs font-bold hover:bg-[#212731] border border-[#D4AF37]/30 inline-flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        </div>
      )}

      {/* SHOW ALL RANKED DESTINATIONS TOGGLE */}
      {remainingRecommendations.length > 0 && (
        <div className="pt-2">
          <div className="text-center">
            <button
              id="toggle-all-ranked-btn"
              onClick={() => setShowAllRanked(!showAllRanked)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#12151C] hover:bg-[#1A1F26] text-gray-300 hover:text-white border border-[#2D3748] text-xs font-bold transition-all shadow-md active:scale-95"
            >
              <span>{showAllRanked ? 'Hide Other Ranked Destinations' : `View All ${allRankedRecommendations.length} Ranked Destinations (#4 - #${allRankedRecommendations.length})`}</span>
              {showAllRanked ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>

          {showAllRanked && (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-300">
              {remainingRecommendations.map((rec) => {
                const { destination, prediction, recommendationScore, rank, summaryExplanation, reasons, scoreBreakdown } = rec;
                const isExpanded = !!expandedWhyThis[destination.id];

                return (
                  <div
                    key={destination.id}
                    id={`smart-recommendation-card-${destination.id}`}
                    className="bg-[#12151C] rounded-2xl border border-[#1F2937] hover:border-[#D4AF37]/40 p-5 flex flex-col justify-between space-y-4 shadow-xl"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold bg-[#1A1F26] text-gray-300 border border-[#2D3748]">
                          Rank #{rank}
                        </span>
                        <span className="text-xs font-mono font-bold text-[#D4AF37]">
                          Score: {recommendationScore}/100
                        </span>
                      </div>

                      <h4
                        onClick={() => onSelectDestination(destination)}
                        className="text-base font-bold text-white hover:text-[#D4AF37] transition-colors cursor-pointer mt-2"
                      >
                        {destination.name}
                      </h4>
                      <p className="text-xs text-gray-400 line-clamp-1 mt-0.5">{destination.category}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 bg-[#1A1F26] p-2.5 rounded-xl text-xs font-mono">
                      <div>
                        <span className="text-[10px] text-gray-400 block">Est. Crowd:</span>
                        <span className="text-white font-bold">{prediction.currentCrowd}</span>
                        <span className={`ml-1 text-[9px] px-1 py-0.2 rounded ${getDensityBadge(prediction.crowdDensityLevel)}`}>
                          {prediction.crowdDensityLevel}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-400 block">Safety:</span>
                        <span className="text-emerald-400 font-bold">{prediction.safetyScore}/100</span>
                      </div>
                    </div>

                    <div className="text-[11px] text-gray-300 leading-snug bg-[#0A0C10] p-2.5 rounded-lg border border-[#2D3748]">
                      {summaryExplanation}
                    </div>

                    <button
                      onClick={() => onSelectDestination(destination)}
                      className="w-full py-2 rounded-xl bg-[#1A1F26] hover:bg-[#D4AF37] text-gray-200 hover:text-black font-bold text-xs transition-all border border-[#2D3748]"
                    >
                      View Live Forecast
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

    </section>
  );
};
