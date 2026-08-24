import React, { useState, useMemo } from 'react';
import {
  Shield,
  ShieldAlert,
  ShieldCheck,
  Phone,
  PhoneCall,
  AlertTriangle,
  Users,
  MapPin,
  Clock,
  ExternalLink,
  Flame,
  Activity,
  UserCheck,
  Search,
  Filter,
  CheckCircle2,
  Info,
  ChevronRight,
  Wallet,
  Car,
  FileText,
  Sun,
  Lock,
  Compass
} from 'lucide-react';
import { Destination, DayType, WeatherType } from '../types';
import { predictCrowd, formatHourLabel } from '../lib/mlPrediction';
import { EMERGENCY_CONTACTS, GENERAL_SAFETY_TIPS, EmergencyContact, GeneralSafetyTip } from '../data/emergencyData';

interface SafetyCenterViewProps {
  destinations: Destination[];
  currentDestination?: Destination | null;
  onSelectDestination: (destination: Destination) => void;
  evaluatedHour: number;
  dayType: DayType;
  weather: WeatherType;
  isOnline?: boolean;
}

export const SafetyCenterView: React.FC<SafetyCenterViewProps> = ({
  destinations,
  currentDestination,
  onSelectDestination,
  evaluatedHour,
  dayType,
  weather,
  isOnline = true
}) => {
  const [selectedPlaceId, setSelectedPlaceId] = useState<string>(
    currentDestination?.id || destinations[0]?.id || 'kashi-vishwanath'
  );
  const [contactFilter, setContactFilter] = useState<string>('All');
  const [tipFilter, setTipFilter] = useState<string>('All');

  // Active destination object
  const activePlace = useMemo(() => {
    return destinations.find((d) => d.id === selectedPlaceId) || destinations[0];
  }, [destinations, selectedPlaceId]);

  // Compute ML Prediction for active destination at current simulation parameters
  const mlPrediction = useMemo(() => {
    if (!activePlace) return null;
    return predictCrowd({
      destination: activePlace,
      targetHour: evaluatedHour,
      dayType,
      weather
    });
  }, [activePlace, evaluatedHour, dayType, weather]);

  // Filtered contacts
  const filteredContacts = useMemo(() => {
    if (contactFilter === 'All') return EMERGENCY_CONTACTS;
    return EMERGENCY_CONTACTS.filter((c) => c.category === contactFilter);
  }, [contactFilter]);

  // Filtered tips
  const filteredTips = useMemo(() => {
    if (tipFilter === 'All') return GENERAL_SAFETY_TIPS;
    return GENERAL_SAFETY_TIPS.filter((t) => t.category === tipFilter);
  }, [tipFilter]);

  // Dynamic ML Safety Warning based on ML Crowd density & Safety Score
  const getContextualSafetyWarning = () => {
    if (!mlPrediction) return null;

    const { crowdDensityLevel, safetyScore, safetyRating, currentCrowd, capacityPercentage } = mlPrediction;

    if (crowdDensityLevel === 'Very High' || crowdDensityLevel === 'High') {
      return {
        level: 'warning',
        badge: 'High Crowd Alert',
        title: `High crowd predicted at ${activePlace.shortName} (${currentCrowd.toLocaleString()} visitors, ${capacityPercentage}% capacity)`,
        recommendation: 'Keep valuables secure in front pockets, maintain close contact with group members, and allow 20–30 minutes of additional transit buffer time.',
        borderClass: 'border-amber-500/50 bg-amber-500/10 text-amber-200'
      };
    }

    if (safetyScore >= 85) {
      return {
        level: 'safe',
        badge: 'Comfortable Safety Index',
        title: `Optimal visiting conditions at ${activePlace.shortName} (${currentCrowd.toLocaleString()} visitors, ${capacityPercentage}% capacity)`,
        recommendation: 'Low-to-moderate footfall allows comfortable exploration. Standard personal awareness is still advised.',
        borderClass: 'border-emerald-500/50 bg-emerald-500/10 text-emerald-200'
      };
    }

    return {
      level: 'moderate',
      badge: 'Moderate Footfall',
      title: `Moderate activity at ${activePlace.shortName} (${currentCrowd.toLocaleString()} visitors)`,
      recommendation: 'Expect standard queue times. Follow designated corridor lanes and keep hydrated.',
      borderClass: 'border-blue-500/50 bg-blue-500/10 text-blue-200'
    };
  };

  const contextualWarning = getContextualSafetyWarning();

  // Helper for tip icon
  const renderTipIcon = (iconType: string) => {
    switch (iconType) {
      case 'wallet':
        return <Wallet className="w-4 h-4 text-[#D4AF37]" />;
      case 'users':
        return <Users className="w-4 h-4 text-cyan-400" />;
      case 'car':
        return <Car className="w-4 h-4 text-emerald-400" />;
      case 'file-text':
        return <FileText className="w-4 h-4 text-purple-400" />;
      case 'sun':
        return <Sun className="w-4 h-4 text-amber-400" />;
      default:
        return <Shield className="w-4 h-4 text-[#D4AF37]" />;
    }
  };

  const getContactCategoryBadge = (category: string) => {
    switch (category) {
      case 'Police':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/40';
      case 'Ambulance':
        return 'bg-red-500/20 text-red-300 border-red-500/40';
      case 'Fire':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'Tourist Helpline':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'Women Helpline':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
      default:
        return 'bg-gray-500/20 text-gray-300 border-gray-500/40';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* 1. Header with Offline-Ready & ML distinction */}
      <div className="bg-[#12151C] p-6 sm:p-8 rounded-3xl border border-[#2D3748] space-y-3 relative overflow-hidden shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold">
            <Shield className="w-3.5 h-3.5" />
            <span>Tourist Safety & Emergency Hub</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-mono font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              100% Offline Accessible
            </span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
              Safety Center & Emergency Contacts
            </h1>
            <p className="text-xs sm:text-sm text-gray-400 max-w-2xl mt-1 leading-relaxed">
              Real-time contextual safety evaluations powered by our Random Forest ML predictions, combined with official static Varanasi emergency helplines and offline safety guidance.
            </p>
          </div>
        </div>

        {/* Clear Disclaimer Note */}
        <div className="bg-[#0A0C10]/80 p-3 rounded-2xl border border-[#2D3748] text-[11px] text-gray-400 flex items-start gap-2.5">
          <Info className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-gray-200">Notice & Attribution:</strong> The <strong className="text-[#D4AF37]">ML Safety Score</strong> is an algorithmic estimate calculated from predicted crowd congestion, daylight factors, and capacity ratios. Emergency phone numbers are verified static national/state helplines. The ML system provides guidance but does not guarantee personal safety.
          </p>
        </div>
      </div>

      {/* 2. Destination Context & ML Safety Score Card */}
      <div className="bg-[#12151C] p-6 rounded-3xl border border-[#2D3748] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2D3748] pb-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37] font-bold">
              Active Context
            </span>
            <h2 className="text-xl font-bold text-white flex items-center gap-2 mt-0.5">
              <MapPin className="w-5 h-5 text-[#D4AF37]" />
              Current Destination Safety Evaluation
            </h2>
          </div>

          {/* Quick Destination Switcher */}
          <div className="flex items-center gap-2">
            <label htmlFor="safety-place-selector" className="text-xs text-gray-400 whitespace-nowrap">
              Select Place:
            </label>
            <select
              id="safety-place-selector"
              value={selectedPlaceId}
              onChange={(e) => {
                setSelectedPlaceId(e.target.value);
                const found = destinations.find((d) => d.id === e.target.value);
                if (found) onSelectDestination(found);
              }}
              className="bg-[#1A1F26] border border-[#2D3748] text-white text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-[#D4AF37]"
            >
              {destinations.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Dynamic Metric Grid */}
        {mlPrediction && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Metric 1: ML Safety Score */}
            <div className="bg-[#0A0C10] p-4 rounded-2xl border border-[#2D3748] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400 font-medium">ML Safety Score</span>
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-bold text-emerald-400 font-mono">
                  {mlPrediction.safetyScore}
                </span>
                <span className="text-xs text-gray-500 font-mono">/ 100</span>
                <span className="ml-auto px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  {mlPrediction.safetyRating}
                </span>
              </div>
              <p className="text-[11px] text-gray-400">
                Algorithmically derived from {formatHourLabel(evaluatedHour)} footfall.
              </p>
            </div>

            {/* Metric 2: Predicted Crowd Density */}
            <div className="bg-[#0A0C10] p-4 rounded-2xl border border-[#2D3748] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400 font-medium">Predicted Crowd</span>
                <Users className="w-4 h-4 text-[#D4AF37]" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-bold text-white font-mono">
                  {mlPrediction.currentCrowd.toLocaleString()}
                </span>
                <span className="text-xs text-gray-500">visitors</span>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-gray-400">Density Level:</span>
                <span className={`font-bold ${
                  mlPrediction.crowdDensityLevel === 'Low'
                    ? 'text-emerald-400'
                    : mlPrediction.crowdDensityLevel === 'Moderate'
                    ? 'text-blue-400'
                    : mlPrediction.crowdDensityLevel === 'High'
                    ? 'text-amber-400'
                    : 'text-rose-400'
                }`}>
                  {mlPrediction.crowdDensityLevel} ({mlPrediction.capacityPercentage}%)
                </span>
              </div>
            </div>

            {/* Metric 3: Simulation Parameters */}
            <div className="bg-[#0A0C10] p-4 rounded-2xl border border-[#2D3748] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400 font-medium">Evaluating At</span>
                <Clock className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="text-base font-bold text-white font-mono">
                {formatHourLabel(evaluatedHour)}
              </div>
              <p className="text-[11px] text-gray-400">
                {dayType} • {weather}
              </p>
            </div>

            {/* Metric 4: Operating Status */}
            <div className="bg-[#0A0C10] p-4 rounded-2xl border border-[#2D3748] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400 font-medium">Opening Hours</span>
                <Lock className="w-4 h-4 text-purple-400" />
              </div>
              <div className="text-xs font-bold text-gray-200">
                {activePlace.openingHours}
              </div>
              <p className="text-[11px] text-gray-400">
                Avg Duration: 60–90 min
              </p>
            </div>
          </div>
        )}

        {/* 3. Contextual ML Safety Recommendation Alert */}
        {contextualWarning && (
          <div className={`p-4 rounded-2xl border ${contextualWarning.borderClass} space-y-1.5`}>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span className="font-bold text-xs uppercase tracking-wider">
                {contextualWarning.badge}
              </span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-white">
              {contextualWarning.title}
            </p>
            <p className="text-xs leading-relaxed opacity-90">
              {contextualWarning.recommendation}
            </p>
          </div>
        )}

        {/* Place Specific Safety Tips */}
        {activePlace.safetyGuidelines && activePlace.safetyGuidelines.length > 0 && (
          <div className="bg-[#0A0C10] p-4 rounded-2xl border border-[#2D3748] space-y-2">
            <h4 className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider flex items-center gap-2">
              <Shield className="w-3.5 h-3.5" />
              Location-Specific Safety Rules for {activePlace.shortName}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
              {activePlace.safetyGuidelines.map((tip, idx) => (
                <div key={idx} className="bg-[#12151C] p-3 rounded-xl border border-[#2D3748] text-xs text-gray-300 flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 4. EMERGENCY SECTION - Quick Access & Click-to-Call */}
      <div className="bg-[#12151C] p-6 rounded-3xl border border-[#2D3748] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2D3748] pb-4">
          <div>
            <div className="flex items-center gap-2">
              <PhoneCall className="w-5 h-5 text-red-400" />
              <h2 className="text-xl font-bold text-white">
                Emergency Assistance & Helplines (Varanasi & National)
              </h2>
            </div>
            <p className="text-xs text-gray-400 mt-0.5">
              Verified static emergency numbers. Tap to call directly on mobile devices.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-1.5">
            {['All', 'Police', 'Ambulance', 'Fire', 'Tourist Helpline', 'Women Helpline'].map((cat) => (
              <button
                key={cat}
                onClick={() => setContactFilter(cat)}
                className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all ${
                  contactFilter === cat
                    ? 'bg-[#D4AF37] text-black font-bold'
                    : 'bg-[#1A1F26] text-gray-400 hover:text-white border border-[#2D3748]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Emergency Contact Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredContacts.map((contact) => (
            <div
              key={contact.id}
              className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                contact.priority === 'emergency'
                  ? 'bg-[#161B22] border-red-500/30 hover:border-red-500/60 shadow-lg shadow-red-950/20'
                  : 'bg-[#161B22] border-[#2D3748] hover:border-[#D4AF37]/50'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getContactCategoryBadge(contact.category)}`}>
                    {contact.category}
                  </span>
                  <span className="text-[10px] text-gray-400 font-mono">
                    {contact.availableHours}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white">
                  {contact.service}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">
                  {contact.description}
                </p>
              </div>

              {/* Click-to-call button */}
              <div className="pt-4 mt-2 border-t border-[#2D3748]/60 flex items-center justify-between">
                <div className="font-mono text-base font-bold text-[#D4AF37]">
                  {contact.number}
                </div>

                <a
                  href={`tel:${contact.number.replace(/[^0-9+]/g, '')}`}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-transform active:scale-95 ${
                    contact.priority === 'emergency'
                      ? 'bg-red-500 hover:bg-red-600 text-white shadow-md shadow-red-500/20'
                      : 'bg-[#D4AF37] hover:bg-[#b89528] text-black shadow-md shadow-[#D4AF37]/20'
                  }`}
                  aria-label={`Call ${contact.service} at ${contact.number}`}
                >
                  <Phone className="w-3 h-3" />
                  <span>Call</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. GENERAL DESTINATION-INDEPENDENT SAFETY GUIDELINES */}
      <div className="bg-[#12151C] p-6 rounded-3xl border border-[#2D3748] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2D3748] pb-4">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />
              <h2 className="text-xl font-bold text-white">
                General Tourist Safety Guidelines & Best Practices
              </h2>
            </div>
            <p className="text-xs text-gray-400 mt-0.5">
              Practical advice for heritage walks, riverfront navigation, and local transport.
            </p>
          </div>

          {/* Tip Category Filter */}
          <div className="flex flex-wrap gap-1.5">
            {['All', 'Valuables', 'Crowds', 'Transport', 'Etiquette & Law', 'Health & Climate', 'Scam Prevention'].map((cat) => (
              <button
                key={cat}
                onClick={() => setTipFilter(cat)}
                className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all ${
                  tipFilter === cat
                    ? 'bg-[#D4AF37] text-black font-bold'
                    : 'bg-[#1A1F26] text-gray-400 hover:text-white border border-[#2D3748]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Safety Tips Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTips.map((tip) => (
            <div
              key={tip.id}
              className="bg-[#0A0C10] p-5 rounded-2xl border border-[#2D3748] hover:border-[#D4AF37]/40 transition-all space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-xl bg-[#1A1F26] border border-[#2D3748]">
                  {renderTipIcon(tip.iconType)}
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-gray-800 text-gray-300">
                  {tip.category}
                </span>
              </div>

              <h3 className="font-bold text-white text-sm">
                {tip.title}
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                {tip.description}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
