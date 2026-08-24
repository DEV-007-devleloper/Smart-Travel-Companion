import React, { useState, useEffect } from 'react';
import {
  Clock, MapPin, Sparkles, Navigation, CheckCircle2, ShieldCheck,
  Users, ArrowRight, Copy, Check, Calendar, Footprints, AlertTriangle,
  Bookmark, Trash2, ChevronRight, Eye, RefreshCw, Car, Ship,
  SlidersHorizontal, Award, Sparkle, Info, Layers
} from 'lucide-react';
import { Destination, TripPlan, DayType, WeatherType } from '../types';
import {
  generateSmartItinerary,
  saveItineraryToStorage,
  getSavedItinerariesFromStorage,
  deleteSavedItineraryFromStorage,
  formatTimeFloat
} from '../lib/itineraryPlanner';

interface TripPlannerViewProps {
  destinations: Destination[];
  onSelectDestination: (dest: Destination) => void;
  preselectedDestination?: Destination | null;
  dayType?: DayType;
  weather?: WeatherType;
}

export const TripPlannerView: React.FC<TripPlannerViewProps> = ({
  destinations,
  onSelectDestination,
  preselectedDestination,
  dayType = 'Weekend' as DayType,
  weather = 'Pleasant & Cool' as WeatherType
}) => {
  const currentDayType: DayType = dayType || 'Weekend';
  const currentWeather: WeatherType = weather || 'Pleasant & Cool';

  // Config inputs
  const todayStr = new Date().toISOString().split('T')[0];
  const [tripDate, setTripDate] = useState<string>(todayStr);
  const [startHour, setStartHour] = useState<number>(8); // 8:00 AM
  const [endHour, setEndHour] = useState<number>(20); // 8:00 PM
  const [selectedDestIds, setSelectedDestIds] = useState<string[]>(() => {
    if (preselectedDestination) {
      const others = destinations.filter((d) => d.id !== preselectedDestination.id).slice(0, 3);
      return [preselectedDestination.id, ...others.map((d) => d.id)];
    }
    return destinations.slice(0, 4).map((d) => d.id);
  });

  const [crowdPreference, setCrowdPreference] = useState<'low' | 'balanced' | 'any'>('low');
  const [preferredTimeOfDay, setPreferredTimeOfDay] = useState<'any' | 'morning' | 'afternoon' | 'evening'>('any');
  const [maxDestinations, setMaxDestinations] = useState<number>(4);
  const [pace, setPace] = useState<'Relaxed' | 'Balanced' | 'Fast-Paced'>('Balanced');

  // Itinerary generation state
  const [currentPlan, setCurrentPlan] = useState<TripPlan>(() => {
    return generateSmartItinerary({
      destinations,
      selectedDestinationIds: preselectedDestination
        ? [preselectedDestination.id, ...destinations.filter((d) => d.id !== preselectedDestination.id).slice(0, 3).map((d) => d.id)]
        : destinations.slice(0, 4).map((d) => d.id),
      tripDate: todayStr,
      startHour: 8,
      endHour: 20,
      pace: 'Balanced',
      crowdPreference: 'low',
      preferredTimeOfDay: 'any',
      maxDestinations: 4,
      dayType: currentDayType,
      weather: currentWeather
    });
  });

  // UI helpers
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [saveToast, setSaveToast] = useState<string | null>(null);
  const [savedPlans, setSavedPlans] = useState<TripPlan[]>([]);
  const [showSavedModal, setShowSavedModal] = useState<boolean>(false);

  // Load saved plans on mount
  useEffect(() => {
    setSavedPlans(getSavedItinerariesFromStorage());
  }, []);

  // Update plan when preselected destination changes from outside
  useEffect(() => {
    if (preselectedDestination && !selectedDestIds.includes(preselectedDestination.id)) {
      const updated = [preselectedDestination.id, ...selectedDestIds.slice(0, 3)];
      setSelectedDestIds(updated);
      handleGenerate(updated);
    }
  }, [preselectedDestination]);

  // Handler to toggle destination selection
  const toggleDestination = (id: string) => {
    if (selectedDestIds.includes(id)) {
      if (selectedDestIds.length <= 1) return; // Keep at least one
      setSelectedDestIds(selectedDestIds.filter((item) => item !== id));
    } else {
      setSelectedDestIds([...selectedDestIds, id]);
    }
  };

  // Quick preset selections
  const applyPreset = (presetName: string) => {
    let ids: string[] = [];
    if (presetName === 'all') {
      ids = destinations.map((d) => d.id);
    } else if (presetName === 'spiritual') {
      ids = destinations.filter((d) => d.category.includes('Spiritual') || d.id.includes('kashi') || d.id.includes('ghat')).map((d) => d.id);
    } else if (presetName === 'heritage') {
      ids = destinations.filter((d) => d.category.includes('Historical') || d.category.includes('Cultural') || d.id === 'ramnagar-fort' || d.id === 'sarnath').map((d) => d.id);
    } else if (presetName === 'ghats') {
      ids = destinations.filter((d) => d.id.includes('ghat')).map((d) => d.id);
    }
    if (ids.length > 0) {
      setSelectedDestIds(ids);
    }
  };

  // Execute Generation
  const handleGenerate = (destIdsToUse: string[] = selectedDestIds) => {
    setIsGenerating(true);
    setTimeout(() => {
      const plan = generateSmartItinerary({
        destinations,
        selectedDestinationIds: destIdsToUse,
        tripDate,
        startHour,
        endHour,
        pace,
        crowdPreference,
        preferredTimeOfDay,
        maxDestinations,
        dayType: currentDayType,
        weather: currentWeather
      });
      setCurrentPlan(plan);
      setIsGenerating(false);
    }, 250);
  };

  // Save to localStorage
  const handleSaveTrip = () => {
    const success = saveItineraryToStorage(currentPlan);
    if (success) {
      setSavedPlans(getSavedItinerariesFromStorage());
      setSaveToast('Itinerary successfully saved to your browser!');
      setTimeout(() => setSaveToast(null), 3000);
    }
  };

  // Delete from localStorage
  const handleDeleteSavedTrip = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteSavedItineraryFromStorage(id);
    setSavedPlans(getSavedItinerariesFromStorage());
  };

  // Load a saved plan
  const handleLoadSavedPlan = (plan: TripPlan) => {
    setCurrentPlan(plan);
    if (plan.tripDate) setTripDate(plan.tripDate);
    if (plan.pace) setPace(plan.pace);
    if (plan.stops) {
      setSelectedDestIds(plan.stops.map((s) => s.destinationId));
    }
    setShowSavedModal(false);
    setSaveToast(`Loaded saved itinerary: "${plan.title}"`);
    setTimeout(() => setSaveToast(null), 3000);
  };

  // Copy text to clipboard
  const handleCopyItinerary = () => {
    const text =
      `🌟 ${currentPlan.title} (${currentPlan.pace} Pace)\n` +
      `📅 Date: ${currentPlan.tripDate || 'Flexible'}\n` +
      `⏱ Available Window: ${currentPlan.availableStartTime} – ${currentPlan.availableEndTime} (~${currentPlan.durationHours} hrs total)\n` +
      `🛡 Average Safety Index: ${currentPlan.averageSafetyScore}/100\n\n` +
      `📋 SCHEDULED STOPS:\n` +
      currentPlan.stops
        .map(
          (s, i) =>
            `${i + 1}. [${s.timeWindow || s.time}] ${s.destinationName}\n` +
            `   • Expected Crowd: ~${s.predictedCrowd} (${s.crowdDensity})\n` +
            `   • Safety Score: ${s.safetyScore}/100\n` +
            `   • Duration: ${s.durationMinutes} mins\n` +
            `   • Scheduling Reason: ${s.schedulingReason || s.notes}` +
            (s.travelTimeToNextMin
              ? `\n   ↓ ${s.travelTimeToNextMin} min transit (${s.travelModeToNext})`
              : '')
        )
        .join('\n\n') +
      `\n\n💡 WHY THIS ITINERARY?\n` +
      (currentPlan.explanations || []).map((e) => `• ${e}`).join('\n') +
      `\n\nGenerated via Smart Tourist Companion (Random Forest ML Crowd Model)`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-[#1A1F26] p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
              <Clock className="w-3.5 h-3.5" />
              <span>Phase 5: Smart Trip Planner & Route Engine</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              AI-Powered Varanasi Itinerary Planner
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Construct a practical, congestion-free day plan. Our algorithm schedules each attraction during its lowest predicted crowd slot and cultural peak (e.g. Aarti ceremonies, museum operating hours), computing transit times and safety scores.
            </p>
          </div>

          {/* Action buttons: Saved Trips & Copy */}
          <div className="flex items-center gap-3 self-start md:self-center">
            <button
              onClick={() => setShowSavedModal(true)}
              className="relative flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors"
            >
              <Bookmark className="w-4 h-4 text-[#D4AF37]" />
              <span>Saved Trips</span>
              {savedPlans.length > 0 && (
                <span className="w-5 h-5 rounded-full bg-[#D4AF37] text-slate-950 font-bold text-[10px] flex items-center justify-center">
                  {savedPlans.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Save Toast Notification */}
      {saveToast && (
        <div className="p-3 bg-emerald-500/20 border border-emerald-500/40 rounded-2xl text-emerald-300 text-xs flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
          <span>{saveToast}</span>
        </div>
      )}

      {/* Grid: Left Config Panel + Right Itinerary Display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* ============================================================ */}
        {/* LEFT COLUMN: ITINERARY CONTROLS (4 cols)                    */}
        {/* ============================================================ */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-slate-900 p-5 rounded-3xl border border-slate-800 space-y-5 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-emerald-400" />
                Trip Preferences
              </h2>
              <span className="text-[11px] text-slate-400">Step 1 of 2</span>
            </div>

            {/* Trip Date */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                Trip Date
              </label>
              <input
                type="date"
                value={tripDate}
                onChange={(e) => setTripDate(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Time Window (Start & End) */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                Available Time Window
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="text-[11px] text-slate-400 block mb-1">Start Time</span>
                  <select
                    value={startHour}
                    onChange={(e) => setStartHour(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    {[5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((h) => (
                      <option key={h} value={h}>
                        {formatTimeFloat(h)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 block mb-1">End Time</span>
                  <select
                    value={endHour}
                    onChange={(e) => setEndHour(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    {[16, 17, 18, 19, 20, 21, 22, 23].map((h) => (
                      <option key={h} value={h}>
                        {formatTimeFloat(h)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <p className="text-[10px] text-slate-400">
                Total Available Window: ~{Math.max(1, endHour - startHour)} Hours
              </p>
            </div>

            {/* Max Destinations & Pace */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                  Max Stops
                </label>
                <div className="flex items-center gap-1">
                  {[2, 3, 4, 5, 6].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setMaxDestinations(num)}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        maxDestinations === num
                          ? 'bg-emerald-500 text-slate-950 shadow-sm'
                          : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                  Tour Pace
                </label>
                <select
                  value={pace}
                  onChange={(e) => setPace(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="Relaxed">Relaxed (2h / stop)</option>
                  <option value="Balanced">Balanced (1.5h / stop)</option>
                  <option value="Fast-Paced">Fast-Paced (1h / stop)</option>
                </select>
              </div>
            </div>

            {/* Crowd Preference */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                <span>Crowd Preference</span>
                <span className="text-[10px] text-emerald-400 font-mono">ML Guided</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'low', label: 'Low Crowd' },
                  { id: 'balanced', label: 'Balanced' },
                  { id: 'any', label: 'Any Level' }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCrowdPreference(item.id as any)}
                    className={`py-2 px-2 rounded-xl text-xs font-medium text-center transition-all ${
                      crowdPreference === item.id
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 font-bold'
                        : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Preferred Time of Day */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">
                Preferred Time of Day
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'any', label: 'Any Time' },
                  { id: 'morning', label: 'Morning Peak' },
                  { id: 'afternoon', label: 'Afternoon' },
                  { id: 'evening', label: 'Evening Aarti' }
                ].map((slot) => (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => setPreferredTimeOfDay(slot.id as any)}
                    className={`py-1.5 px-2 rounded-xl text-[11px] font-medium text-center transition-all ${
                      preferredTimeOfDay === slot.id
                        ? 'bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/50 font-bold'
                        : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                    }`}
                  >
                    {slot.label}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Destination Selection Card */}
          <div className="bg-slate-900 p-5 rounded-3xl border border-slate-800 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                  Select Destinations ({selectedDestIds.length} chosen)
                </h3>
                <p className="text-[10px] text-slate-400">Choose iconic spots for your trip</p>
              </div>

              {/* Quick Preset Buttons */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => applyPreset('all')}
                  className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-semibold"
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset('spiritual')}
                  className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 text-[10px] font-semibold"
                >
                  Spiritual
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset('ghats')}
                  className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400 text-[10px] font-semibold"
                >
                  Ghats
                </button>
              </div>
            </div>

            {/* Destinations Checklist */}
            <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
              {destinations.map((dest) => {
                const isSelected = selectedDestIds.includes(dest.id);
                return (
                  <div
                    key={dest.id}
                    onClick={() => toggleDestination(dest.id)}
                    className={`flex items-center gap-3 p-2.5 rounded-2xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-emerald-950/20 border-emerald-500/40 text-white'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-lg flex items-center justify-center text-xs font-bold transition-colors ${
                        isSelected
                          ? 'bg-emerald-500 text-slate-950'
                          : 'border border-slate-700 bg-slate-900'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>

                    <img
                      src={dest.image}
                      alt={dest.name}
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 rounded-xl object-cover shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold truncate text-white">{dest.name}</h4>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400">
                        <span className="truncate">{dest.category}</span>
                        <span>•</span>
                        <span className="text-slate-400">Open {dest.openingHours.split('(')[0]}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* GENERATE ITINERARY BUTTON */}
            <button
              onClick={() => handleGenerate()}
              disabled={isGenerating || selectedDestIds.length === 0}
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all active:scale-[0.99] disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Computing Random Forest Schedule...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 fill-slate-950" />
                  <span>Generate Smart Itinerary</span>
                </>
              )}
            </button>

          </div>

        </div>

        {/* ============================================================ */}
        {/* RIGHT COLUMN: TIMELINE & ITINERARY CARDS (8 cols)           */}
        {/* ============================================================ */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Plan Summary Bar */}
          <div className="bg-slate-900 p-5 rounded-3xl border border-slate-800 shadow-lg space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">
                    {currentPlan.tripDate ? `Itinerary for ${currentPlan.tripDate}` : 'Optimized Itinerary'}
                  </span>
                  <span className="text-slate-500">•</span>
                  <span className="text-xs text-emerald-400 font-semibold">{currentPlan.pace} Pace</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white">
                  {currentPlan.title}
                </h2>
              </div>

              {/* Action Buttons: Save Trip & Copy */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handleSaveTrip}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold transition-all active:scale-95"
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>Save Trip</span>
                </button>

                <button
                  onClick={handleCopyItinerary}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-all active:scale-95"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400 font-bold">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Schedule</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Quick Metrics Badge Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 space-y-0.5">
                <span className="text-[10px] text-slate-400 uppercase font-semibold flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-cyan-400" /> Total Stops
                </span>
                <p className="text-base font-extrabold text-white">{currentPlan.totalPlaces} Destinations</p>
              </div>

              <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 space-y-0.5">
                <span className="text-[10px] text-slate-400 uppercase font-semibold flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#D4AF37]" /> Total Duration
                </span>
                <p className="text-base font-extrabold text-white">{currentPlan.durationHours} Hours</p>
              </div>

              <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 space-y-0.5">
                <span className="text-[10px] text-slate-400 uppercase font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" /> Safety Index
                </span>
                <p className="text-base font-extrabold text-emerald-400">{currentPlan.averageSafetyScore} / 100</p>
              </div>

              <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 space-y-0.5">
                <span className="text-[10px] text-slate-400 uppercase font-semibold flex items-center gap-1">
                  <Car className="w-3 h-3 text-indigo-400" /> Total Transit
                </span>
                <p className="text-base font-extrabold text-white">~{currentPlan.totalTravelTimeMin || 35} Mins</p>
              </div>
            </div>

            {/* Conflict Warnings (if any) */}
            {currentPlan.conflicts && currentPlan.conflicts.length > 0 && (
              <div className="bg-amber-500/10 border border-amber-500/30 p-3.5 rounded-2xl space-y-1.5 text-xs text-amber-300">
                <div className="flex items-center gap-2 font-bold">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Scheduling Notes & Constraint Adjustments:</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-slate-300 pl-1 text-[11px]">
                  {currentPlan.conflicts.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* ============================================================ */}
          {/* TIMELINE-STYLE ITINERARY ITEMS                              */}
          {/* ============================================================ */}
          <div className="space-y-0 relative pl-4 sm:pl-6 border-l-2 border-slate-800 ml-3 sm:ml-4">
            
            {currentPlan.stops.map((stop, idx) => {
              const matchedDest = destinations.find((d) => d.id === stop.destinationId);
              
              // Crowd level color coding
              let badgeColor = 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
              if (stop.crowdDensity === 'Moderate') {
                badgeColor = 'bg-amber-500/20 text-amber-300 border-amber-500/30';
              } else if (stop.crowdDensity === 'High' || stop.crowdDensity === 'Very High') {
                badgeColor = 'bg-rose-500/20 text-rose-300 border-rose-500/30';
              }

              return (
                <div key={stop.destinationId + idx} className="relative pb-8 last:pb-2 group">
                  
                  {/* Step Node on timeline line */}
                  <div className="absolute -left-[25px] sm:-left-[33px] top-1.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-slate-900 border-2 border-emerald-500 text-white text-[11px] font-black flex items-center justify-center shadow-md">
                    {idx + 1}
                  </div>

                  {/* ITINERARY CARD */}
                  <div className="bg-slate-900 hover:bg-slate-850 p-5 rounded-3xl border border-slate-800 transition-all shadow-md space-y-4">
                    
                    {/* Header: Time window & Category */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                      <div className="flex items-center gap-2">
                        <div className="px-3 py-1 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono font-bold text-cyan-300 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-cyan-400" />
                          <span>{stop.timeWindow || stop.time}</span>
                        </div>
                        <span className="text-xs text-slate-400">({stop.durationMinutes} min stay)</span>
                      </div>

                      <div className="flex items-center gap-2">
                        {stop.isOpen === false ? (
                          <span className="px-2 py-0.5 rounded-lg bg-rose-500/20 border border-rose-500/30 text-rose-300 text-[10px] font-bold">
                            Closed at hour
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-lg bg-emerald-500/10 text-emerald-400 text-[10px] font-medium">
                            Open
                          </span>
                        )}
                        <span className="text-[11px] text-slate-400 font-medium">{stop.category}</span>
                      </div>
                    </div>

                    {/* Main Card Content */}
                    <div className="flex flex-col sm:flex-row items-start gap-4">
                      
                      {stop.destinationImage && (
                        <img
                          src={stop.destinationImage}
                          alt={stop.destinationName}
                          referrerPolicy="no-referrer"
                          className="w-full sm:w-28 h-28 rounded-2xl object-cover shrink-0 border border-slate-800"
                        />
                      )}

                      <div className="flex-1 space-y-2.5 w-full">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-base sm:text-lg font-black text-white hover:text-emerald-400 transition-colors cursor-pointer"
                              onClick={() => matchedDest && onSelectDestination(matchedDest)}
                            >
                              {stop.destinationName}
                            </h3>
                            <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">
                              {stop.notes}
                            </p>
                          </div>

                          {matchedDest && (
                            <button
                              onClick={() => onSelectDestination(matchedDest)}
                              className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-semibold flex items-center gap-1 shrink-0 transition-colors"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span className="hidden sm:inline">Details</span>
                            </button>
                          )}
                        </div>

                        {/* ML Prediction Badges */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs pt-1">
                          
                          <div className="bg-slate-950 p-2 rounded-xl border border-slate-800 flex items-center gap-2">
                            <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
                            <div>
                              <span className="text-[10px] text-slate-500 block">Expected Crowd</span>
                              <span className="font-bold text-white">~{stop.predictedCrowd}</span>
                            </div>
                          </div>

                          <div className="bg-slate-950 p-2 rounded-xl border border-slate-800 flex items-center gap-2">
                            <Layers className="w-3.5 h-3.5 text-cyan-400" />
                            <div>
                              <span className="text-[10px] text-slate-500 block">Crowd Level</span>
                              <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold border ${badgeColor}`}>
                                {stop.crowdDensity}
                              </span>
                            </div>
                          </div>

                          <div className="bg-slate-950 p-2 rounded-xl border border-slate-800 flex items-center gap-2 col-span-2 sm:col-span-1">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                            <div>
                              <span className="text-[10px] text-slate-500 block">Safety Score</span>
                              <span className="font-bold text-emerald-400">{stop.safetyScore} / 100</span>
                            </div>
                          </div>

                        </div>

                        {/* Scheduling reason pill */}
                        {stop.schedulingReason && (
                          <div className="bg-slate-950/80 p-2.5 rounded-xl border border-slate-800/80 text-[11px] text-slate-300 flex items-start gap-2">
                            <Sparkle className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                            <span><strong className="text-white">Smart Choice:</strong> {stop.schedulingReason}</span>
                          </div>
                        )}

                      </div>
                    </div>

                  </div>

                  {/* TRANSIT CONNECTOR TO NEXT STOP */}
                  {stop.travelTimeToNextMin && (
                    <div className="my-3 pl-3 flex items-center gap-3">
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/90 border border-slate-700 text-[11px] text-slate-300">
                        {stop.travelModeToNext?.includes('Walk') ? (
                          <Footprints className="w-3.5 h-3.5 text-emerald-400" />
                        ) : stop.travelModeToNext?.includes('Boat') ? (
                          <Ship className="w-3.5 h-3.5 text-cyan-400" />
                        ) : (
                          <Car className="w-3.5 h-3.5 text-indigo-400" />
                        )}
                        <span className="font-bold text-white">↓ {stop.travelTimeToNextMin} min travel</span>
                        <span className="text-slate-400">({stop.travelModeToNext})</span>
                        {stop.distanceToNextKm && (
                          <span className="text-[10px] text-slate-500">• {stop.distanceToNextKm} km</span>
                        )}
                      </div>
                    </div>
                  )}

                </div>
              );
            })}

          </div>

          {/* ============================================================ */}
          {/* "WHY THIS ITINERARY?" SMART EXPLANATION SECTION             */}
          {/* ============================================================ */}
          <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-lg space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">
                Why this itinerary?
              </h3>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Our scheduling engine calculated the following optimal parameters for your selected destinations:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              {(currentPlan.explanations && currentPlan.explanations.length > 0
                ? currentPlan.explanations
                : [
                    'Destinations were ordered geographically to minimize travel backtrack.',
                    'Stops were aligned with lowest historical queue and capacity congestion.'
                  ]
              ).map((exp, idx) => (
                <div
                  key={idx}
                  className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800/80 text-xs text-slate-300 flex items-start gap-2.5"
                >
                  <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 font-bold flex items-center justify-center shrink-0 text-[10px]">
                    ✓
                  </div>
                  <span className="leading-relaxed">{exp}</span>
                </div>
              ))}
            </div>

            <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 text-xs text-slate-400 flex items-center justify-between">
              <span>Estimated Daily Budget: <strong className="text-white">{currentPlan.budgetEstimate}</strong></span>
              <span className="text-[11px] text-emerald-400 font-mono">Random Forest Regressor</span>
            </div>
          </div>

        </div>

      </div>

      {/* ============================================================ */}
      {/* SAVED ITINERARIES MODAL                                      */}
      {/* ============================================================ */}
      {showSavedModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 space-y-5 max-h-[85vh] flex flex-col">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Bookmark className="w-5 h-5 text-[#D4AF37]" />
                <h3 className="text-lg font-bold text-white">Your Saved Itineraries</h3>
              </div>
              <button
                onClick={() => setShowSavedModal(false)}
                className="text-slate-400 hover:text-white text-xs px-2.5 py-1 rounded-lg bg-slate-800"
              >
                Close
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              {savedPlans.length === 0 ? (
                <div className="text-center py-12 space-y-2">
                  <Bookmark className="w-8 h-8 text-slate-600 mx-auto" />
                  <p className="text-xs text-slate-400">No saved itineraries found in browser storage.</p>
                  <p className="text-[11px] text-slate-500">Click "Save Trip" on any generated plan to store it here.</p>
                </div>
              ) : (
                savedPlans.map((plan) => (
                  <div
                    key={plan.id}
                    onClick={() => handleLoadSavedPlan(plan)}
                    className="bg-slate-950 p-4 rounded-2xl border border-slate-800 hover:border-emerald-500/50 cursor-pointer transition-all space-y-3 group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">
                          {plan.title}
                        </h4>
                        <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                          <span>{plan.tripDate || 'Custom Date'}</span>
                          <span>•</span>
                          <span>{plan.totalPlaces} Stops</span>
                          <span>•</span>
                          <span>{plan.durationHours} Hours</span>
                          <span>•</span>
                          <span className="text-emerald-400 font-semibold">{plan.averageSafetyScore}/100 Safety</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => handleDeleteSavedTrip(plan.id, e)}
                          className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                          title="Delete Saved Trip"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <button className="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 text-xs font-bold">
                          Load
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 text-[10px]">
                      {plan.stops.map((s, i) => (
                        <span key={i} className="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-slate-300">
                          {i + 1}. {s.destinationName.split(' ')[0]}
                        </span>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-slate-800 pt-3 flex justify-end">
              <button
                onClick={() => setShowSavedModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold"
              >
                Done
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
