import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const fadeDistance = window.innerHeight * 0.6;
      const progress = Math.min(1, scrollY / fadeDistance);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const contentOpacity = 1 - (scrollProgress * 1.5);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://ik.imagekit.io/jabzmiuta/Whisk_b2e27c3a800313cb7de4440f5c306ba0dr.jpeg" 
          alt="Premium fragrance heritage" 
          className="w-full h-full object-cover brightness-[0.75] md:brightness-[0.8] scale-105"
          style={{ 
            transform: `scale(${1.05 + scrollProgress * 0.05})`,
            transition: 'transform 0.1s linear'
          }}
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/20" />
      </div>

      {/* Content Overlay */}
      <div 
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
        style={{ opacity: Math.max(0, contentOpacity) }}
      >
        <div className="mb-8 animate-fade-in-up">
          <span className="text-[10px] md:text-xs font-bold tracking-[0.5em] text-white/70 uppercase">
            ESTABLISHED 2026
          </span>
        </div>

        {/* Minimal Blur Background behind text */}
        <div className="max-w-4xl mx-auto py-12 px-8 rounded-[2.5rem] backdrop-blur-[4px] bg-white/5 border border-white/10 shadow-2xl">
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-[#FAF9F6] mb-8 leading-tight drop-shadow-lg tracking-tight">
            Crafted, Sensible,<br />
            <span className="italic font-light opacity-90">Beautifully.</span>
          </h1>

          <p className="max-w-lg mx-auto text-[#FAF9F6]/80 font-medium text-lg md:text-xl mb-12 leading-relaxed drop-shadow-md">
            Experience an olfactory journey where every note is a whispered secret of stone and heritage.
          </p>

          <a 
            href="#collections"
            className="group inline-flex bg-[#FAF9F6] text-brand-dark px-10 py-5 rounded-full items-center gap-4 hover:bg-brand-gold hover:text-white transition-all duration-500 shadow-2xl transform hover:scale-105"
          >
            <span className="text-xs font-bold tracking-[0.25em] uppercase">The Collection</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
      
      <div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/30 text-[9px] tracking-[0.5em] uppercase animate-pulse"
        style={{ opacity: 1 - scrollProgress * 2 }}
      >
        SCROLL TO EXPLORE
      </div>
    </section>
  );
};

export default Hero;