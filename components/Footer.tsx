import React from 'react';
import { Instagram, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  const footerLinks = [
    { name: 'Home', href: '#' },
    { name: 'Fragments', href: '#fragments' },
    { name: 'Collections', href: '#collections' },
    { name: 'Why Amari', href: '#why-amary' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Rooted in Heritage', href: '#heritage' },
    { name: 'Contact', href: '#contact' }
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else if (href === '#') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-white pt-24 pb-12 border-t border-black/5">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Logo */}
        <div className="mb-8 opacity-20 group cursor-default">
          <span className="font-serif text-6xl font-bold text-brand-dark group-hover:text-brand-gold transition-colors duration-700">AA</span>
        </div>
        
        <h2 className="font-serif text-3xl md:text-4xl tracking-[0.3em] text-brand-dark font-medium mb-16">
          AMARY AROMA
        </h2>

        {/* Navigation */}
        <nav className="flex flex-wrap justify-center gap-x-12 gap-y-6 mb-20 max-w-4xl mx-auto">
          {footerLinks.map((item) => (
            <a 
              key={item.name} 
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className="text-[10px] font-bold tracking-[0.3em] text-brand-muted uppercase hover:text-brand-gold transition-all duration-500 relative group"
            >
              {item.name}
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-brand-gold transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Social Icons */}
        <div className="flex justify-center gap-10 mb-20">
          <a 
            href="https://instagram.com/amaryaroma" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-14 h-14 rounded-full border border-black/5 flex items-center justify-center text-brand-dark hover:bg-brand-gold hover:text-white hover:border-brand-gold transition-all duration-700 shadow-sm hover:shadow-xl transform hover:-translate-y-2"
          >
            <Instagram size={20} />
          </a>
          <a 
            href="mailto:hello@amaryaroma.com" 
            className="w-14 h-14 rounded-full border border-black/5 flex items-center justify-center text-brand-dark hover:bg-brand-gold hover:text-white hover:border-brand-gold transition-all duration-700 shadow-sm hover:shadow-xl transform hover:-translate-y-2"
          >
            <Mail size={20} />
          </a>
        </div>

        {/* Copyright */}
        <div className="space-y-6 pt-16 border-t border-black/[0.03]">
          <p className="text-[10px] tracking-[0.5em] text-brand-muted uppercase opacity-60">
            © 2026 Amary Aroma • HANDCRAFTED IN INDIA
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-3 text-[8px] tracking-[0.4em] text-brand-muted uppercase opacity-40">
            <span>QUIET LUXURY</span>
            <div className="w-1 h-1 rounded-full bg-brand-gold/40" />
            <span>ESSENTIAL FORM</span>
            <div className="w-1 h-1 rounded-full bg-brand-gold/40" />
            <span>MASTER PERFUMERY</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;