import React, { useState, useRef, useEffect } from 'react';
import { Search, MapPin, Sparkles, Shield, Clock, TrendingUp, ArrowRight, Sun, Calendar, Check } from 'lucide-react';
import { Destination, DayType, WeatherType } from '../types';

interface HeroSectionProps {
  destinations: Destination[];
  onSelectDestination: (dest: Destination) => void;
  onExploreAll?: () => void;
  onOpenAssistant?: () => void;
  searchQuery?: string;
  setSearchQuery?: (q: string) => void;
  evaluatedHour?: number;
  setEvaluatedHour?: (hour: number) => void;
  selectedHour?: number;
  setSelectedHour?: (hour: number) => void;
  dayType?: DayType;
  setDayType?: (day: DayType) => void;
  selectedDayType?: DayType;
  setSelectedDayType?: (day: DayType) => void;
  weather?: WeatherType;
  setWeather?: (weather: WeatherType) => void;
  selectedWeather?: WeatherType;
  setSelectedWeather?: (weather: WeatherType) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  destinations,
  onSelectDestination,
  onExploreAll,
  onOpenAssistant,
  searchQuery: externalSearchQuery,
  setSearchQuery: setExternalSearchQuery,
  evaluatedHour,
  setEvaluatedHour,
  selectedHour,
  setSelectedHour,
  dayType,
  setDayType,
  selectedDayType,
  setSelectedDayType,
  weather,
  setWeather,
  selectedWeather,
  setSelectedWeather
}) => {
  const [internalSearch, setInternalSearch] = useState('');
  const [isOpenSuggestions, setIsOpenSuggestions] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const query = externalSearchQuery !== undefined ? externalSearchQuery : internalSearch;
  const setQuery = setExternalSearchQuery || setInternalSearch;

  const currentHour = evaluatedHour !== undefined ? evaluatedHour : (selectedHour !== undefined ? selectedHour : 16);
  const updateHour = setEvaluatedHour || setSelectedHour || (() => {});

  const currentDay = dayType || selectedDayType || 'Weekday';
  const updateDay = setDayType || setSelectedDayType || (() => {});

  const currentWeather = weather || selectedWeather || 'Clear & Sunny';
  const updateWeather = setWeather || setSelectedWeather || (() => {});

  const filteredDestinations = destinations.filter(
    (d) =>
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.category.toLowerCase().includes(query.toLowerCase()) ||
      d.tags.some((t) => t.toLowerCase().includes(query.toLowerCase())) ||
      d.bestKnownFor.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setIsOpenSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (dest: Destination) => {
    setQuery(dest.name);
    setIsOpenSuggestions(false);
    onSelectDestination(dest);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (filteredDestinations.length > 0) {
      handleSelect(filteredDestinations[0]);
    } else if (destinations.length > 0) {
      handleSelect(destinations[0]);
    }
  };

  const formatHour = (hour: number) => {
    const h = hour % 24;
    const ampm = h >= 12 ? 'PM' : 'AM';
    const displayH = h % 12 === 0 ? 12 : h % 12;
    return `${displayH}:00 ${ampm}`;
  };

  return (
    <section className="relative overflow-hidden pt-6 pb-12 sm:pt-12 sm:pb-16 bg-[#0A0C10] text-[#E0E0E0]">
      {/* Subtle Warm Luxury Glow Elements */}
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2"></div>
      <div className="absolute top-1/2 right-10 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Tagline Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#12151C] border border-[#1F2937] shadow-lg">
            <span className="flex h-2 w-2 rounded-full bg-[#D4AF37] animate-pulse" />
            <span className="text-[11px] font-bold text-[#D4AF37] uppercase tracking-widest">
              AI Crowd Prediction & Safety Companion
            </span>
          </div>
        </div>

        {/* Hero Headline & Subtitle */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-white leading-tight">
            Plan Smarter. Travel Safer.{' '}
            <span className="font-serif italic text-[#D4AF37]">
              Explore Better.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Multi-factor ML models predict tourist footfall and queues in real time. Optimize your itinerary, discover peaceful windows, and explore sacred Varanasi with intelligent guidance.
          </p>
        </div>

        {/* Destination Search Bar Component */}
        <div className="mt-8 max-w-3xl mx-auto" ref={searchContainerRef}>
          <form onSubmit={handleSearchSubmit} className="relative">
            <div className="flex flex-col sm:flex-row items-stretch gap-2 bg-[#1A1F26] p-2 rounded-2xl border border-[#2D3748] shadow-2xl backdrop-blur-xl">
              
              <div className="relative flex-1 flex items-center pl-3">
                <Search className="w-5 h-5 text-[#D4AF37] shrink-0" />
                <input
                  id="destination-search-input"
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setIsOpenSuggestions(true);
                  }}
                  onFocus={() => setIsOpenSuggestions(true)}
                  placeholder="Search destination (e.g. Kashi Vishwanath, Dashashwamedh Ghat)..."
                  className="w-full bg-transparent px-3 py-3 text-sm text-white placeholder-gray-500 focus:outline-none"
                  autoComplete="off"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="text-xs text-gray-500 hover:text-white px-2 py-1"
                  >
                    Clear
                  </button>
                )}
              </div>

              <button
                id="btn-explore-destination"
                type="submit"
                className="flex items-center justify-center gap-2 px-6 py-3.5 bg-[#D4AF37] hover:bg-[#c49f2e] text-black font-bold rounded-xl shadow-lg shadow-[#D4AF37]/20 transition-all active:scale-95 text-xs sm:text-sm uppercase tracking-wider shrink-0"
              >
                <span>Explore Destination</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Autocomplete Dropdown */}
            {isOpenSuggestions && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-[#12151C] border border-[#2D3748] rounded-2xl shadow-2xl overflow-hidden z-50 max-h-80 overflow-y-auto divide-y divide-[#1F2937]">
                {filteredDestinations.length > 0 ? (
                  filteredDestinations.map((dest) => (
                    <div
                      key={dest.id}
                      id={`suggestion-${dest.id}`}
                      onClick={() => handleSelect(dest)}
                      className="flex items-center gap-3.5 p-3.5 hover:bg-[#1A1F26] cursor-pointer transition-colors"
                    >
                      <img
                        src={dest.image}
                        alt={dest.name}
                        className="w-12 h-12 rounded-xl object-cover shrink-0 border border-[#2D3748]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-bold text-white truncate">{dest.name}</h4>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30">
                            {dest.category}
                          </span>
                        </div>
                        <p className="text-xs text-gray-400 truncate mt-0.5">{dest.bestKnownFor}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-4 text-center text-sm text-gray-400">
                    <p>Destination not found in prototype dataset.</p>
                    <p className="text-xs text-gray-500 mt-1">Try Kashi Vishwanath, Sarnath, Dashashwamedh Ghat, Ramnagar Fort, or Assi Ghat.</p>
                  </div>
                )}
              </div>
            )}
          </form>

          {/* Quick Destination Suggestion Chips */}
          <div className="mt-3.5 flex items-center flex-wrap gap-2 text-xs">
            <span className="text-gray-400 flex items-center gap-1 font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" /> Popular spots:
            </span>
            {destinations.slice(0, 5).map((d) => (
              <button
                key={d.id}
                id={`chip-${d.id}`}
                onClick={() => handleSelect(d)}
                className="px-3 py-1 rounded-full bg-[#12151C] hover:bg-[#1A1F26] border border-[#1F2937] text-gray-300 hover:text-white hover:border-[#D4AF37]/40 transition-colors text-[11px]"
              >
                {d.shortName}
              </button>
            ))}
          </div>
        </div>

        {/* Live ML Simulation Parameters Bar */}
        <div className="mt-8 max-w-4xl mx-auto bg-[#12151C] border border-[#1F2937] rounded-2xl p-4 shadow-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            <div className="flex items-center gap-3 text-xs">
              <div className="p-2 bg-[#D4AF37]/15 text-[#D4AF37] rounded-xl border border-[#D4AF37]/30">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <span className="text-white font-bold block">Interactive ML Simulation Controls</span>
                <span className="text-[11px] text-gray-400 font-normal">Adjust time, day, and weather to update predictions</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
              
              {/* Hour Selector */}
              <div className="flex items-center gap-1.5 bg-[#1A1F26] border border-[#2D3748] px-3 py-1.5 rounded-xl text-xs">
                <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="text-gray-400">Hour:</span>
                <select
                  id="select-simulated-hour"
                  value={currentHour}
                  onChange={(e) => updateHour(Number(e.target.value))}
                  className="bg-transparent text-[#D4AF37] font-mono font-bold focus:outline-none cursor-pointer"
                >
                  {Array.from({ length: 24 }).map((_, i) => (
                    <option key={i} value={i} className="bg-[#12151C] text-white">
                      {formatHour(i)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Day Type Selector */}
              <div className="flex items-center gap-1.5 bg-[#1A1F26] border border-[#2D3748] px-3 py-1.5 rounded-xl text-xs">
                <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-gray-400">Day:</span>
                <select
                  id="select-simulated-day"
                  value={currentDay}
                  onChange={(e) => updateDay(e.target.value as DayType)}
                  className="bg-transparent text-white font-medium focus:outline-none cursor-pointer"
                >
                  <option value="Weekday" className="bg-[#12151C] text-white">Weekday</option>
                  <option value="Weekend" className="bg-[#12151C] text-white">Weekend (+28%)</option>
                  <option value="Festival / Public Holiday" className="bg-[#12151C] text-white">Festival / Holiday (+62%)</option>
                </select>
              </div>

              {/* Weather Selector */}
              <div className="flex items-center gap-1.5 bg-[#1A1F26] border border-[#2D3748] px-3 py-1.5 rounded-xl text-xs">
                <Sun className="w-3.5 h-3.5 text-amber-300" />
                <span className="text-gray-400">Weather:</span>
                <select
                  id="select-simulated-weather"
                  value={currentWeather}
                  onChange={(e) => updateWeather(e.target.value as WeatherType)}
                  className="bg-transparent text-white font-medium focus:outline-none cursor-pointer"
                >
                  <option value="Pleasant & Cool" className="bg-[#12151C] text-white">Pleasant & Cool</option>
                  <option value="Clear & Sunny" className="bg-[#12151C] text-white">Clear & Sunny</option>
                  <option value="Hot & Humid" className="bg-[#12151C] text-white">Hot & Humid (-18%)</option>
                  <option value="Rainy / Monsoon" className="bg-[#12151C] text-white">Rainy (-32%)</option>
                </select>
              </div>

            </div>

          </div>
        </div>

        {/* Feature Highlights Grid */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto">
          
          <div className="bg-[#12151C] border border-[#1F2937] rounded-2xl p-4 hover:border-[#D4AF37]/40 transition-colors">
            <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/15 text-[#D4AF37] flex items-center justify-center mb-2.5">
              <TrendingUp className="w-4 h-4" />
            </div>
            <h3 className="text-xs sm:text-sm font-bold text-white">Crowd Forecasting</h3>
            <p className="text-[11px] text-gray-400 mt-1">Multi-factor ML models estimating footfall & hourly queues.</p>
          </div>

          <div className="bg-[#12151C] border border-[#1F2937] rounded-2xl p-4 hover:border-[#D4AF37]/40 transition-colors">
            <div className="w-8 h-8 rounded-lg bg-green-500/15 text-green-400 flex items-center justify-center mb-2.5">
              <Shield className="w-4 h-4" />
            </div>
            <h3 className="text-xs sm:text-sm font-bold text-white">Safety Score (0–100)</h3>
            <p className="text-[11px] text-gray-400 mt-1">Real-time comfort & pedestrian density safety ratings.</p>
          </div>

          <div className="bg-[#12151C] border border-[#1F2937] rounded-2xl p-4 hover:border-[#D4AF37]/40 transition-colors">
            <div className="w-8 h-8 rounded-lg bg-amber-500/15 text-amber-300 flex items-center justify-center mb-2.5">
              <Clock className="w-4 h-4" />
            </div>
            <h3 className="text-xs sm:text-sm font-bold text-white">Best Time Recommendation</h3>
            <p className="text-[11px] text-gray-400 mt-1">Algorithmic windows to save up to 45% crowd wait times.</p>
          </div>

          <div 
            className="bg-[#12151C] border border-[#1F2937] rounded-2xl p-4 hover:border-[#D4AF37]/40 transition-colors cursor-pointer" 
            onClick={onOpenAssistant}
          >
            <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/15 text-[#D4AF37] flex items-center justify-center mb-2.5">
              <Sparkles className="w-4 h-4" />
            </div>
            <h3 className="text-xs sm:text-sm font-bold text-white flex items-center gap-1">
              AI Travel Assistant <ArrowRight className="w-3 h-3 text-[#D4AF37]" />
            </h3>
            <p className="text-[11px] text-gray-400 mt-1">Ask questions, plan custom routes, and get local guidance.</p>
          </div>

        </div>

      </div>
    </section>
  );
};

