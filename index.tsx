import React, { useState, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom/client';
import { 
  Instagram, 
  Mail, 
  X, 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  Sparkles, 
  History, 
  Wind, 
  Clock 
} from 'lucide-react';

// --- Types ---

export interface Product {
  id: string;
  name: string;
  tagline: string;
  image: string;
  accentColor?: string;
  description: string;
  story: string;
  highlights: string[];
  details: string[];
  usage: string;
  gallery: string[];
}

export interface Fragment {
  id: string;
  volume: string;
  title: string;
  subtitle?: string;
  category: string;
  image: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
}

export interface Review {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
  avatar: string;
}

// --- Data ---

const products: Product[] = [
  {
    id: '1',
    name: "D'ARCY DARK",
    tagline: 'EXPLORE',
    image: 'https://ik.imagekit.io/jabzmiuta/Gemini_Generated_Image_s7nc4as7nc4as7nc.png',
    description: "An enigmatic blend of oud and spice, designed for the quiet observers of the night.",
    story: "D'Arcy Dark was conceived in the twilight hours of an Udaipur monsoon.",
    highlights: ["Sandalwood Base", "Hand-harvested Saffron", "Molecular Oud"],
    details: ["Extrait de Parfum", "6-8 hours", "Unisex", "Glass flacon"],
    usage: "Apply to pulse points.",
    gallery: ['https://ik.imagekit.io/jabzmiuta/Gemini_Generated_Image_s7nc4as7nc4as7nc.png']
  },
  {
    id: '2',
    name: 'EVE INTENSE',
    tagline: 'EXPLORE',
    image: 'https://ik.imagekit.io/jabzmiuta/Gemini_Generated_Image_3wd4ul3wd4ul3wd4.png',
    description: "A sensual tribute to the evening bloom.",
    story: "Eve Intense is our most personal creation.",
    highlights: ["Indian Jasmine", "Smoky Vanilla", "Bergamot"],
    details: ["Oil base", "High projection", "Velvet pack", "Natural"],
    usage: "Spray onto hair brush.",
    gallery: ['https://ik.imagekit.io/jabzmiuta/Gemini_Generated_Image_3wd4ul3wd4ul3wd4.png']
  },
  {
    id: '3',
    name: 'RADIANT AURA',
    tagline: 'EXPLORE',
    image: 'https://ik.imagekit.io/jabzmiuta/Gemini_Generated_Image_8bnshw8bnshw8bns.png',
    description: "Light captured in liquid form.",
    story: "Radiant Aura is a celebration of clarity.",
    highlights: ["Sea Salt", "Neroli", "White Amber"],
    details: ["Daytime", "Sparkling sillage", "Artisanal", "Paraben-free"],
    usage: "Layer for brightness.",
    gallery: ['https://ik.imagekit.io/jabzmiuta/Gemini_Generated_Image_8bnshw8bnshw8bns.png']
  },
  {
    id: '4',
    name: 'IGNITE QUEST',
    tagline: 'EXPLORE',
    image: 'https://ik.imagekit.io/jabzmiuta/Gemini_Generated_Image_fs97trfs97trfs97.png',
    description: "The fire of discovery.",
    story: "Ignite Quest is for the pathfinders.",
    highlights: ["Vetiver", "Cardamom", "Leather"],
    details: ["Robust", "Unisex", "Hand-stamped", "Recyclable"],
    usage: "Apply to chest and neck.",
    gallery: ['https://ik.imagekit.io/jabzmiuta/Gemini_Generated_Image_fs97trfs97trfs97.png']
  },
];

const fragments: Fragment[] = [
  {
    id: '1',
    volume: '',
    title: 'Amber Woods',
    subtitle: 'Warm, grounded elegance',
    category: '',
    image: 'https://ik.imagekit.io/jabzmiuta/Whisk_b73d334af45d4abb6e642f6990847ca5dr.jpeg',
  },
  {
    id: '2',
    volume: '',
    title: 'Desert Sand',
    subtitle: 'Dry, refined warmth',
    category: '',
    image: 'https://ik.imagekit.io/jabzmiuta/Whisk_ed08ba2c496f212b43c4c180125164dedr.jpeg',
  },
  {
    id: '3',
    volume: '',
    title: 'Vanilla Drift',
    subtitle: 'Soft cream & air',
    category: '',
    image: 'https://ik.imagekit.io/jabzmiuta/Whisk_626f487ac2979c990bd4d5ba4c76701adr.jpeg',
  },
  {
    id: '4',
    volume: '',
    title: 'Saffron Mist',
    subtitle: 'Soft spice & air',
    category: '',
    image: 'https://ik.imagekit.io/jabzmiuta/Whisk_abc86ecd06687cda4874764be9a3edfadr.jpeg',
  },
];

const features: Feature[] = [
  {
    id: '1',
    title: 'Quiet Modern Luxury',
    description: 'Designed to be noticed, never loud. Subtlety is our strongest note.',
    icon: <Sparkles size={18} />,
    image: 'https://ik.imagekit.io/jabzmiuta/Whisk_a42528fd61591eba5764e9a0f5fe32b6dr.jpeg'
  },
  {
    id: '2',
    title: 'Made to Endure',
    description: 'Crafted for consistency, depth, and the test of time.',
    icon: <History size={18} />,
    image: 'https://ik.imagekit.io/jabzmiuta/Whisk_ce23003844db9c4ba7846637e4cbebe9dr.jpeg'
  },
  {
    id: '3',
    title: 'Thoughtful, Composed',
    description: 'Every ingredient placed with intention and perfect balance.',
    icon: <Wind size={18} />,
    image: 'https://ik.imagekit.io/jabzmiuta/Whisk_9f38e062ce5363aae724913538680793dr.jpeg'
  },
  {
    id: '4',
    title: 'Long-lasting Character',
    description: 'Fragrances that maintain their refined profile throughout the day.',
    icon: <Clock size={18} />,
    image: 'https://ik.imagekit.io/jabzmiuta/Whisk_2033cb3f85c3ab488a84b394a0286d53dr.jpeg'
  },
];

const reviews: Review[] = [
  {
    id: '1',
    name: 'Aarav Patel',
    location: 'MUMBAI',
    text: "D'ARCY DARK has a depth I haven't found in European niche houses. It feels ancient yet modern. Pure sandalwood mastery.",
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: '2',
    name: 'Priya Sharma',
    location: 'NEW DELHI',
    text: "Captures the petrichor of Indian soil beautifully. Radiant Aura is my daily signature. Stunning packaging.",
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: '3',
    name: 'Ishaan Malhotra',
    location: 'BENGALURU',
    text: "Eve Intense settles into a warm, smoky vanilla that lasts 12+ hours. Feels personal and incredibly exclusive.",
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: '4',
    name: 'Diya Iyer',
    location: 'CHENNAI',
    text: "Ignite Quest is a masterpiece. The saffron note is divine. I received compliments all evening.",
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop'
  },
];

// --- Components ---

const SectionTitle: React.FC<{ subtitle?: string; title: string; center?: boolean; light?: boolean }> = ({ subtitle, title, center = true, light = false }) => (
  <div className={`mb-12 ${center ? 'text-center' : 'text-left'}`}>
    {subtitle && (
      <span className={`block uppercase tracking-[0.2em] text-xs font-bold mb-3 ${light ? 'text-gray-400' : 'text-brand-muted'}`}>
        {subtitle}
      </span>
    )}
    <h2 className={`font-serif text-4xl md:text-5xl ${light ? 'text-white' : 'text-brand-dark'}`}>
      {title}
    </h2>
  </div>
);

const Header: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [prevScrollPos, setPrevScrollPos] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.pageYOffset;
      const isScrollingUp = prevScrollPos > currentScrollPos;
      if (currentScrollPos < 100 || isSidebarOpen) setVisible(true);
      else setVisible(isScrollingUp);
      setPrevScrollPos(currentScrollPos);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prevScrollPos, isSidebarOpen]);

  useEffect(() => {
    document.body.style.overflow = isSidebarOpen ? 'hidden' : 'unset';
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

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setIsSidebarOpen(false);
      } else if (href === '#') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setIsSidebarOpen(false);
      }
    }
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-[100] bg-[#F9F7F2] transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] px-6 py-5 shadow-[0_2px_15px_rgba(0,0,0,0.04)] border-b border-black/5 ${visible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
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
            <button onClick={() => setIsSidebarOpen(true)} className="flex flex-col gap-1.5 p-2 group" aria-label="Open Menu">
              <span className="w-6 h-[1.5px] bg-brand-dark transition-all duration-300 group-hover:w-4" />
              <span className="w-4 h-[1.5px] bg-brand-dark transition-all duration-300 group-hover:w-6" />
            </button>
          </div>
        </div>
      </header>
      <div className={`fixed inset-0 z-[110] backdrop-blur-md bg-white/10 transition-opacity duration-700 ease-in-out ${isSidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsSidebarOpen(false)} />
      <div className={`fixed top-0 right-0 h-full w-[75vw] sm:w-[50vw] md:w-[380px] z-[120] bg-[#F9F7F2] shadow-[-10px_0_50px_rgba(0,0,0,0.1)] transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] transform ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="h-full flex flex-col px-10 py-12">
          <div className="flex justify-between items-center mb-10">
            <span className="font-serif text-2xl font-bold tracking-tighter text-brand-dark">Amari Aroma</span>
            <button onClick={() => setIsSidebarOpen(false)} className="text-brand-dark/40 hover:text-brand-dark transition-colors"><X size={24} strokeWidth={1.5} /></button>
          </div>
          <div className="w-full h-[1px] bg-black/5 mb-12" />
          <nav className="flex flex-col gap-8 flex-grow">
            {menuItems.map((item, index) => (
              <a key={item.name} href={item.href} onClick={(e) => handleLinkClick(e, item.href)} className={`text-brand-dark/70 hover:text-brand-gold text-xs font-bold tracking-[0.3em] uppercase transition-all duration-500 transform ${isSidebarOpen ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'}`} style={{ transitionDelay: `${index * 50 + 200}ms` }}>{item.name}</a>
            ))}
          </nav>
          <div className={`mt-auto pt-8 transition-all duration-1000 delay-500 transform ${isSidebarOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <a href="https://instagram.com/amaryaroma" target="_blank" className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full border border-black/5 bg-white text-brand-dark/60 hover:text-brand-gold hover:border-brand-gold/30 shadow-sm transition-all duration-300 w-full">
              <Instagram size={14} /><span className="text-[10px] font-bold tracking-[0.2em] uppercase">Connect via Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

const Hero: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const fadeDistance = window.innerHeight * 0.6;
      setScrollProgress(Math.min(1, scrollY / fadeDistance));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const contentOpacity = 1 - (scrollProgress * 1.5);
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <img src="https://ik.imagekit.io/jabzmiuta/Whisk_b2e27c3a800313cb7de4440f5c306ba0dr.jpeg" alt="Premium fragrance heritage" className="w-full h-full object-cover brightness-[0.75] md:brightness-[0.8] scale-105" style={{ transform: `scale(${1.05 + scrollProgress * 0.05})`, transition: 'transform 0.1s linear' }} loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/20" />
      </div>
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6" style={{ opacity: Math.max(0, contentOpacity) }}>
        <div className="mb-8 animate-fade-in-up"><span className="text-[10px] md:text-xs font-bold tracking-[0.5em] text-white/70 uppercase">ESTABLISHED 2026</span></div>
        <div className="max-w-4xl mx-auto py-12 px-8 rounded-[2.5rem] backdrop-blur-[4px] bg-white/5 border border-white/10 shadow-2xl">
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-[#FAF9F6] mb-8 leading-tight drop-shadow-lg tracking-tight">Crafted, Sensible,<br /><span className="italic font-light opacity-90">Beautifully.</span></h1>
          <p className="max-w-lg mx-auto text-[#FAF9F6]/80 font-medium text-lg md:text-xl mb-12 leading-relaxed drop-shadow-md">Experience an olfactory journey where every note is a whispered secret of stone and heritage.</p>
          <a href="#collections" className="group inline-flex bg-[#FAF9F6] text-brand-dark px-10 py-5 rounded-full items-center gap-4 hover:bg-brand-gold hover:text-white transition-all duration-500 shadow-2xl transform hover:scale-105"><span className="text-xs font-bold tracking-[0.25em] uppercase">The Collection</span><ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" /></a>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/30 text-[9px] tracking-[0.5em] uppercase animate-pulse" style={{ opacity: 1 - scrollProgress * 2 }}>SCROLL TO EXPLORE</div>
    </section>
  );
};

const Collection: React.FC<{ onSelectProduct: (p: Product) => void }> = ({ onSelectProduct }) => (
  <section id="collections" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <SectionTitle subtitle="Signature Series" title="The Collection" />
      <div className="grid grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
        {products.map((product) => (
          <div key={product.id} onClick={() => onSelectProduct(product)} className="group relative aspect-[3/4] overflow-hidden rounded-[2.5rem] bg-brand-dark cursor-pointer shadow-[0_15px_40px_rgba(0,0,0,0.06)] hover:shadow-[0_35px_70px_-15px_rgba(0,0,0,0.2)] transition-all duration-1000 transform hover:-translate-y-3">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-[1.5s] ease-out" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-0 left-0 p-6 md:p-12 w-full">
              <h3 className="text-white font-serif text-xl md:text-4xl mb-2 tracking-wide transform transition-transform duration-700 group-hover:-translate-y-2">{product.name}</h3>
              <div className="flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-2 group-hover:translate-y-0">
                <div className="w-10 h-[1px] bg-brand-gold" /><p className="text-brand-gold text-[10px] font-bold tracking-[0.3em] uppercase">{product.tagline}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-24 text-center">
        <a href="https://instagram.com/amaryaroma" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-4 px-8 py-4 rounded-full bg-gradient-to-r from-[#E1306C] to-[#F77737] text-white hover:brightness-110 transition-all duration-500 shadow-xl transform hover:scale-105 active:scale-95">
          <Instagram size={18} /><span className="text-[11px] font-bold tracking-[0.25em] uppercase">Discover on Instagram</span>
        </a>
      </div>
    </div>
  </section>
);

const Fragments: React.FC = () => (
  <section id="fragments" className="py-24 bg-[#F9F7F2] overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
      <SectionTitle subtitle="The Archive" title="Fragments" />
      <div className="flex overflow-x-auto gap-10 pb-16 snap-x snap-mandatory no-scrollbar -mx-6 px-6 sm:mx-0 sm:px-0">
        {fragments.map((fragment) => (
          <div key={fragment.id} className="flex-shrink-0 w-[60vw] sm:w-[35vw] md:w-[26vw] lg:w-[20vw] snap-center group cursor-pointer">
            <div className="relative aspect-[4/5] rounded-[1.5rem] overflow-hidden shadow-[0_20px_40px_-15px_rgba(0,0,0,0.12)] group-hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] transition-all duration-1000 transform group-hover:-translate-y-3">
              <img src={fragment.image} alt={fragment.title} className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-90" />
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <h3 className="font-serif text-lg md:text-2xl text-white tracking-wide mb-1 drop-shadow-md">{fragment.title}</h3>
                <p className="text-white/60 text-[9px] font-bold tracking-[0.2em] uppercase italic opacity-80 group-hover:opacity-100 transition-opacity">{fragment.subtitle}</p>
                <div className="w-8 h-[1px] bg-brand-gold mt-5 transform origin-left transition-all duration-700 group-hover:w-16 group-hover:bg-white" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const WhyAmary: React.FC = () => (
  <section id="why-amary" className="py-24 bg-[#F9F7F2] overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
      <SectionTitle subtitle="Our Distinction" title="Why Amary" />
      <div className="flex overflow-x-auto gap-8 pb-12 snap-x snap-mandatory no-scrollbar -mx-6 px-6 sm:mx-0 sm:px-0">
        {features.map((feature) => (
          <div key={feature.id} className="flex-shrink-0 w-[55vw] sm:w-[35vw] md:w-[22vw] snap-center relative aspect-[3/4] rounded-[2rem] overflow-hidden group shadow-[0_15px_35px_-5px_rgba(0,0,0,0.08)] hover:shadow-[0_25px_50px_-10px_rgba(0,0,0,0.15)] transition-all duration-1000 transform hover:-translate-y-2">
            <img src={feature.image} alt={feature.title} className="w-full h-full object-cover brightness-[0.95] contrast-[1.05] transition-transform duration-[2s] group-hover:scale-110" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end text-left">
              <div className="text-brand-gold mb-4 transform group-hover:-translate-y-1 transition-transform duration-700">{feature.icon}</div>
              <h3 className="font-serif text-xl md:text-2xl text-white leading-tight mb-3 drop-shadow-md">{feature.title}</h3>
              <p className="text-white/70 text-[10px] md:text-[11px] leading-relaxed max-w-[200px] opacity-0 group-hover:opacity-100 transform translate-y-3 group-hover:translate-y-0 transition-all duration-700">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Heritage: React.FC = () => (
  <section id="heritage" className="relative h-[65vh] flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img src="https://images.unsplash.com/photo-1605651202774-7d573fd3f12d?q=80&w=2000&auto=format&fit=crop" alt="Rooted in Heritage" className="w-full h-full object-cover blur-[5px] brightness-[0.95] grayscale-[0.3] scale-110" />
      <div className="absolute inset-0 bg-white/40" />
    </div>
    <div className="relative z-10 text-center px-6">
      <span className="block text-[10px] font-bold tracking-[0.5em] text-brand-dark/40 uppercase mb-6">Established in India</span>
      <h2 className="font-serif text-5xl md:text-7xl lg:text-9xl text-brand-dark leading-tight tracking-tighter drop-shadow-sm">Rooted in Heritage</h2>
      <div className="w-16 h-[1.5px] bg-brand-gold mx-auto mt-12 opacity-40" />
    </div>
  </section>
);

const Essence: React.FC = () => (
  <section className="py-24 bg-brand-light overflow-hidden relative">
    <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        <div className="lg:w-1/2 space-y-10">
          <div className="flex items-center gap-6"><div className="w-1 h-16 bg-brand-gold/40" /><span className="text-[10px] font-bold tracking-[0.4em] text-brand-muted uppercase">Our Philosophy</span></div>
          <h2 className="font-serif text-6xl md:text-8xl text-brand-dark leading-[0.9] tracking-tight">Essence over <br /><span className="italic text-brand-gold/60 ml-4 md:ml-12">Excess.</span></h2>
          <div className="space-y-8 text-brand-dark/80 text-lg md:text-xl leading-relaxed max-w-lg">
            <p>In a world of noise, we choose silence. We believe true luxury lies not in what you add, but in what you take away.</p>
            <div className="pl-8 border-l border-brand-gold/20 py-2"><p className="text-sm md:text-base italic text-brand-muted leading-loose">Every bottle is a study in restraint—a quiet conversation between the wearer and the world, composed of only the most essential notes.</p></div>
          </div>
          <div className="flex items-center gap-6 pt-6"><div className="w-14 h-14 rounded-full border border-brand-gold/20 flex items-center justify-center text-brand-gold"><span className="text-xl">AA</span></div><span className="text-[9px] font-bold tracking-[0.3em] text-brand-muted uppercase">Mastery through balance</span></div>
        </div>
        <div className="lg:w-1/2 w-full relative group">
          <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] bg-white transition-all duration-700 group-hover:shadow-[0_45px_80px_-20px_rgba(0,0,0,0.3)] group-hover:-translate-y-2">
            <img src="https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?q=80&w=1200&auto=format&fit=crop" alt="Minimalist perfume bottle spraying" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
            <div className="absolute inset-0 bg-black/5" />
            <div className="absolute bottom-10 left-10 text-white/40 font-serif text-3xl tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity duration-700">Pure Form</div>
          </div>
          <div className="absolute -z-10 -bottom-10 -right-10 w-full h-full rounded-[3rem] border border-brand-gold/10 transform group-hover:translate-x-4 group-hover:translate-y-4 transition-transform duration-700" />
        </div>
      </div>
    </div>
  </section>
);

const Reviews: React.FC = () => (
  <section id="reviews" className="py-20 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <SectionTitle subtitle="Voices" title="Reviews" />
      <div className="flex overflow-x-auto gap-4 pb-10 snap-x snap-mandatory no-scrollbar -mx-4 px-6 sm:mx-0 sm:px-0">
        {reviews.map((review) => (
          <div key={review.id} className="flex-shrink-0 w-[70vw] sm:w-[40vw] md:w-[250px] snap-center bg-brand-light p-6 rounded-2xl flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex gap-0.5 mb-4 text-brand-gold">{[...Array(review.rating)].map((_, i) => (<Star key={i} size={10} fill="currentColor" />))}</div>
              <p className="text-brand-dark/70 italic text-[11px] leading-relaxed mb-6">"{review.text}"</p>
            </div>
            <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
              <img src={review.avatar} alt={review.name} className="w-8 h-8 rounded-full object-cover border border-gray-100" />
              <div><h4 className="font-serif text-[12px] font-bold text-brand-dark leading-tight">{review.name}</h4><p className="text-[8px] tracking-widest text-brand-muted uppercase">{review.location}</p></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Connect: React.FC = () => (
  <section id="contact" className="py-24 bg-white flex items-center justify-center relative overflow-hidden">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-gold/5 blur-[150px] rounded-full pointer-events-none" />
    <div className="w-full max-w-2xl mx-6 relative z-10 group">
      <div className="bg-[#FAF9F6] p-10 md:p-16 rounded-[2.5rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)] hover:shadow-[0_45px_90px_-20px_rgba(0,0,0,0.15)] transition-all duration-1000 transform hover:-translate-y-2 border border-white/80">
        <span className="block text-[10px] font-bold tracking-[0.4em] text-brand-gold/60 uppercase mb-6 text-center">PERSONAL CONCIERGE</span>
        <h2 className="font-serif text-3xl md:text-5xl text-brand-dark mb-12 text-center leading-tight tracking-tight">Connect with <span className="italic">AMARY</span></h2>
        <div className="flex flex-col sm:flex-row gap-5 justify-center max-w-md mx-auto">
          <a href="https://instagram.com/amaryaroma" target="_blank" className="flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white text-brand-dark shadow-[0_10px_20px_rgba(0,0,0,0.03)] hover:text-brand-gold border border-black/5 hover:border-brand-gold/20 transition-all duration-500 w-full transform hover:scale-105">
            <Instagram size={16} /><span className="text-[10px] font-bold tracking-[0.2em] uppercase">Instagram</span>
          </a>
          <a href="mailto:hello@amaryaroma.com" className="flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-brand-dark text-white shadow-[0_15px_25px_rgba(0,0,0,0.15)] hover:bg-brand-gold transition-all duration-500 w-full transform hover:scale-105">
            <Mail size={16} /><span className="text-[10px] font-bold tracking-[0.2em] uppercase">Email Us</span>
          </a>
        </div>
        <div className="mt-12 pt-10 border-t border-black/[0.03] text-center"><p className="text-[9px] tracking-[0.4em] text-brand-muted uppercase opacity-70">WORLDWIDE SHIPPING • BESPOKE INQUIRIES</p></div>
      </div>
    </div>
  </section>
);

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
      if (element) element.scrollIntoView({ behavior: 'smooth' });
      else if (href === '#') window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-black/5">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="mb-8 opacity-20 group cursor-default"><span className="font-serif text-6xl font-bold text-brand-dark group-hover:text-brand-gold transition-colors duration-700">AA</span></div>
        <h2 className="font-serif text-3xl md:text-4xl tracking-[0.3em] text-brand-dark font-medium mb-16">AMARY AROMA</h2>
        <nav className="flex flex-wrap justify-center gap-x-12 gap-y-6 mb-20 max-w-4xl mx-auto">
          {footerLinks.map((item) => (
            <a key={item.name} href={item.href} onClick={(e) => handleLinkClick(e, item.href)} className="text-[10px] font-bold tracking-[0.3em] text-brand-muted uppercase hover:text-brand-gold transition-all duration-500 relative group">
              {item.name}<span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-brand-gold transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
        </nav>
        <div className="flex justify-center gap-10 mb-20">
          <a href="https://instagram.com/amaryaroma" target="_blank" className="w-14 h-14 rounded-full border border-black/5 flex items-center justify-center text-brand-dark hover:bg-brand-gold hover:text-white hover:border-brand-gold transition-all duration-700 shadow-sm hover:shadow-xl transform hover:-translate-y-2"><Instagram size={20} /></a>
          <a href="mailto:hello@amaryaroma.com" className="w-14 h-14 rounded-full border border-black/5 flex items-center justify-center text-brand-dark hover:bg-brand-gold hover:text-white hover:border-brand-gold transition-all duration-700 shadow-sm hover:shadow-xl transform hover:-translate-y-2"><Mail size={20} /></a>
        </div>
        <div className="space-y-6 pt-16 border-t border-black/[0.03]">
          <p className="text-[10px] tracking-[0.5em] text-brand-muted uppercase opacity-60">© 2026 Amary Aroma • HANDCRAFTED IN INDIA</p>
          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-3 text-[8px] tracking-[0.4em] text-brand-muted uppercase opacity-40">
            <span>QUIET LUXURY</span><div className="w-1 h-1 rounded-full bg-brand-gold/40" /><span>ESSENTIAL FORM</span><div className="w-1 h-1 rounded-full bg-brand-gold/40" /><span>MASTER PERFUMERY</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const ProductDetail: React.FC<{ product: Product; onClose: () => void }> = ({ product, onClose }) => {
  const [activeImage, setActiveImage] = useState(product.image);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    setIsVisible(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'unset'; };
  }, []);
  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 600);
  };
  return (
    <div className={`fixed inset-0 z-[200] bg-brand-light overflow-y-auto transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
      <div className="sticky top-0 z-50 px-6 py-6 flex justify-between items-center bg-brand-light/80 backdrop-blur-md">
        <button onClick={handleClose} className="group flex items-center gap-3 text-brand-dark hover:text-brand-gold transition-colors">
          <div className="w-8 h-8 rounded-full border border-brand-dark/10 flex items-center justify-center group-hover:border-brand-gold transition-all"><X size={16} /></div>
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Return to Gallery</span>
        </button>
        <div className="font-serif text-xl font-bold tracking-tighter">AA</div>
      </div>
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-20">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 mb-32">
          <div className="lg:w-1/2 flex flex-col gap-6">
            <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-brand-dark shadow-2xl">
              <img src={activeImage} alt={product.name} className="w-full h-full object-cover transition-all duration-1000 ease-out transform scale-100 hover:scale-105" />
            </div>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
              {product.gallery.map((img, idx) => (
                <button key={idx} onClick={() => setActiveImage(img)} className={`flex-shrink-0 w-24 h-24 rounded-2xl overflow-hidden border-2 transition-all duration-300 ${activeImage === img ? 'border-brand-gold scale-95 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'}`}>
                  <img src={img} className="w-full h-full object-cover" alt={`${product.name} view ${idx}`} />
                </button>
              ))}
            </div>
          </div>
          <div className="lg:w-1/2 flex flex-col justify-center">
            <div className="mb-4 overflow-hidden"><span className="inline-block text-xs font-bold tracking-[0.4em] text-brand-gold uppercase transform animate-fade-in-up">Fine Perfumery</span></div>
            <h1 className="font-serif text-6xl md:text-8xl text-brand-dark mb-8 leading-none tracking-tight">{product.name}</h1>
            <p className="text-brand-dark/90 text-xl font-medium leading-relaxed mb-10 border-l-2 border-brand-gold/30 pl-8">{product.description}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-12 mb-12">
              {product.highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-center gap-4 group"><div className="w-1.5 h-1.5 rounded-full bg-brand-gold group-hover:scale-150 transition-transform" /><span className="text-[10px] font-bold tracking-[0.2em] text-brand-muted uppercase">{highlight}</span></div>
              ))}
            </div>
            <div className="mt-auto"><div className="inline-flex flex-col gap-2"><span className="text-[10px] font-bold tracking-[0.2em] text-brand-muted uppercase">Availability</span><p className="font-serif text-lg text-brand-dark italic">Small batch, currently artisanal</p></div></div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-24 mb-32 border-t border-gray-100 pt-20">
          <div className="space-y-6"><h3 className="font-serif text-3xl text-brand-dark">The Story</h3><p className="text-brand-muted text-sm leading-relaxed">{product.story}</p></div>
          <div className="space-y-6"><h3 className="font-serif text-3xl text-brand-dark">The Details</h3><ul className="space-y-4">{product.details.map((detail, idx) => (<li key={idx} className="flex items-center justify-between text-[10px] font-bold tracking-widest text-brand-muted uppercase border-b border-gray-50 pb-2"><span>{detail}</span></li>))}</ul></div>
          <div className="space-y-6"><h3 className="font-serif text-3xl text-brand-dark">The Ritual</h3><p className="text-brand-muted text-sm leading-relaxed mb-4 italic">{product.usage}</p><div className="w-12 h-[1px] bg-brand-gold/50" /><p className="text-[10px] font-bold tracking-widest text-brand-muted uppercase">Best applied to warm skin</p></div>
        </div>
        <div className="flex flex-col items-center justify-center py-24 px-8 rounded-[4rem] bg-[#450a0a] text-white text-center shadow-2xl relative overflow-hidden group">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/dark-leather.png')] pointer-events-none" />
          <span className="relative z-10 block text-[10px] font-bold tracking-[0.5em] text-white/50 uppercase mb-6">Personal Concierge Service</span>
          <h2 className="relative z-10 font-serif text-4xl md:text-6xl mb-10 leading-tight">Ready to experience <br /><span className="italic">{product.name}?</span></h2>
          <a href="https://instagram.com/amaryaroma" target="_blank" rel="noopener noreferrer" className="relative z-10 flex items-center gap-4 bg-white text-[#450a0a] px-12 py-6 rounded-full font-bold text-xs tracking-[0.25em] uppercase shadow-lg hover:bg-brand-gold hover:text-white transition-all duration-500 transform hover:scale-105 active:scale-95"><Instagram size={20} />Order via Instagram DM<ArrowRight size={16} /></a>
          <p className="relative z-10 mt-10 text-[10px] tracking-[0.2em] text-white/40 uppercase">Worldwide Shipping — Bespoke Consultation</p>
          <div className="absolute -bottom-10 -left-10 opacity-20 transform -rotate-12 pointer-events-none select-none"><span className="font-serif text-[180px] leading-none">AA</span></div>
        </div>
      </div>
      <footer className="py-12 px-6 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6"><p className="text-[10px] font-bold tracking-widest text-brand-muted uppercase">© 2026 Amari Roma</p>
        <nav className="flex gap-8"><a href="#" className="text-[10px] font-bold tracking-widest text-brand-muted uppercase hover:text-brand-dark transition-colors">Shipping</a><a href="#" className="text-[10px] font-bold tracking-widest text-brand-muted uppercase hover:text-brand-dark transition-colors">Privacy</a><a href="#" className="text-[10px] font-bold tracking-widest text-brand-muted uppercase hover:text-brand-dark transition-colors">Contact</a></nav>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  return (
    <div className="min-h-screen bg-brand-light font-sans text-brand-dark overflow-x-hidden selection:bg-brand-gold selection:text-white">
      <Header />
      <main>
        <Hero />
        <Fragments />
        <Collection onSelectProduct={setSelectedProduct} />
        <WhyAmary />
        <Heritage />
        <Essence />
        <Reviews />
        <Connect />
      </main>
      <Footer />
      {selectedProduct && <ProductDetail product={selectedProduct} onClose={() => setSelectedProduct(null)} />}
    </div>
  );
};

// --- Mount App ---

const rootElement = document.getElementById('root');
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(<React.StrictMode><App /></React.StrictMode>);
}
