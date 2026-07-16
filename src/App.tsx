import React, { useState } from 'react';
import { ArrowRight, Sparkles, Code, Globe, Cpu } from 'lucide-react';

function App() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="relative min-h-screen w-full bg-[black] overflow-hidden flex items-center justify-center font-sans selection:bg-sky-500/30 selection:text-sky-200">
      {/* Ambient Background Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none animate-pulse duration-[8000ms]" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none animate-pulse duration-[10000ms]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-sky-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Subtle Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center flex flex-col items-center justify-center">
        
        {/* Decorative Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-md mb-8 animate-fade-in shadow-2xl shadow-black/40">
          <Sparkles className="w-4 h-4 text-sky-400 animate-pulse" />
          <span className="text-xs font-medium tracking-wider text-sky-200/80 uppercase">
            Next-Gen Web Development
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.15]">
          HELLO{' '}
          <span className="bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-[0_2px_20px_rgba(56,189,248,0.15)]">
            Raja kutty kunjan
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-slate-400 max-w-xl mx-auto mb-12 leading-relaxed font-light">
          Built with precision and elegance using{' '}
          <span className="text-sky-400 font-medium hover:text-sky-300 transition-colors duration-300 cursor-pointer">
            Soothu kolupu
          </span>
        </p>
				<p className="text-base text-slate-500 mb-8">
  Scammer for life 🚀
</p>

        {/* Interactive CTA Button */}
        <button
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="group relative inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-white overflow-hidden transition-all duration-500 shadow-[0_0_30px_rgba(56,189,248,0.15)] hover:shadow-[0_0_40px_rgba(56,189,248,0.3)] active:scale-[0.98]"
        >
          {/* Button Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 transition-all duration-500 group-hover:opacity-90" />
          
          {/* Button Hover Glow Effect */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-indigo-500 via-sky-500 to-blue-500 transition-opacity duration-700 blur-md" />

          {/* Button Content */}
          <span className="relative flex items-center gap-2 text-base tracking-wide">
            Launch
            <ArrowRight 
              className={`w-5 h-5 transition-transform duration-300 ease-out ${
                isHovered ? 'translate-x-1.5' : 'translate-x-0'
              }`} 
            />
          </span>
        </button>

        {/* Subtle Footer Features (To make it look production-ready) */}
        <div className="mt-24 grid grid-cols-3 gap-8 max-w-lg mx-auto border-t border-white/[0.06] pt-8 w-full">
          <div className="flex flex-col items-center gap-1">
            <Code className="w-5 h-5 text-sky-400/70 mb-1" />
            <span className="text-xs font-medium text-slate-400">Clean Code</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Globe className="w-5 h-5 text-blue-400/70 mb-1" />
            <span className="text-xs font-medium text-slate-400">Global Edge</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Cpu className="w-5 h-5 text-indigo-400/70 mb-1" />
            <span className="text-xs font-medium text-slate-400">Lightning Fast</span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;
