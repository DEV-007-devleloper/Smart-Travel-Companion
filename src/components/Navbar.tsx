import React from 'react';
import {
  Compass,
  BookOpen,
  Menu,
  X,
  ShieldAlert,
  Bot,
  MapPin,
  Sparkles,
  Navigation,
  Clock,
  Shield,
  Wifi,
  WifiOff
} from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  onNavigate?: (tab: string) => void;
  setActiveTab?: (tab: string) => void;
  onOpenDocs: () => void;
  currentSimulatedTime?: number;
  isOnline?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onNavigate,
  setActiveTab,
  onOpenDocs,
  currentSimulatedTime = 16,
  isOnline = true
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const handleNavigate = (tab: string) => {
    if (onNavigate) onNavigate(tab);
    else if (setActiveTab) setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatTime = (hour: number) => {
    const h = hour % 24;
    const ampm = h >= 12 ? 'PM' : 'AM';
    const displayH = h % 12 === 0 ? 12 : h % 12;
    return `${displayH}:00 ${ampm}`;
  };

  const navItems = [
    { id: 'home', label: 'Overview', icon: Compass },
    { id: 'recommendations', label: 'Smart Picks', icon: Sparkles },
    { id: 'explore', label: 'Destinations', icon: Navigation },
    { id: 'crowd', label: 'Crowd Matrix', icon: ShieldAlert },
    { id: 'planner', label: 'Trip Planner', icon: Clock },
    { id: 'safety', label: 'Safety Center', icon: Shield },
    { id: 'assistant', label: 'AI Assistant', icon: Bot }
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0A0C10]/95 backdrop-blur-md border-b border-[#1F2937] text-[#E0E0E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand & Logo */}
          <div 
            id="brand-logo-container"
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-3.5 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#D4AF37] p-0.5 shadow-lg shadow-[#D4AF37]/20 group-hover:scale-105 transition-transform duration-200 flex items-center justify-center">
              <div className="w-full h-full bg-[#12151C] rounded-[10px] flex items-center justify-center">
                <span className="text-[#D4AF37] font-serif font-bold text-xl group-hover:rotate-12 transition-transform">S</span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif italic text-base sm:text-xl font-bold tracking-tight text-[#D4AF37]">
                  Smart Tourist Companion
                </span>
                <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30 uppercase tracking-wider">
                  AI + ML
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-widest text-gray-500 hidden sm:block">
                Plan smarter • Travel safer • Explore better
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1 bg-[#12151C] p-1.5 rounded-full border border-[#1F2937]">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavigate(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 ${
                    isActive
                      ? 'bg-[#D4AF37] text-black shadow-md shadow-[#D4AF37]/25 font-bold'
                      : 'text-gray-400 hover:text-white hover:bg-[#1A1F26]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-black' : 'text-gray-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Section */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Real-time Network Status Indicator */}
            <div
              id="network-status-indicator"
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-semibold select-none transition-all ${
                isOnline
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  : 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-md shadow-amber-500/10 animate-pulse'
              }`}
              title={isOnline ? 'Online - All services active' : 'Offline Mode - Core ML & Itineraries running on local data'}
            >
              {isOnline ? <Wifi className="w-3 h-3 text-emerald-400" /> : <WifiOff className="w-3 h-3 text-amber-400" />}
              <span>{isOnline ? 'Online' : 'Offline Mode'}</span>
            </div>

            {/* Live Context Badge */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-[#12151C] border border-[#1F2937] text-xs text-gray-300">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4AF37]"></span>
              </span>
              <span className="font-medium text-gray-200 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#D4AF37]" />
                Varanasi
              </span>
              <span className="text-gray-600">•</span>
              <div className="flex items-center gap-1 text-[#D4AF37] font-mono text-[11px]">
                <Clock className="w-3 h-3" />
                <span>{formatTime(currentSimulatedTime)}</span>
              </div>
            </div>

            {/* BTech Project Docs Trigger */}
            <button
              id="btn-project-docs"
              onClick={onOpenDocs}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#1A1F26] text-[#D4AF37] hover:bg-[#212731] border border-[#D4AF37]/30 transition-all shadow-sm active:scale-95"
              title="View BTech Project Architecture, ML Formulas, and Dataset Structure"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="hidden sm:inline">Project Docs</span>
              <span className="sm:hidden">Docs</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              id="btn-mobile-menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl text-gray-400 hover:text-white bg-[#12151C] border border-[#1F2937] focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#D4AF37]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#12151C] border-b border-[#1F2937] px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top duration-200">
          <div className="py-2 px-3.5 mb-2 rounded-xl bg-[#1A1F26] border border-[#1F2937] flex items-center justify-between text-xs text-gray-300">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]"></span>
              <span>City: Varanasi, IN</span>
            </span>
            <span className="font-mono text-[#D4AF37] font-semibold">{formatTime(currentSimulatedTime)}</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`mobile-nav-${item.id}`}
                  onClick={() => handleNavigate(item.id)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-colors ${
                    isActive
                      ? 'bg-[#D4AF37] text-black font-bold shadow-md'
                      : 'bg-[#1A1F26] text-gray-300 hover:bg-[#222834] hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-black' : 'text-[#D4AF37]'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-[#1F2937]">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDocs();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-[#1A1F26] text-[#D4AF37] border border-[#D4AF37]/30"
            >
              <BookOpen className="w-4 h-4 text-[#D4AF37]" />
              <span>BTech Project Architecture & Viva Guide</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
