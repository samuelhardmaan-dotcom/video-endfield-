import { ChevronRight, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function App() {
  const [ctaLink, setCtaLink] = useState('//to.go2offer.site/?_lp=1');

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.search) {
      setCtaLink(`//to.go2offer.site/?_lp=1&${window.location.search.substring(1)}`);
    }
  }, []);

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-black text-white font-rajdhani selection:bg-[#FFD400] selection:text-black">
      {/* Video Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* We use a large scale to ensure the iframe covers the screen without letterboxing */}
        <div className="absolute top-1/2 left-1/2 w-[100vw] h-[56.25vw] min-h-[100vh] min-w-[177.77vh] -translate-x-1/2 -translate-y-1/2 scale-110">
          <iframe
            src="https://fast.wistia.net/embed/iframe/qkbslbju4a?seo=false&videoFoam=false&autoplay=1&muted=1&loop=1&controlsVisibleOnLoad=false&playerColor=000000&playbar=false&fullscreenButton=false&endVideoBehavior=loop"
            allowTransparency={true}
            frameBorder="0"
            scrolling="no"
            className="w-full h-full pointer-events-none"
            name="wistia_embed"
            allow="autoplay; fullscreen"
          ></iframe>
        </div>
      </div>

      {/* Overlays */}
      <div className="absolute inset-0 z-10 bg-black/65 backdrop-blur-[2px]"></div>
      <div className="absolute inset-0 z-10 vignette pointer-events-none"></div>

      {/* Content Container */}
      <div className="relative z-20 flex flex-col items-center justify-center min-h-screen w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        
        {/* Micro Badge */}
        <div className="mb-6 inline-flex items-center gap-2 px-3 py-1 border border-[#00CED1]/30 bg-[#00CED1]/10 rounded-sm backdrop-blur-sm">
          <div className="w-2 h-2 rounded-full bg-[#00CED1] animate-pulse"></div>
          <span className="text-[#00CED1] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
            PC Exclusive — Windows Version
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-orbitron text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase leading-[1.1] tracking-tight mb-6 drop-shadow-2xl">
          <span className="block text-white">Arknights: Endfield Is Live</span>
          <span className="block text-[#FFD400] text-shadow-neon mt-2">
            135 Pulls Activated<br className="hidden sm:block" /> for PC Players
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-gray-300 text-lg sm:text-xl md:text-2xl font-medium max-w-3xl mx-auto mb-10 tracking-wide">
          Only Windows Players Can Unlock These Limited Launch Bonuses.
        </p>

        {/* Primary CTA */}
        <div className="flex flex-col items-center gap-4 mt-4">
          <a 
            href={ctaLink}
            className="group relative overflow-hidden bg-[#FFD400] text-black font-orbitron font-bold text-xl sm:text-2xl md:text-3xl px-12 py-6 sm:px-16 sm:py-8 rounded-md uppercase tracking-wider transition-all duration-300 hover:scale-105 animate-flash-glow animate-sweep flex items-center gap-4"
          >
            <span>Activate My Rewards</span>
            <ChevronRight className="w-8 h-8 md:w-10 md:h-10 transition-transform duration-300 group-hover:translate-x-2" strokeWidth={3} />
          </a>

          {/* Micro Trust Text */}
          <div className="flex items-center gap-2 text-gray-400 text-xs sm:text-sm font-semibold tracking-wider uppercase mt-2 opacity-80">
            <ShieldCheck className="w-4 h-4 text-[#00CED1]" />
            <span>Secure Link &bull; Instant Access &bull; Windows 10/11 Required</span>
          </div>
        </div>

      </div>

      {/* Decorative Tactical Elements */}
      <div className="absolute top-8 left-8 z-20 hidden lg:block opacity-40 pointer-events-none">
        <div className="font-orbitron text-xs tracking-widest text-[#00CED1] mb-1">SYS.INIT // 0x8F9A</div>
        <div className="w-24 h-[1px] bg-[#00CED1]"></div>
      </div>
      <div className="absolute bottom-8 right-8 z-20 hidden lg:block opacity-40 pointer-events-none text-right">
        <div className="font-orbitron text-xs tracking-widest text-[#FFD400] mb-1">SECURE CONNECTION</div>
        <div className="w-24 h-[1px] bg-[#FFD400] ml-auto"></div>
      </div>
    </main>
  );
}
