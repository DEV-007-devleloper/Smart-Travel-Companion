/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DestinationCard } from './components/DestinationCard';
import { SmartRecommendationsSection } from './components/SmartRecommendationsSection';
import { DestinationDashboard } from './components/DestinationDashboard';
import { CrowdPredictionStudio } from './components/CrowdPredictionStudio';
import { TripPlannerView } from './components/TripPlannerView';
import { SafetyCenterView } from './components/SafetyCenterView';
import { AiAssistantView } from './components/AiAssistantView';
import { ProjectDocsModal } from './components/ProjectDocsModal';
import { Footer } from './components/Footer';
import { sampleDestinations } from './data/destinations';
import { Destination, DayType, WeatherType } from './types';
import { useNetworkStatus } from './lib/useNetworkStatus';
import {
  Users, ShieldCheck, Clock, Sparkles, Filter,
  MapPin, Compass, ArrowRight, Bot, Star, Shield, WifiOff, HardDrive
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [destinations, setDestinations] = useState<Destination[]>(sampleDestinations);
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  
  // Real-time network detection for Phase 6 Offline & Phase 7 Safety
  const { isOnline } = useNetworkStatus();
  
  // ML Simulation Global Parameters
  const [evaluatedHour, setEvaluatedHour] = useState<number>(() => {
    const h = new Date().getHours();
    return h >= 0 && h <= 23 ? h : 16; // default afternoon/evening
  });
  const [dayType, setDayType] = useState<DayType>('Weekday');
  const [weather, setWeather] = useState<WeatherType>('Clear & Sunny');

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'popularity' | 'rating' | 'name'>('popularity');

  // Project Docs Modal
  const [isDocsOpen, setIsDocsOpen] = useState<boolean>(false);

  // Quick AI Prompt Trigger
  const [aiAssistantPrompt, setAiAssistantPrompt] = useState<string | null>(null);

  // Scroll to top on tab or destination change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab, selectedDestination]);

  const handleSelectDestination = (dest: Destination) => {
    setSelectedDestination(dest);
    setActiveTab('destination-detail');
  };

  const handleAskAiFromPlace = (question: string) => {
    setAiAssistantPrompt(question);
    setActiveTab('assistant');
  };

  const handlePlanTripWithPlace = (dest: Destination) => {
    setSelectedDestination(dest);
    setActiveTab('planner');
  };

  // Categories list
  const categories = ['All', 'Ghats & Riverside', 'Spiritual & Temples', 'Historical & Heritage', 'Cultural & Arts'];

  // Filtered & Sorted Destinations
  const filteredDestinations = destinations
    .filter((d) => {
      const matchSearch =
        d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchCategory = selectedCategory === 'All' || d.category === selectedCategory;
      return matchSearch && matchCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return b.reviewCount - a.reviewCount;
    });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        onNavigate={(tab) => {
          setActiveTab(tab);
          if (tab !== 'destination-detail') {
            setSelectedDestination(null);
          }
        }}
        onOpenDocs={() => setIsDocsOpen(true)}
        currentSimulatedTime={evaluatedHour}
        isOnline={isOnline}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Offline Status Banner */}
        {!isOnline && (
          <div id="offline-mode-banner" className="bg-amber-500/15 border border-amber-500/40 p-4 rounded-3xl text-amber-200 text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xl animate-in fade-in duration-300">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-2xl bg-amber-500/20 text-amber-400 shrink-0">
                <WifiOff className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-white">You're offline — Smart Travel Companion is using locally stored data.</p>
                <p className="text-xs text-amber-300/80 mt-0.5">All Random Forest crowd predictions, destination guides, recommendations, and emergency helplines remain 100% active.</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 text-xs font-mono font-bold self-start sm:self-center shrink-0">
              <HardDrive className="w-3.5 h-3.5" />
              <span>Local ML Engine Active</span>
            </div>
          </div>
        )}
        
        {/* VIEW 1: HOME OVERVIEW */}
        {activeTab === 'home' && (
          <div className="space-y-12 animate-in fade-in duration-300">
            
            {/* Hero Search & ML Quick Bar */}
            <HeroSection
              destinations={destinations}
              onSelectDestination={handleSelectDestination}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              evaluatedHour={evaluatedHour}
              setEvaluatedHour={setEvaluatedHour}
              dayType={dayType}
              setDayType={setDayType}
              weather={weather}
              setWeather={setWeather}
              onExploreAll={() => setActiveTab('explore')}
            />

            {/* Core Value Pillars / Features Strip (Highlighting All 6 Major Capabilities) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-[#D4AF37] uppercase tracking-widest block">Intelligent Travel Capabilities</span>
                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-tight">Core System Modules</h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* 1. Smart Recommendations */}
                <div 
                  onClick={() => setActiveTab('recommendations')}
                  className="bg-[#12151C] p-5 rounded-2xl border border-[#1F2937] hover:border-[#D4AF37]/50 hover:bg-[#1A1F26] transition-all cursor-pointer flex items-start gap-3.5 group shadow-lg"
                >
                  <div className="p-2.5 rounded-xl bg-[#D4AF37]/15 text-[#D4AF37] shrink-0 border border-[#D4AF37]/30 group-hover:scale-105 transition-transform">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-white text-sm group-hover:text-[#D4AF37] transition-colors">Smart Recommendations</h3>
                      <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-[#D4AF37] transition-colors" />
                    </div>
                    <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                      Personalized rankings by crowd level, safety threshold, and daylight optimal slots.
                    </p>
                  </div>
                </div>

                {/* 2. Crowd Prediction */}
                <div 
                  onClick={() => setActiveTab('crowd')}
                  className="bg-[#12151C] p-5 rounded-2xl border border-[#1F2937] hover:border-[#D4AF37]/50 hover:bg-[#1A1F26] transition-all cursor-pointer flex items-start gap-3.5 group shadow-lg"
                >
                  <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-400 shrink-0 border border-emerald-500/30 group-hover:scale-105 transition-transform">
                    <Users className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-white text-sm group-hover:text-emerald-400 transition-colors">Crowd Prediction</h3>
                      <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-emerald-400 transition-colors" />
                    </div>
                    <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                      40-tree Random Forest ML model forecasting hourly footfall & queue wait times.
                    </p>
                  </div>
                </div>

                {/* 3. Best Time to Visit */}
                <div 
                  onClick={() => setActiveTab('explore')}
                  className="bg-[#12151C] p-5 rounded-2xl border border-[#1F2937] hover:border-[#D4AF37]/50 hover:bg-[#1A1F26] transition-all cursor-pointer flex items-start gap-3.5 group shadow-lg"
                >
                  <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-300 shrink-0 border border-amber-500/30 group-hover:scale-105 transition-transform">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-white text-sm group-hover:text-amber-300 transition-colors">Best Time to Visit</h3>
                      <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-amber-300 transition-colors" />
                    </div>
                    <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                      Algorithmic visit windows to save up to 45% queue time during low-congestion hours.
                    </p>
                  </div>
                </div>

                {/* 4. Smart Trip Planner */}
                <div 
                  onClick={() => setActiveTab('planner')}
                  className="bg-[#12151C] p-5 rounded-2xl border border-[#1F2937] hover:border-[#D4AF37]/50 hover:bg-[#1A1F26] transition-all cursor-pointer flex items-start gap-3.5 group shadow-lg"
                >
                  <div className="p-2.5 rounded-xl bg-cyan-500/15 text-cyan-300 shrink-0 border border-cyan-500/30 group-hover:scale-105 transition-transform">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-white text-sm group-hover:text-cyan-300 transition-colors">Smart Trip Planner</h3>
                      <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-cyan-300 transition-colors" />
                    </div>
                    <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                      AI multi-stop route sequencing with minimum transit backtrack & crowd optimization.
                    </p>
                  </div>
                </div>

                {/* 5. Safety Center */}
                <div 
                  onClick={() => setActiveTab('safety')}
                  className="bg-[#12151C] p-5 rounded-2xl border border-[#1F2937] hover:border-[#D4AF37]/50 hover:bg-[#1A1F26] transition-all cursor-pointer flex items-start gap-3.5 group shadow-lg"
                >
                  <div className="p-2.5 rounded-xl bg-teal-500/15 text-teal-300 shrink-0 border border-teal-500/30 group-hover:scale-105 transition-transform">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-white text-sm group-hover:text-teal-300 transition-colors">Safety Center</h3>
                      <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-teal-300 transition-colors" />
                    </div>
                    <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                      Real-time ML safety scores (0–100) and 1-tap verified Varanasi emergency helplines.
                    </p>
                  </div>
                </div>

                {/* 6. Offline Mode */}
                <div className="bg-[#12151C] p-5 rounded-2xl border border-[#1F2937] flex items-start gap-3.5 shadow-lg">
                  <div className="p-2.5 rounded-xl bg-indigo-500/15 text-indigo-300 shrink-0 border border-indigo-500/30">
                    <HardDrive className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-white text-sm">Offline Mode</h3>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                        {isOnline ? 'Online' : 'Offline'}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                      Zero-dependency local ML inference & emergency guides operate seamlessly with zero internet.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* SMART RECOMMENDATIONS SECTION */}
            <SmartRecommendationsSection
              destinations={destinations}
              onSelectDestination={handleSelectDestination}
              onAskAi={handleAskAiFromPlace}
              onPlanTripWithPlace={handlePlanTripWithPlace}
              evaluatedHour={evaluatedHour}
              setEvaluatedHour={setEvaluatedHour}
              dayType={dayType}
              weather={weather}
            />

            {/* Featured Tourist Spots Grid */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Varanasi Highlights</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    Featured Tourist Destinations
                  </h2>
                </div>

                <button
                  onClick={() => setActiveTab('explore')}
                  className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  <span>View all {destinations.length} destinations</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {destinations.slice(0, 3).map((dest) => (
                  <DestinationCard
                    key={dest.id}
                    destination={dest}
                    onSelect={handleSelectDestination}
                    evaluatedHour={evaluatedHour}
                    dayType={dayType}
                    weather={weather}
                  />
                ))}
              </div>
            </div>

            {/* AI Assistant Quick Banner */}
            <div className="bg-gradient-to-r from-[#12151C] via-[#1A1F26] to-[#12151C] rounded-3xl border border-[#D4AF37]/30 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A1F26] text-[#D4AF37] text-xs font-semibold border border-[#D4AF37]/30">
                  <Bot className="w-3.5 h-3.5" />
                  <span>24/7 Intelligent Travel Companion</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
                  Have Questions About Varanasi or Your Itinerary?
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  Ask our Gemini-powered AI Assistant about ghat timings, Aarti boat arrangements, food recommendations, locker facilities, and crowd-safe walking paths.
                </p>
              </div>

              <button
                onClick={() => setActiveTab('assistant')}
                className="px-6 py-3 rounded-xl bg-[#D4AF37] hover:bg-[#c49f2e] text-black font-bold text-sm transition-all shadow-lg shadow-[#D4AF37]/20 active:scale-95 whitespace-nowrap shrink-0 flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Chat with AI Assistant</span>
              </button>
            </div>

          </div>
        )}

        {/* VIEW: DEDICATED SMART RECOMMENDATIONS STUDIO */}
        {activeTab === 'recommendations' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A1F26] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Phase 4: Smart Destination Ranking Engine</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-tight">
                Intelligent Destination Recommendations
              </h1>
              <p className="text-xs sm:text-sm text-gray-300 max-w-3xl">
                Personalized tourist suggestions combining trained Random Forest footfall predictions, safety indices, and peak-hour avoidance windows.
              </p>
            </div>

            <SmartRecommendationsSection
              destinations={destinations}
              onSelectDestination={handleSelectDestination}
              onAskAi={handleAskAiFromPlace}
              onPlanTripWithPlace={handlePlanTripWithPlace}
              evaluatedHour={evaluatedHour}
              setEvaluatedHour={setEvaluatedHour}
              dayType={dayType}
              weather={weather}
            />
          </div>
        )}

        {/* VIEW 2: EXPLORE ALL DESTINATIONS */}
        {activeTab === 'explore' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            
            {/* Header */}
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-tight">
                Explore Varanasi Tourist Destinations
              </h1>
              <p className="text-xs sm:text-sm text-gray-300">
                Browse all iconic spots, compare estimated footfalls, and plan your visits during optimal windows.
              </p>
            </div>

            {/* Filter & Search Bar */}
            <div className="bg-[#12151C] p-4 rounded-2xl border border-[#1F2937] space-y-4 shadow-xl">
              
              {/* Categories */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                      selectedCategory === cat
                        ? 'bg-[#D4AF37] text-black shadow-md font-bold'
                        : 'bg-[#1A1F26] text-gray-300 hover:text-white hover:bg-[#2D3748] border border-[#2D3748]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Sort & Search Inputs */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-[#1F2937] text-xs">
                <div className="w-full sm:w-80">
                  <input
                    type="text"
                    placeholder="Search by name, tags, or description..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[#0A0C10] border border-[#2D3748] rounded-xl px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] text-xs"
                  />
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end text-gray-400">
                  <span className="text-[11px]">Sort By:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="bg-[#0A0C10] border border-[#2D3748] rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="popularity">Most Popular</option>
                    <option value="rating">Highest Rated</option>
                    <option value="name">Alphabetical</option>
                  </select>
                </div>
              </div>

            </div>

            {/* Destinations Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDestinations.map((dest) => (
                <DestinationCard
                  key={dest.id}
                  destination={dest}
                  onSelect={handleSelectDestination}
                  evaluatedHour={evaluatedHour}
                  dayType={dayType}
                  weather={weather}
                />
              ))}
            </div>

            {filteredDestinations.length === 0 && (
              <div className="text-center py-16 bg-[#12151C] rounded-2xl border border-[#1F2937] space-y-3">
                <Compass className="w-10 h-10 text-[#D4AF37]/50 mx-auto" />
                <h3 className="text-base font-serif font-bold text-white">No destinations found</h3>
                <p className="text-xs text-gray-400">Try adjusting your search keywords or category filters.</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                  className="px-4 py-2 rounded-xl bg-[#1A1F26] border border-[#2D3748] text-xs font-bold text-[#D4AF37] hover:bg-[#2D3748] transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            )}

          </div>
        )}

        {/* VIEW 3: DESTINATION DETAIL / DASHBOARD */}
        {activeTab === 'destination-detail' && selectedDestination && (
          <DestinationDashboard
            destination={selectedDestination}
            allDestinations={destinations}
            onSelectDestination={handleSelectDestination}
            onBack={() => setActiveTab('explore')}
            onAskAi={handleAskAiFromPlace}
            onPlanTripWithPlace={handlePlanTripWithPlace}
            evaluatedHour={evaluatedHour}
            setEvaluatedHour={setEvaluatedHour}
            dayType={dayType}
            setDayType={setDayType}
            weather={weather}
            setWeather={setWeather}
          />
        )}

        {/* VIEW 4: CROWD PREDICTION STUDIO */}
        {activeTab === 'crowd' && (
          <CrowdPredictionStudio
            destinations={destinations}
            onSelectDestination={handleSelectDestination}
            selectedHour={evaluatedHour}
            setSelectedHour={setEvaluatedHour}
            selectedDayType={dayType}
            setSelectedDayType={setDayType}
            selectedWeather={weather}
            setSelectedWeather={setWeather}
          />
        )}

        {/* VIEW 5: TRIP PLANNER VIEW */}
        {activeTab === 'planner' && (
          <TripPlannerView
            destinations={destinations}
            onSelectDestination={handleSelectDestination}
            preselectedDestination={selectedDestination}
            dayType={dayType}
            weather={weather}
          />
        )}

        {/* VIEW 6: SAFETY CENTER & EMERGENCY HUB */}
        {activeTab === 'safety' && (
          <SafetyCenterView
            destinations={destinations}
            currentDestination={selectedDestination}
            onSelectDestination={handleSelectDestination}
            evaluatedHour={evaluatedHour}
            dayType={dayType}
            weather={weather}
            isOnline={isOnline}
          />
        )}

        {/* VIEW 7: AI ASSISTANT VIEW */}
        {activeTab === 'assistant' && (
          <AiAssistantView
            destinations={destinations}
            contextDestination={selectedDestination}
            onSelectDestination={handleSelectDestination}
          />
        )}

      </main>

      {/* College Viva & Architecture Docs Modal */}
      <ProjectDocsModal
        isOpen={isDocsOpen}
        onClose={() => setIsDocsOpen(false)}
      />

      {/* Global Footer */}
      <Footer
        onOpenDocs={() => setIsDocsOpen(true)}
        onNavigate={(tab) => {
          setActiveTab(tab);
          if (tab !== 'destination-detail') setSelectedDestination(null);
        }}
      />

    </div>
  );
}

