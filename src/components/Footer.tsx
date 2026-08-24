import React from 'react';
import { Compass, Shield, Heart, Sparkles, Navigation, BookOpen, ShieldAlert } from 'lucide-react';

interface FooterProps {
  onOpenDocs: () => void;
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenDocs, onNavigate }) => {
  return (
    <footer className="bg-[#0A0C10] border-t border-[#1F2937] text-gray-400 text-xs mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand & Tagline */}
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2 text-white font-serif font-bold text-base">
              <div className="w-8 h-8 rounded-lg bg-[#1A1F26] text-[#D4AF37] flex items-center justify-center border border-[#D4AF37]/30">
                <Compass className="w-4 h-4 text-[#D4AF37]" />
              </div>
              <span className="tracking-wide">SMART TOURIST COMPANION</span>
            </div>
            <p className="text-gray-400 text-xs max-w-md leading-relaxed">
              An intelligent, full-stack tourist guidance and crowd prediction platform. Empowering first-time visitors with predictive crowd metrics, dynamic pedestrian safety indices, offline assistance, and context-aware AI travel advice.
            </p>
            <div className="pt-2 flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-1 rounded-md bg-[#12151C] text-[#D4AF37] border border-[#D4AF37]/30 text-[10px] font-bold uppercase tracking-wider">
                BTech CSE Capstone Project
              </span>
              <span className="px-2.5 py-1 rounded-md bg-[#12151C] text-gray-300 border border-[#2D3748] text-[10px] font-bold uppercase tracking-wider">
                Gemini AI + Statistical ML + Offline PWA
              </span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-white uppercase tracking-wider text-[10px]">Quick Navigation</h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-[#D4AF37] transition-colors">
                  Home Overview
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('recommendations')} className="hover:text-[#D4AF37] transition-colors">
                  Smart Recommendations
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('explore')} className="hover:text-[#D4AF37] transition-colors">
                  Explore Destinations
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('crowd')} className="hover:text-[#D4AF37] transition-colors">
                  Crowd Prediction Studio
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('planner')} className="hover:text-[#D4AF37] transition-colors">
                  Smart Trip Planner
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('safety')} className="hover:text-[#D4AF37] transition-colors text-[#D4AF37]/90 font-medium">
                  Safety Center & Helplines
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('assistant')} className="hover:text-[#D4AF37] transition-colors">
                  AI Travel Assistant
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Research & Project Details */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-white uppercase tracking-wider text-[10px]">Academic Reference</h4>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              Designed with modular software engineering architecture, separating presentation, ensemble Random Forest regression algorithms, and generative AI services.
            </p>
            <button
              onClick={onOpenDocs}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1A1F26] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black border border-[#D4AF37]/30 text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Technical Specs & Viva</span>
            </button>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="border-t border-[#1F2937] mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <div className="flex items-center gap-1">
            <span>Built for smart, sustainable, and crowd-safe cultural tourism in Varanasi</span>
          </div>
          <div className="flex items-center gap-4 text-gray-500">
            <span>Varanasi Tourism Guidance System</span>
            <span>•</span>
            <span>All ML models operate locally in-browser</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
