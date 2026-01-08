import React, { useState, useEffect } from 'react';
import { Instagram, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [prevScrollPos, setPrevScrollPos] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.pageYOffset;
      const isScrollingUp = prevScrollPos > currentScrollPos;
      
      if (currentScrollPos < 100 || isSidebarOpen) {
        setVisible(true);
      } else {
        setVisible(isScrollingUp);
      }
      
      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prevScrollPos, isSidebarOpen]);

  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isSidebarOpen]);

  const menuItems = [
    { name: 'Home', href: '#' },
    { name: 'Fragments', href: '#fragments' },
    { name: 'Collections', href: '#collections' },
    { name: 'Why Amari', href: '#why-amary' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'About', href: '#heritage' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-[100] bg-[#F9F7F2] transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] px-6 py-5 shadow-[0_2px_15px_rgba(0,0,0,0.04)] border-b border-black/5
        ${visible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}
      >
        <div className="max-w-[1800px] mx-auto flex items-center justify-between">
          <div className="flex-1">
            <a href="#" className="font-serif text-xl font-bold text-brand-dark tracking-tighter hover:text-brand-gold transition-colors">AA</a>
          </div>

          <div className="flex-[2] text-center">
            <a href="#" className="font-serif text-sm md:text-lg tracking-[0.5em] text-brand-dark uppercase font-medium whitespace-nowrap block">
              A-M-A-R-Y &nbsp; A-R-O-M-A
            </a>
          </div>

          <div className="flex-1 flex justify-end">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="flex flex-col gap-1.5 p-2 group"
              aria-label="Open Menu"
            >
              <span className="w-6 h-[1.5px] bg-brand-dark transition-all duration-300 group-hover:w-4" />
              <span className="w-4 h-[1.5px] bg-brand-dark transition-all duration-300 group-hover:w-6" />
            </button>
          </div>
        </div>
      </header>

      <div 
        className={`fixed inset-0 z-[110] backdrop-blur-md bg-white/10 transition-opacity duration-700 ease-in-out ${
          isSidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsSidebarOpen(false)}
      />

      <div 
        className={`fixed top-0 right-0 h-full w-[75vw] sm:w-[50vw] md:w-[380px] z-[120] bg-[#F9F7F2] shadow-[-10px_0_50px_rgba(0,0,0,0.1)] transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] transform ${
          isSidebarOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="h-full flex flex-col px-10 py-12">
          <div className="flex justify-between items-center mb-10">
            <span className="font-serif text-2xl font-bold tracking-tighter text-brand-dark">
              Amari Aroma
            </span>
            <button onClick={() => setIsSidebarOpen(false)} className="text-brand-dark/40 hover:text-brand-dark transition-colors">
              <X size={24} strokeWidth={1.5} />
            </button>
          </div>
          
          <div className="w-full h-[1px] bg-black/5 mb-12" />

          <nav className="flex flex-col gap-8 flex-grow">
            {menuItems.map((item, index) => (
              <a 
                key={item.name} 
                href={item.href}
                onClick={() => setIsSidebarOpen(false)}
                className={`text-brand-dark/70 hover:text-brand-gold text-xs font-bold tracking-[0.3em] uppercase transition-all duration-500 transform ${
                  isSidebarOpen ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 50 + 200}ms` }}
              >
                {item.name}
              </a>
            ))}
          </nav>

          <div className={`mt-auto pt-8 transition-all duration-1000 delay-500 transform ${
            isSidebarOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            <a 
              href="https://instagram.com/amaryaroma" 
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full border border-black/5 bg-white text-brand-dark/60 hover:text-brand-gold hover:border-brand-gold/30 shadow-sm transition-all duration-300 w-full"
            >
              <Instagram size={14} />
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Connect via Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;