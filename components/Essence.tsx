import React from 'react';

const Essence: React.FC = () => {
  return (
    <section className="py-24 bg-brand-light overflow-hidden relative">
      {/* Subtle texture background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left Text Content */}
          <div className="lg:w-1/2 space-y-10">
            <div className="flex items-center gap-6">
              <div className="w-1 h-16 bg-brand-gold/40" />
              <span className="text-[10px] font-bold tracking-[0.4em] text-brand-muted uppercase">
                Our Philosophy
              </span>
            </div>

            <h2 className="font-serif text-6xl md:text-8xl text-brand-dark leading-[0.9] tracking-tight">
              Essence over <br />
              <span className="italic text-brand-gold/60 ml-4 md:ml-12">Excess.</span>
            </h2>

            <div className="space-y-8 text-brand-dark/80 text-lg md:text-xl leading-relaxed max-w-lg">
              <p>
                In a world of noise, we choose silence. We believe true luxury lies not in what you add, but in what you take away.
              </p>
              <div className="pl-8 border-l border-brand-gold/20 py-2">
                <p className="text-sm md:text-base italic text-brand-muted leading-loose">
                  Every bottle is a study in restraint—a quiet conversation between the wearer and the world, composed of only the most essential notes.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6 pt-6">
               <div className="w-14 h-14 rounded-full border border-brand-gold/20 flex items-center justify-center text-brand-gold">
                 <span className="text-xl">AA</span>
               </div>
               <span className="text-[9px] font-bold tracking-[0.3em] text-brand-muted uppercase">Mastery through balance</span>
            </div>
          </div>

          {/* Right Image with Depth */}
          <div className="lg:w-1/2 w-full relative group">
            <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] bg-white transition-all duration-700 group-hover:shadow-[0_45px_80px_-20px_rgba(0,0,0,0.3)] group-hover:-translate-y-2">
               <img 
                src="https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?q=80&w=1200&auto=format&fit=crop" 
                alt="Minimalist perfume bottle spraying" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
               <div className="absolute inset-0 bg-black/5" />
               <div className="absolute bottom-10 left-10 text-white/40 font-serif text-3xl tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  Pure Form
               </div>
            </div>
            {/* Decorative background element */}
            <div className="absolute -z-10 -bottom-10 -right-10 w-full h-full rounded-[3rem] border border-brand-gold/10 transform group-hover:translate-x-4 group-hover:translate-y-4 transition-transform duration-700" />
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Essence;