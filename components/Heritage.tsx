import React from 'react';

const Heritage: React.FC = () => {
  return (
    <section id="heritage" className="relative h-[65vh] flex items-center justify-center overflow-hidden">
      {/* Refined Lighter Background Image with Blur */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1605651202774-7d573fd3f12d?q=80&w=2000&auto=format&fit=crop" 
          alt="Rooted in Heritage" 
          className="w-full h-full object-cover blur-[5px] brightness-[0.95] grayscale-[0.3] scale-110"
        />
        {/* Soft white overlay for light theme feel */}
        <div className="absolute inset-0 bg-white/40" />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 text-center px-6">
        <span className="block text-[10px] font-bold tracking-[0.5em] text-brand-dark/40 uppercase mb-6 animate-fade-in">
          Established in India
        </span>
        <h2 className="font-serif text-5xl md:text-7xl lg:text-9xl text-brand-dark leading-tight tracking-tighter drop-shadow-sm animate-fade-in-up">
          Rooted in Heritage
        </h2>
        <div className="w-16 h-[1.5px] bg-brand-gold mx-auto mt-12 opacity-40" />
      </div>
    </section>
  );
};

export default Heritage;