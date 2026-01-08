import React, { useState, useEffect } from 'react';
import { Product } from '../types.ts';
import { X, ArrowRight, Instagram, ChevronLeft, ChevronRight } from 'lucide-react';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onClose }) => {
  const [activeImage, setActiveImage] = useState(product.image);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Disable background scroll
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 600); // Wait for transition
  };

  return (
    <div 
      className={`fixed inset-0 z-[200] bg-brand-light overflow-y-auto transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
      }`}
    >
      {/* Header / Nav */}
      <div className="sticky top-0 z-50 px-6 py-6 flex justify-between items-center bg-brand-light/80 backdrop-blur-md">
        <button 
          onClick={handleClose}
          className="group flex items-center gap-3 text-brand-dark hover:text-brand-gold transition-colors"
        >
          <div className="w-8 h-8 rounded-full border border-brand-dark/10 flex items-center justify-center group-hover:border-brand-gold transition-all">
            <X size={16} />
          </div>
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Return to Gallery</span>
        </button>
        
        <div className="font-serif text-xl font-bold tracking-tighter">AA</div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 md:py-20">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 mb-32">
          
          {/* Left: Product Gallery */}
          <div className="lg:w-1/2 flex flex-col gap-6">
            <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-brand-dark shadow-2xl">
              <img 
                src={activeImage} 
                alt={product.name} 
                className="w-full h-full object-cover transition-all duration-1000 ease-out transform scale-100 hover:scale-105"
              />
            </div>
            
            {/* Thumbnails */}
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
              {product.gallery.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`flex-shrink-0 w-24 h-24 rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                    activeImage === img ? 'border-brand-gold scale-95 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} className="w-full h-full object-cover" alt={`${product.name} view ${idx}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Basic Info */}
          <div className="lg:w-1/2 flex flex-col justify-center">
            <div className="mb-4 overflow-hidden">
               <span className="inline-block text-xs font-bold tracking-[0.4em] text-brand-gold uppercase transform animate-fade-in-up">
                 Fine Perfumery
               </span>
            </div>
            
            <h1 className="font-serif text-6xl md:text-8xl text-brand-dark mb-8 leading-none tracking-tight">
              {product.name}
            </h1>
            
            <p className="text-brand-dark/90 text-xl font-medium leading-relaxed mb-10 border-l-2 border-brand-gold/30 pl-8">
              {product.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-12 mb-12">
              {product.highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-center gap-4 group">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-gold group-hover:scale-150 transition-transform" />
                  <span className="text-[10px] font-bold tracking-[0.2em] text-brand-muted uppercase">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-auto">
              <div className="inline-flex flex-col gap-2">
                 <span className="text-[10px] font-bold tracking-[0.2em] text-brand-muted uppercase">Availability</span>
                 <p className="font-serif text-lg text-brand-dark italic">Small batch, currently artisanal</p>
              </div>
            </div>
          </div>
        </div>

        {/* Product Information Detail Sections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-24 mb-32 border-t border-gray-100 pt-20">
          <div className="space-y-6">
            <h3 className="font-serif text-3xl text-brand-dark">The Story</h3>
            <p className="text-brand-muted text-sm leading-relaxed">
              {product.story}
            </p>
          </div>

          <div className="space-y-6">
            <h3 className="font-serif text-3xl text-brand-dark">The Details</h3>
            <ul className="space-y-4">
              {product.details.map((detail, idx) => (
                <li key={idx} className="flex items-center justify-between text-[10px] font-bold tracking-widest text-brand-muted uppercase border-b border-gray-50 pb-2">
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="font-serif text-3xl text-brand-dark">The Ritual</h3>
            <p className="text-brand-muted text-sm leading-relaxed mb-4 italic">
              {product.usage}
            </p>
            <div className="w-12 h-[1px] bg-brand-gold/50" />
            <p className="text-[10px] font-bold tracking-widest text-brand-muted uppercase">Best applied to warm skin</p>
          </div>
        </div>

        {/* Instagram CTA - Muted Crimson Theme */}
        <div className="flex flex-col items-center justify-center py-24 px-8 rounded-[4rem] bg-[#450a0a] text-white text-center shadow-2xl relative overflow-hidden group">
          {/* Subtle bg texture */}
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/dark-leather.png')] pointer-events-none" />
          
          <span className="relative z-10 block text-[10px] font-bold tracking-[0.5em] text-white/50 uppercase mb-6">
            Personal Concierge Service
          </span>
          
          <h2 className="relative z-10 font-serif text-4xl md:text-6xl mb-10 leading-tight">
            Ready to experience <br />
            <span className="italic">{product.name}?</span>
          </h2>

          <a 
            href="https://instagram.com/amaryaroma" 
            target="_blank" 
            rel="noopener noreferrer"
            className="relative z-10 flex items-center gap-4 bg-white text-[#450a0a] px-12 py-6 rounded-full font-bold text-xs tracking-[0.25em] uppercase shadow-lg hover:bg-brand-gold hover:text-white transition-all duration-500 transform hover:scale-105 active:scale-95"
          >
            <Instagram size={20} />
            Order via Instagram DM
            <ArrowRight size={16} />
          </a>
          
          <p className="relative z-10 mt-10 text-[10px] tracking-[0.2em] text-white/40 uppercase">
            Worldwide Shipping — Bespoke Consultation
          </p>

          {/* Floating artistic element */}
          <div className="absolute -bottom-10 -left-10 opacity-20 transform -rotate-12 pointer-events-none select-none">
            <span className="font-serif text-[180px] leading-none">AA</span>
          </div>
        </div>
      </div>

      {/* Footer minimal */}
      <footer className="py-12 px-6 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] font-bold tracking-widest text-brand-muted uppercase">© 2026 Amari Roma</p>
        <nav className="flex gap-8">
          <a href="#" className="text-[10px] font-bold tracking-widest text-brand-muted uppercase hover:text-brand-dark transition-colors">Shipping</a>
          <a href="#" className="text-[10px] font-bold tracking-widest text-brand-muted uppercase hover:text-brand-dark transition-colors">Privacy</a>
          <a href="#" className="text-[10px] font-bold tracking-widest text-brand-muted uppercase hover:text-brand-dark transition-colors">Contact</a>
        </nav>
      </footer>
    </div>
  );
};

export default ProductDetail;