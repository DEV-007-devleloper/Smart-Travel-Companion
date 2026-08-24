import React from 'react';
import { MapPin, Clock, ShieldCheck, Users, ArrowRight, Star } from 'lucide-react';
import { Destination, DayType, WeatherType } from '../types';
import { predictCrowd } from '../lib/mlPrediction';

interface DestinationCardProps {
  destination: Destination;
  onSelect: (destination: Destination) => void;
  evaluatedHour: number;
  dayType: DayType;
  weather: WeatherType;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({
  destination,
  onSelect,
  evaluatedHour,
  dayType,
  weather
}) => {
  const prediction = predictCrowd({
    destination,
    targetHour: evaluatedHour,
    dayType,
    weather
  });

  const getDensityBadge = (level: string) => {
    switch (level) {
      case 'Low':
        return 'bg-green-500/15 text-green-400 border-green-500/30';
      case 'Moderate':
        return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
      case 'High':
        return 'bg-orange-500/15 text-orange-300 border-orange-500/30';
      default:
        return 'bg-rose-500/15 text-rose-400 border-rose-500/30';
    }
  };

  const getSafetyBadge = (score: number) => {
    if (score >= 80) return 'text-green-400 bg-green-500/10 border-green-500/30';
    if (score >= 60) return 'text-teal-300 bg-teal-500/10 border-teal-500/30';
    if (score >= 40) return 'text-amber-300 bg-amber-500/10 border-amber-500/30';
    return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
  };

  return (
    <div 
      id={`destination-card-${destination.id}`}
      className="group bg-[#12151C] rounded-2xl border border-[#1F2937] hover:border-[#D4AF37]/50 shadow-xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#D4AF37]/10"
    >
      {/* Image Banner */}
      <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#1A1F26]">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C10] via-black/40 to-transparent"></div>

        {/* Category Pill */}
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-[#D4AF37] text-black shadow-md uppercase tracking-wider">
            {destination.category}
          </span>
        </div>

        {/* Rating */}
        <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#12151C]/90 backdrop-blur-md text-xs font-bold text-[#D4AF37] border border-[#2D3748]">
          <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
          <span>{destination.rating}</span>
          <span className="text-gray-400 font-normal text-[10px]">({destination.reviewCount.toLocaleString()})</span>
        </div>

        {/* Quick Location */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-gray-300">
          <span className="flex items-center gap-1 truncate max-w-[70%]">
            <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
            <span className="truncate text-gray-200">{destination.city}</span>
          </span>
          <span className="text-[#D4AF37] text-[11px] font-semibold">{destination.entryFee}</span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        
        <div>
          <h3 className="text-lg font-bold text-white group-hover:text-[#D4AF37] transition-colors line-clamp-1">
            {destination.name}
          </h3>
          <p className="text-xs text-gray-400 mt-1 line-clamp-2 leading-relaxed">
            {destination.description}
          </p>
        </div>

        {/* ML Crowd & Safety Metrics Strip */}
        <div className="grid grid-cols-2 gap-2.5 bg-[#1A1F26] p-3 rounded-xl border border-[#2D3748]">
          
          {/* Crowd Metric */}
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
          </div>

          {/* Safety Metric */}
          <div>
            <div className="flex items-center gap-1 text-[10px] text-gray-400 uppercase tracking-wider font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-green-400" />
              <span>Safety</span>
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
          </div>

        </div>

        {/* Best Time Snippet */}
        <div className="flex items-center justify-between text-xs text-gray-300 pt-2 border-t border-[#1F2937]">
          <div className="flex items-center gap-1.5 text-gray-400">
            <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Best: <strong className="text-[#D4AF37] font-semibold">{prediction.bestTimeSlot.slot}</strong></span>
          </div>
          <span className="text-[11px] text-green-400 font-semibold">
            -{prediction.bestTimeSlot.savingsVsPeakPercent}% crowd
          </span>
        </div>

        {/* Action Button */}
        <button
          id={`btn-view-${destination.id}`}
          onClick={() => onSelect(destination)}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#1A1F26] hover:bg-[#D4AF37] text-gray-200 hover:text-black transition-all duration-200 border border-[#2D3748] hover:border-[#D4AF37] shadow-md active:scale-98"
        >
          <span>View Detailed Dashboard</span>
          <ArrowRight className="w-4 h-4" />
        </button>

      </div>
    </div>
  );
};

