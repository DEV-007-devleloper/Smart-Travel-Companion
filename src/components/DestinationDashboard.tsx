import React, { useState } from 'react';
import {
  MapPin, Clock, Shield, Users, TrendingUp, TrendingDown, Minus,
  Sparkles, Star, Navigation, AlertTriangle, Info, CheckCircle2,
  Calendar, Sun, ArrowLeft, ExternalLink, Bot, HelpCircle, Footprints,
  Car, ShieldCheck, ChevronRight
} from 'lucide-react';
import { Destination, DayType, WeatherType, HourlyCrowdPrediction } from '../types';
import { predictCrowd, formatHourLabel } from '../lib/mlPrediction';

interface DestinationDashboardProps {
  destination: Destination;
  allDestinations: Destination[];
  onSelectDestination: (dest: Destination) => void;
  onBack: () => void;
  onAskAi: (question: string) => void;
  onPlanTripWithPlace: (dest: Destination) => void;
  evaluatedHour: number;
  setEvaluatedHour: (hour: number) => void;
  dayType: DayType;
  setDayType: (day: DayType) => void;
  weather: WeatherType;
  setWeather: (w: WeatherType) => void;
}

export const DestinationDashboard: React.FC<DestinationDashboardProps> = ({
  destination,
  allDestinations,
  onSelectDestination,
  onBack,
  onAskAi,
  onPlanTripWithPlace,
  evaluatedHour,
  setEvaluatedHour,
  dayType,
  setDayType,
  weather,
  setWeather
}) => {
  const [chartViewMode, setChartViewMode] = useState<'crowd' | 'safety'>('crowd');
  const [hoveredHour, setHoveredHour] = useState<HourlyCrowdPrediction | null>(null);
  const [selectedGalleryImg, setSelectedGalleryImg] = useState<string>(destination.image);

  // Compute ML prediction
  const prediction = predictCrowd({
    destination,
    targetHour: evaluatedHour,
    dayType,
    weather
  });

  // Calculate circular gauge stroke offset for safety score
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const safetyOffset = circumference - (prediction.safetyScore / 100) * circumference;

  // Density colors
  const getDensityColor = (density: string) => {
    switch (density) {
      case 'Low':
        return { text: 'text-green-400', bg: 'bg-green-500/15', border: 'border-green-500/30', bar: 'bg-green-400' };
      case 'Moderate':
        return { text: 'text-[#D4AF37]', bg: 'bg-[#D4AF37]/15', border: 'border-[#D4AF37]/30', bar: 'bg-[#D4AF37]' };
      case 'High':
        return { text: 'text-orange-400', bg: 'bg-orange-500/15', border: 'border-orange-500/30', bar: 'bg-orange-400' };
      default:
        return { text: 'text-rose-400', bg: 'bg-rose-500/15', border: 'border-rose-500/30', bar: 'bg-rose-500' };
    }
  };

  const getSafetyColor = (score: number) => {
    if (score >= 80) return { stroke: '#10b981', text: 'text-green-400', badge: 'bg-green-500/15 text-green-300 border-green-500/30' };
    if (score >= 60) return { stroke: '#D4AF37', text: 'text-[#D4AF37]', badge: 'bg-[#D4AF37]/15 text-[#D4AF37] border-[#D4AF37]/30' };
    if (score >= 40) return { stroke: '#f59e0b', text: 'text-amber-400', badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30' };
    if (score >= 20) return { stroke: '#f97316', text: 'text-orange-400', badge: 'bg-orange-500/15 text-orange-300 border-orange-500/30' };
    return { stroke: '#ef4444', text: 'text-rose-400', badge: 'bg-rose-500/15 text-rose-300 border-rose-500/30' };
  };

  const densityStyles = getDensityColor(prediction.crowdDensityLevel);
  const safetyStyles = getSafetyColor(prediction.safetyScore);

  // SVG Chart Dimensions & Data
  const chartHeight = 160;
  const chartWidth = 720;
  const maxVal = Math.max(...prediction.fullDayPredictions.map((p) => p.predictedCrowd), destination.maxCapacity * 0.9);
  const points = prediction.fullDayPredictions.map((p, i) => {
    const x = (i / 23) * chartWidth;
    const val = chartViewMode === 'crowd' ? p.predictedCrowd : p.safetyScore;
    const y = chartViewMode === 'crowd'
      ? chartHeight - (p.predictedCrowd / maxVal) * (chartHeight - 30) - 15
      : chartHeight - (p.safetyScore / 100) * (chartHeight - 30) - 15;
    return { x, y, data: p };
  });

  const svgPathD = points.reduce((acc, curr, i, arr) => {
    if (i === 0) return `M ${curr.x} ${curr.y}`;
    const prev = arr[i - 1];
    const cpX1 = prev.x + (curr.x - prev.x) / 2;
    const cpY1 = prev.y;
    const cpX2 = prev.x + (curr.x - prev.x) / 2;
    const cpY2 = curr.y;
    return `${acc} C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${curr.x} ${curr.y}`;
  }, '');

  const areaD = `${svgPathD} L ${chartWidth} ${chartHeight} L 0 ${chartHeight} Z`;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Top Breadcrumb & Quick Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#12151C] p-4 rounded-2xl border border-[#1F2937] backdrop-blur-md shadow-xl">
        <div className="flex items-center gap-3">
          <button
            id="btn-back-to-explore"
            onClick={onBack}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#1A1F26] hover:bg-[#212731] text-gray-300 hover:text-white text-xs font-semibold border border-[#2D3748] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
            <span>Back to All Places</span>
          </button>

          <span className="text-gray-700 hidden sm:inline">•</span>

          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span>Destinations</span>
            <span>/</span>
            <span className="text-[#D4AF37] font-semibold">{destination.name}</span>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-2.5">
          <button
            id="btn-ask-ai-this-place"
            onClick={() => onAskAi(`What are the key tips and best times to visit ${destination.name}?`)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1A1F26] text-[#D4AF37] hover:bg-[#212731] border border-[#D4AF37]/30 text-xs font-bold transition-all shadow-md active:scale-95"
          >
            <Bot className="w-3.5 h-3.5" />
            <span>Ask AI About This Place</span>
          </button>

          <button
            id="btn-add-to-trip-planner"
            onClick={() => onPlanTripWithPlace(destination)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#D4AF37] hover:bg-[#c49f2e] text-black text-xs font-bold transition-all shadow-md shadow-[#D4AF37]/20 active:scale-95"
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Add to Itinerary</span>
          </button>
        </div>
      </div>

      {/* Hero Destination Header Card */}
      <div className="relative rounded-3xl overflow-hidden bg-[#12151C] border border-[#1F2937] shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          
          {/* Main Visual Image & Gallery */}
          <div className="lg:col-span-6 relative min-h-[320px] lg:min-h-[440px] bg-[#0A0C10] flex flex-col justify-between p-6">
            <img
              src={selectedGalleryImg}
              alt={destination.name}
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C10] via-[#0A0C10]/40 to-transparent"></div>

            {/* Top Image Badges */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="px-3 py-1 rounded-md text-[10px] font-bold bg-[#D4AF37] text-black uppercase tracking-wider shadow-md">
                {destination.category}
              </span>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#12151C]/90 backdrop-blur-md text-xs font-bold text-[#D4AF37] border border-[#2D3748]">
                <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                <span>{destination.rating}</span>
                <span className="text-gray-400 font-normal">({destination.reviewCount.toLocaleString()} reviews)</span>
              </div>
            </div>

            {/* Bottom Gallery Thumbnails */}
            <div className="relative z-10 space-y-2">
              <div className="flex items-center gap-2">
                {[destination.image, ...destination.galleryImages].slice(0, 4).map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedGalleryImg(img)}
                    className={`w-14 h-14 rounded-xl overflow-hidden border-2 transition-all ${
                      selectedGalleryImg === img ? 'border-[#D4AF37] scale-105 shadow-md shadow-[#D4AF37]/30' : 'border-[#2D3748] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Destination Details & Overview */}
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              <div>
                <h1 className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-tight">
                  {destination.name}
                </h1>
                <p className="text-xs font-serif italic text-[#D4AF37] mt-1">{destination.tagline}</p>
                <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-2">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  <span>{destination.location}</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                {destination.description}
              </p>

              {/* Quick Info Grid */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="bg-[#1A1F26] p-3.5 rounded-xl border border-[#2D3748]">
                  <span className="text-[10px] uppercase tracking-wider text-gray-400 flex items-center gap-1 font-semibold">
                    <Clock className="w-3.5 h-3.5 text-[#D4AF37]" /> Opening Hours
                  </span>
                  <p className="text-xs font-bold text-white mt-1">{destination.openingHours}</p>
                </div>

                <div className="bg-[#1A1F26] p-3.5 rounded-xl border border-[#2D3748]">
                  <span className="text-[10px] uppercase tracking-wider text-gray-400 flex items-center gap-1 font-semibold">
                    <Info className="w-3.5 h-3.5 text-cyan-400" /> Entry Fee
                  </span>
                  <p className="text-xs font-bold text-white mt-1">{destination.entryFee}</p>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {destination.tags.map((tag, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-full bg-[#1A1F26] text-gray-300 text-[10px] border border-[#2D3748] font-medium">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* ML Prediction Engine Badge & Metrics */}
            <div className="bg-[#1A1F26] border border-[#D4AF37]/30 rounded-2xl p-4 space-y-2 text-xs text-gray-300">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <div className={`w-2.5 h-2.5 rounded-full ${prediction.modelMetadata.modelStatus === 'trained_random_forest' ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
                  <span className="font-bold text-white text-xs uppercase tracking-wider">
                    Prediction Engine: {prediction.modelMetadata.modelStatus === 'trained_random_forest' ? 'Random Forest Regression' : 'Heuristic Fallback'}
                  </span>
                </div>
                <span className="text-[10px] font-mono text-[#D4AF37] px-2 py-0.5 rounded-md bg-[#12151C] border border-[#2D3748]">
                  scikit-learn ensemble
                </span>
              </div>

              {prediction.modelMetadata.r2Score !== undefined && (
                <div className="grid grid-cols-3 gap-2 pt-1 border-t border-[#2D3748] text-center font-mono">
                  <div className="bg-[#12151C] p-1.5 rounded-lg border border-[#1F2937]">
                    <span className="text-[9px] text-gray-400 uppercase block">R² Score</span>
                    <span className="text-emerald-400 font-bold text-xs">{prediction.modelMetadata.r2Score.toFixed(4)}</span>
                  </div>
                  <div className="bg-[#12151C] p-1.5 rounded-lg border border-[#1F2937]">
                    <span className="text-[9px] text-gray-400 uppercase block">RMSE</span>
                    <span className="text-cyan-300 font-bold text-xs">±{prediction.modelMetadata.rmse?.toFixed(1)}</span>
                  </div>
                  <div className="bg-[#12151C] p-1.5 rounded-lg border border-[#1F2937]">
                    <span className="text-[9px] text-gray-400 uppercase block">MAE</span>
                    <span className="text-amber-300 font-bold text-xs">±{prediction.modelMetadata.mae?.toFixed(1)}</span>
                  </div>
                </div>
              )}

              <p className="text-[10px] text-gray-400 leading-tight">
                Trained on 12,000 synthetic prototype footfall observations across 6 encoded features.
              </p>
            </div>

          </div>

        </div>
      </div>

      {/* Real-time ML Evaluation Settings Bar */}
      <div className="bg-[#12151C] border border-[#1F2937] p-4 rounded-2xl shadow-xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-bold text-white">
            <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
            <span>Currently Evaluating Prediction For:</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Hour select */}
            <div className="flex items-center gap-1.5 bg-[#1A1F26] border border-[#2D3748] px-3 py-1.5 rounded-xl text-xs">
              <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="text-gray-400">Hour:</span>
              <select
                id="dash-select-hour"
                value={evaluatedHour}
                onChange={(e) => setEvaluatedHour(Number(e.target.value))}
                className="bg-transparent text-[#D4AF37] font-mono font-bold focus:outline-none cursor-pointer"
              >
                {Array.from({ length: 24 }).map((_, i) => (
                  <option key={i} value={i} className="bg-[#12151C] text-white">{formatHourLabel(i)}</option>
                ))}
              </select>
            </div>

            {/* Day type */}
            <div className="flex items-center gap-1.5 bg-[#1A1F26] border border-[#2D3748] px-3 py-1.5 rounded-xl text-xs">
              <Calendar className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-gray-400">Day:</span>
              <select
                id="dash-select-day"
                value={dayType}
                onChange={(e) => setDayType(e.target.value as DayType)}
                className="bg-transparent text-white font-medium focus:outline-none cursor-pointer"
              >
                <option value="Weekday" className="bg-[#12151C] text-white">Weekday</option>
                <option value="Weekend" className="bg-[#12151C] text-white">Weekend</option>
                <option value="Festival / Public Holiday" className="bg-[#12151C] text-white">Festival / Holiday</option>
              </select>
            </div>

            {/* Weather */}
            <div className="flex items-center gap-1.5 bg-[#1A1F26] border border-[#2D3748] px-3 py-1.5 rounded-xl text-xs">
              <Sun className="w-3.5 h-3.5 text-amber-300" />
              <span className="text-gray-400">Weather:</span>
              <select
                id="dash-select-weather"
                value={weather}
                onChange={(e) => setWeather(e.target.value as WeatherType)}
                className="bg-transparent text-white font-medium focus:outline-none cursor-pointer"
              >
                <option value="Pleasant & Cool" className="bg-[#12151C] text-white">Pleasant & Cool</option>
                <option value="Clear & Sunny" className="bg-[#12151C] text-white">Clear & Sunny</option>
                <option value="Hot & Humid" className="bg-[#12151C] text-white">Hot & Humid</option>
                <option value="Rainy / Monsoon" className="bg-[#12151C] text-white">Rainy</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* CORE 3-COLUMNS: (1) CROWD PREDICTION, (2) SAFETY SCORE, (3) BEST TIME */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* CARD 1: CROWD PREDICTION MODULE */}
        <div id="card-crowd-prediction" className="bg-[#12151C] rounded-2xl border border-[#1F2937] p-6 flex flex-col justify-between shadow-xl">
          <div className="space-y-4">
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-[#D4AF37]/15 text-[#D4AF37]">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-gray-300 uppercase tracking-wider">Crowd Density</h3>
                  <span className="text-[10px] text-gray-500 font-mono">At {formatHourLabel(evaluatedHour)}</span>
                </div>
              </div>
              <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold border uppercase ${densityStyles.bg} ${densityStyles.text} ${densityStyles.border}`}>
                {prediction.crowdDensityLevel}
              </span>
            </div>

            {/* Big Crowd Number */}
            <div className="pt-1">
              <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">Estimated Footfall</span>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-3xl sm:text-4xl font-extrabold text-white font-mono text-[#D4AF37]">
                  {prediction.currentCrowd.toLocaleString()}
                </span>
                <span className="text-xs text-gray-400">visitors</span>
              </div>
            </div>

            {/* Capacity Progress Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-gray-400">
                <span>Capacity Occupancy</span>
                <span className="font-mono text-gray-200 font-semibold">{prediction.capacityPercentage}% of {destination.maxCapacity.toLocaleString()}</span>
              </div>
              <div className="w-full h-2 bg-[#1A1F26] rounded-full overflow-hidden p-0.5 border border-[#2D3748]">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${densityStyles.bar}`}
                  style={{ width: `${prediction.capacityPercentage}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-[9px] text-gray-500 font-mono">
                <span>0</span>
                <span>Low &lt;35%</span>
                <span>Mod 60%</span>
                <span>High &gt;80%</span>
              </div>
            </div>

            {/* Average Crowd Comparison */}
            <div className="bg-[#1A1F26] p-3 rounded-xl border border-[#2D3748] flex items-center justify-between text-xs">
              <div>
                <span className="text-gray-400 block text-[10px] uppercase tracking-wider">Baseline Avg</span>
                <span className="font-mono font-bold text-white">{prediction.averageCrowd.toLocaleString()}</span>
              </div>
              <div className={`flex items-center gap-1 font-bold px-2.5 py-1 rounded-md text-[11px] ${
                prediction.percentageDiffFromAverage > 0
                  ? 'bg-rose-500/15 text-rose-300 border border-rose-500/20'
                  : 'bg-green-500/15 text-green-300 border border-green-500/20'
              }`}>
                {prediction.percentageDiffFromAverage > 0 ? (
                  <>
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>+{prediction.percentageDiffFromAverage}% vs avg</span>
                  </>
                ) : (
                  <>
                    <TrendingDown className="w-3.5 h-3.5" />
                    <span>{prediction.percentageDiffFromAverage}% vs avg</span>
                  </>
                )}
              </div>
            </div>

            {/* Trend Indicator */}
            <div className="flex items-center justify-between text-xs text-gray-300 pt-1 border-t border-[#1F2937]">
              <span className="text-gray-400">Next 1-2 Hour Trend:</span>
              <span className="flex items-center gap-1.5 font-bold text-[#D4AF37]">
                {prediction.trend === 'Increasing' && <TrendingUp className="w-4 h-4 text-rose-400" />}
                {prediction.trend === 'Decreasing' && <TrendingDown className="w-4 h-4 text-green-400" />}
                {prediction.trend === 'Stable' && <Minus className="w-4 h-4 text-gray-400" />}
                <span>{prediction.trend}</span>
              </span>
            </div>

          </div>
        </div>

        {/* CARD 2: SAFETY SCORE MODULE */}
        <div id="card-safety-score" className="bg-[#12151C] rounded-2xl border border-[#1F2937] p-6 flex flex-col justify-between shadow-xl">
          <div className="space-y-4">
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-green-500/15 text-green-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-gray-300 uppercase tracking-wider">Safety Index</h3>
                  <span className="text-[10px] text-gray-500">Pedestrian density metric</span>
                </div>
              </div>
              <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold border uppercase ${safetyStyles.badge}`}>
                {prediction.safetyRating}
              </span>
            </div>

            {/* Circular Gauge Score Presentation */}
            <div className="flex items-center justify-center py-2">
              <div className="relative flex items-center justify-center">
                <svg className="w-32 h-32 transform -rotate-90">
                  {/* Background track */}
                  <circle
                    cx="64"
                    cy="64"
                    r={radius}
                    stroke="#1A1F26"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  {/* Progress stroke */}
                  <circle
                    cx="64"
                    cy="64"
                    r={radius}
                    stroke={safetyStyles.stroke}
                    strokeWidth="8"
                    strokeDasharray={circumference}
                    strokeDashoffset={safetyOffset}
                    strokeLinecap="round"
                    fill="transparent"
                    className="transition-all duration-700 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-3xl font-extrabold font-mono text-white">
                    {prediction.safetyScore}
                  </span>
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">/ 100</span>
                </div>
              </div>
            </div>

            {/* Safety Explanation */}
            <div className="bg-[#1A1F26] p-3 rounded-xl border border-[#2D3748] text-xs text-gray-300 leading-relaxed">
              <p>{prediction.safetyExplanation}</p>
            </div>

            {/* Non-official Disclaimer */}
            <p className="text-[9px] text-gray-500 italic text-center">
              *App-generated crowd-based safety indicator.
            </p>

          </div>
        </div>

        {/* CARD 3: BEST TIME TO VISIT MODULE */}
        <div id="card-best-time" className="bg-[#12151C] rounded-2xl border border-[#1F2937] p-6 flex flex-col justify-between shadow-xl">
          <div className="space-y-4">
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-[#D4AF37]/15 text-[#D4AF37]">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-gray-300 uppercase tracking-wider">Visit Recommendation</h3>
                  <span className="text-[10px] text-gray-500">Algorithmic window</span>
                </div>
              </div>
              <span className="text-[10px] px-2.5 py-1 rounded-full font-bold bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30 uppercase">
                Optimal
              </span>
            </div>

            {/* Recommended Slot Big Box */}
            <div className="bg-[#1A1F26] p-4 rounded-2xl border border-[#D4AF37]/30 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-wider">Best Time Slot</span>
                <span className="text-[10px] font-bold text-green-400 bg-green-500/20 px-2 py-0.5 rounded">
                  -{prediction.bestTimeSlot.savingsVsPeakPercent}% crowd
                </span>
              </div>
              
              <div className="text-xl sm:text-2xl font-serif font-bold text-white">
                {prediction.bestTimeSlot.slot}
              </div>

              <p className="text-xs text-gray-400 leading-relaxed">
                {prediction.bestTimeSlot.reason}
              </p>

              <div className="flex items-center justify-between text-[11px] pt-2 border-t border-[#2D3748] text-gray-300 font-mono">
                <span>Est. Footfall: <strong>{prediction.bestTimeSlot.expectedCrowd}</strong></span>
                <span>Safety: <strong className="text-green-400">{prediction.bestTimeSlot.expectedSafetyScore}/100</strong></span>
              </div>
            </div>

            {/* Alternative Slots */}
            {prediction.alternativeTimeSlots.length > 0 && (
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Alternative Windows:</span>
                <div className="space-y-1.5">
                  {prediction.alternativeTimeSlots.map((alt, idx) => (
                    <div key={idx} className="flex items-center justify-between bg-[#1A1F26] px-3 py-2 rounded-xl border border-[#2D3748] text-xs">
                      <span className="font-semibold text-gray-200">{alt.slot}</span>
                      <span className="text-[10px] text-green-400 font-mono font-bold">-{alt.savingsVsPeakPercent}%</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>

      </div>

      {/* UPCOMING 1–3 HOURS TABLE & HOURLY PREDICTION CHART */}
      <div className="bg-[#12151C] rounded-3xl border border-[#1F2937] p-6 sm:p-8 shadow-2xl space-y-6">
        
        {/* Section Title & Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg sm:text-xl font-serif font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#D4AF37]" />
              <span>Predicted Crowd Density (Next 4 Hours & 24h Trend)</span>
            </h2>
            <p className="text-xs text-gray-400 mt-1">
              Hourly footfall timeline and crowd safety trajectory calibrated for {destination.name}.
            </p>
          </div>

          <div className="flex items-center gap-1.5 bg-[#1A1F26] p-1 rounded-full border border-[#2D3748] text-xs">
            <button
              onClick={() => setChartViewMode('crowd')}
              className={`px-3.5 py-1.5 rounded-full font-bold transition-all text-xs ${
                chartViewMode === 'crowd' ? 'bg-[#D4AF37] text-black shadow-sm' : 'text-gray-400 hover:text-white'
              }`}
            >
              Crowd Count
            </button>
            <button
              onClick={() => setChartViewMode('safety')}
              className={`px-3.5 py-1.5 rounded-full font-bold transition-all text-xs ${
                chartViewMode === 'safety' ? 'bg-[#D4AF37] text-black shadow-sm' : 'text-gray-400 hover:text-white'
              }`}
            >
              Safety Score
            </button>
          </div>
        </div>

        {/* Upcoming 3-Hours Table Preview */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#1F2937] text-gray-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Time Slot</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Predicted Crowd</th>
                <th className="py-3 px-4">Density Level</th>
                <th className="py-3 px-4">Safety Index</th>
                <th className="py-3 px-4 text-right">Quick Select</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1F2937] font-medium text-gray-200">
              {/* Current Hour */}
              <tr className="bg-[#1A1F26]/60 hover:bg-[#1A1F26] transition-colors">
                <td className="py-3.5 px-4 flex items-center gap-2 font-bold text-white">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
                  <span>{formatHourLabel(evaluatedHour)} (Current)</span>
                </td>
                <td className="py-3.5 px-4">
                  <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30">
                    Evaluating Now
                  </span>
                </td>
                <td className="py-3.5 px-4 font-mono font-bold text-white">
                  {prediction.currentCrowd.toLocaleString()}
                </td>
                <td className="py-3.5 px-4">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold border uppercase ${densityStyles.bg} ${densityStyles.text} ${densityStyles.border}`}>
                    {prediction.crowdDensityLevel}
                  </span>
                </td>
                <td className="py-3.5 px-4 font-mono font-bold">
                  <span className={safetyStyles.text}>{prediction.safetyScore}/100</span>
                </td>
                <td className="py-3.5 px-4 text-right">
                  <span className="text-[10px] text-[#D4AF37] font-bold uppercase tracking-wider">Active</span>
                </td>
              </tr>

              {/* Next 3 Hours */}
              {prediction.upcomingHours.map((slot, idx) => {
                const sDensity = getDensityColor(slot.densityLevel);
                const sSafety = getSafetyColor(slot.safetyScore);
                return (
                  <tr key={idx} className="hover:bg-[#1A1F26]/40 transition-colors">
                    <td className="py-3 px-4 font-semibold text-gray-300">
                      +{idx + 1}h ({slot.label})
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-gray-400 text-[11px]">
                        {slot.isOpen ? (slot.isPeak ? '🔥 Peak Window' : 'Normal Visiting') : 'Closed'}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-white">
                      {slot.predictedCrowd.toLocaleString()}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold border uppercase ${sDensity.bg} ${sDensity.text} ${sDensity.border}`}>
                        {slot.densityLevel}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono font-bold">
                      <span className={sSafety.text}>{slot.safetyScore}/100</span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setEvaluatedHour(slot.hour)}
                        className="text-[11px] text-[#D4AF37] hover:underline font-semibold"
                      >
                        Set to {slot.label}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Interactive 24-Hour SVG Curve Chart */}
        <div className="space-y-2 pt-2">
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span>24-Hour Continuous Projection:</span>
            {hoveredHour && (
              <span className="text-[#D4AF37] font-mono font-bold">
                {hoveredHour.label}: {chartViewMode === 'crowd' ? `${hoveredHour.predictedCrowd} visitors` : `Safety ${hoveredHour.safetyScore}/100`} ({hoveredHour.densityLevel})
              </span>
            )}
          </div>

          <div className="relative w-full overflow-hidden bg-[#0A0C10] rounded-2xl p-4 border border-[#1F2937]">
            <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-44 sm:h-52 overflow-visible">
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="0" y1={chartHeight - 15} x2={chartWidth} y2={chartHeight - 15} stroke="#1F2937" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="0" y1={chartHeight / 2} x2={chartWidth} y2={chartHeight / 2} stroke="#1F2937" strokeWidth="1" />

              {/* Area fill */}
              <path d={areaD} fill="url(#chartGradient)" />

              {/* Line path */}
              <path
                d={svgPathD}
                fill="none"
                stroke="#D4AF37"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Hour points & Hover interactions */}
              {points.map((p, i) => {
                const isSelected = p.data.hour === evaluatedHour;
                return (
                  <g key={i}>
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={isSelected ? 6 : 3.5}
                      fill={isSelected ? '#ffffff' : '#D4AF37'}
                      stroke={isSelected ? '#D4AF37' : '#0A0C10'}
                      strokeWidth={isSelected ? 3 : 1.5}
                      className="cursor-pointer transition-all duration-150"
                      onMouseEnter={() => setHoveredHour(p.data)}
                      onMouseLeave={() => setHoveredHour(null)}
                      onClick={() => setEvaluatedHour(p.data.hour)}
                    />
                    {/* Hour Labels at 4-hour intervals */}
                    {i % 4 === 0 && (
                      <text
                        x={p.x}
                        y={chartHeight - 2}
                        textAnchor="middle"
                        fill="#6B7280"
                        fontSize="10"
                        fontFamily="monospace"
                      >
                        {p.data.label.replace(':00 ', '')}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="flex items-center justify-between text-[10px] text-gray-500 pt-1">
            <span>💡 Click any data point to jump to that hour in the simulator.</span>
            <span className="font-mono text-[#D4AF37]">White dot = Current evaluated hour ({formatHourLabel(evaluatedHour)})</span>
          </div>
        </div>

      </div>

      {/* TRAVELER TIPS & CROWD GUIDELINES */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Tips */}
        <div className="bg-[#12151C] rounded-2xl border border-[#1F2937] p-6 space-y-4 shadow-xl">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
            <span>Insider Traveler Recommendations</span>
          </h3>
          <ul className="space-y-3">
            {destination.travelerTips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-3 text-xs text-gray-300 leading-relaxed">
                <span className="w-5 h-5 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5 border border-[#D4AF37]/30">
                  {idx + 1}
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Safety Guidelines */}
        <div className="bg-[#12151C] rounded-2xl border border-[#1F2937] p-6 space-y-4 shadow-xl">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Shield className="w-4 h-4 text-green-400" />
            <span>Safety Guidelines & Crowd Preparedness</span>
          </h3>
          <ul className="space-y-3">
            {destination.safetyGuidelines.map((guide, idx) => (
              <li key={idx} className="flex items-start gap-3 text-xs text-gray-300 leading-relaxed">
                <span className="w-5 h-5 rounded-full bg-green-500/15 text-green-400 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5 border border-green-500/30">
                  {idx + 1}
                </span>
                <span>{guide}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* NEARBY ATTRACTIONS */}
      <div id="section-nearby-attractions" className="bg-[#12151C] rounded-3xl border border-[#1F2937] p-6 sm:p-8 space-y-6 shadow-2xl">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-serif font-bold text-white flex items-center gap-2">
              <Navigation className="w-5 h-5 text-[#D4AF37]" />
              <span>Nearby Gems & Logical Next Stops</span>
            </h2>
            <p className="text-xs text-gray-400 mt-1">
              Top recommended places near {destination.name} with estimated transit times.
            </p>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#1A1F26] text-[#D4AF37] border border-[#2D3748]">
            {destination.nearbyAttractions.length} Nearby Spots
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {destination.nearbyAttractions.map((attraction) => {
            const targetDest = allDestinations.find((d) => d.id === attraction.id);
            return (
              <div
                key={attraction.id}
                id={`nearby-attraction-${attraction.id}`}
                className="bg-[#1A1F26] rounded-2xl border border-[#2D3748] p-4 hover:border-[#D4AF37]/50 transition-all flex flex-col justify-between space-y-3 group"
              >
                <div className="space-y-3">
                  <div className="relative h-36 rounded-xl overflow-hidden bg-[#0A0C10]">
                    <img
                      src={attraction.image}
                      alt={attraction.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#D4AF37] text-black text-[9px] font-bold uppercase">
                      {attraction.category}
                    </div>
                    <div className="absolute bottom-2 right-2 px-2.5 py-1 rounded-lg bg-[#12151C]/90 backdrop-blur-md text-xs font-bold text-[#D4AF37] border border-[#2D3748] flex items-center gap-1 font-mono">
                      <MapPin className="w-3 h-3 text-[#D4AF37]" />
                      <span>{attraction.distanceKm} km</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                      {attraction.name}
                    </h4>
                    <p className="text-xs text-gray-400 mt-1 line-clamp-2 leading-relaxed">
                      {attraction.description}
                    </p>
                  </div>

                  {/* Travel Time Breakdown */}
                  <div className="grid grid-cols-3 gap-1 bg-[#12151C] p-2 rounded-xl text-center text-[10px] text-gray-300 font-mono border border-[#1F2937]">
                    <div>
                      <span className="text-gray-500 block text-[8px] uppercase tracking-wider">Walking</span>
                      <span>{attraction.travelTimeMin.walking} min</span>
                    </div>
                    <div className="border-x border-[#2D3748]">
                      <span className="text-gray-500 block text-[8px] uppercase tracking-wider">Auto</span>
                      <span>{attraction.travelTimeMin.auto} min</span>
                    </div>
                    <div>
                      <span className="text-gray-500 block text-[8px] uppercase tracking-wider">Taxi</span>
                      <span>{attraction.travelTimeMin.taxi} min</span>
                    </div>
                  </div>

                  <p className="text-[10px] text-[#D4AF37] bg-[#12151C] p-2.5 rounded-xl border border-[#2D3748] italic">
                    💡 {attraction.recommendedComboTip}
                  </p>
                </div>

                <button
                  id={`btn-explore-nearby-${attraction.id}`}
                  onClick={() => {
                    if (targetDest) {
                      onSelectDestination(targetDest);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#12151C] hover:bg-[#D4AF37] text-gray-200 hover:text-black text-xs font-bold transition-all border border-[#2D3748] hover:border-[#D4AF37] active:scale-98"
                >
                  <span>View Details & Forecast</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
};

