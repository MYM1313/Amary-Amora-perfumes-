import React from 'react';
import { Instagram, Mail } from 'lucide-react';

const Connect: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-white flex items-center justify-center relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-gold/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="w-full max-w-2xl mx-6 relative z-10 group">
        <div className="bg-[#FAF9F6] p-10 md:p-16 rounded-[2.5rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)] hover:shadow-[0_45px_90px_-20px_rgba(0,0,0,0.15)] transition-all duration-1000 transform hover:-translate-y-2 border border-white/80">
          <span className="block text-[10px] font-bold tracking-[0.4em] text-brand-gold/60 uppercase mb-6 text-center">
            PERSONAL CONCIERGE
          </span>
          
          <h2 className="font-serif text-3xl md:text-5xl text-brand-dark mb-12 text-center leading-tight tracking-tight">
            Connect with <span className="italic">AMARY</span>
          </h2>

          <div className="flex flex-col sm:flex-row gap-5 justify-center max-w-md mx-auto">
            <a 
              href="https://instagram.com/amaryaroma" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white text-brand-dark shadow-[0_10px_20px_rgba(0,0,0,0.03)] hover:text-brand-gold border border-black/5 hover:border-brand-gold/20 transition-all duration-500 w-full transform hover:scale-105"
            >
              <Instagram size={16} />
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Instagram</span>
            </a>

            <a 
              href="mailto:hello@amaryaroma.com" 
              className="flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-brand-dark text-white shadow-[0_15px_25px_rgba(0,0,0,0.15)] hover:bg-brand-gold transition-all duration-500 w-full transform hover:scale-105"
            >
              <Mail size={16} />
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Email Us</span>
            </a>
          </div>
          
          <div className="mt-12 pt-10 border-t border-black/[0.03] text-center">
            <p className="text-[9px] tracking-[0.4em] text-brand-muted uppercase opacity-70">
              WORLDWIDE SHIPPING • BESPOKE INQUIRIES
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Connect;