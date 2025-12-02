import React from 'react';
import { Shield, ChevronRight, PhoneCall } from 'lucide-react';

interface HeroProps {
  onContactClick: () => void;
  onLiveAgentClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onContactClick, onLiveAgentClick }) => {
  return (
    <div className="relative bg-slate-900 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 100 L100 0 L100 100 Z" fill="white" />
        </svg>
      </div>
      
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/447/1920/1080" 
          alt="Security background" 
          className="w-full h-full object-cover opacity-20 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/60"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="lg:w-2/3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-500 text-sm font-medium mb-6">
            <Shield className="w-4 h-4" />
            <span>Veteran Owned & Operated</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Uncompromising Security <br />
            <span className="text-amber-500">Where Integrity Matters.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl leading-relaxed">
            Founded by a former U.S. Marine Corps Officer. We provide elite physical security services for events, schools, and high-profile clients across New Jersey.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onContactClick}
              className="px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-semibold transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-amber-500/20"
            >
              Request a Quote
              <ChevronRight className="w-5 h-5" />
            </button>
            <button 
              onClick={onLiveAgentClick}
              className="px-8 py-4 bg-white hover:bg-slate-100 text-slate-900 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 shadow-lg group"
            >
              <PhoneCall className="w-5 h-5 text-amber-600 group-hover:scale-110 transition-transform" />
              Talk to Live Agent
            </button>
          </div>
          
          <div className="mt-12 flex items-center gap-8 text-slate-400 text-sm font-medium">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              Licensed in NJ
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              Veteran Staffed
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              24/7 Availability
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
