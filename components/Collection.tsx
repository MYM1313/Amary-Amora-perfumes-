import React from 'react';
import SectionTitle from './SectionTitle.tsx';
import { Product } from '../types.ts';
import { Instagram } from 'lucide-react';

export const products: Product[] = [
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

interface CollectionProps {
  onSelectProduct?: (product: Product) => void;
}

const Collection: React.FC<CollectionProps> = ({ onSelectProduct }) => {
  return (
    <section id="collections" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle 
          subtitle="Signature Series" 
          title="The Collection" 
        />

        <div className="grid grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
          {products.map((product) => (
            <div 
              key={product.id} 
              onClick={() => onSelectProduct?.(product)}
              className="group relative aspect-[3/4] overflow-hidden rounded-[2.5rem] bg-brand-dark cursor-pointer shadow-[0_15px_40px_rgba(0,0,0,0.06)] hover:shadow-[0_35px_70px_-15px_rgba(0,0,0,0.2)] transition-all duration-1000 transform hover:-translate-y-3"
            >
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-[1.5s] ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 p-6 md:p-12 w-full">
                <h3 className="text-white font-serif text-xl md:text-4xl mb-2 tracking-wide transform transition-transform duration-700 group-hover:-translate-y-2">
                  {product.name}
                </h3>
                <div className="flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-2 group-hover:translate-y-0">
                  <div className="w-10 h-[1px] bg-brand-gold" />
                  <p className="text-brand-gold text-[10px] font-bold tracking-[0.3em] uppercase">
                    {product.tagline}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 text-center">
          <a 
            href="https://instagram.com/amaryaroma" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 px-8 py-4 rounded-full bg-gradient-to-r from-[#E1306C] to-[#F77737] text-white hover:brightness-110 transition-all duration-500 shadow-xl transform hover:scale-105 active:scale-95"
          >
            <Instagram size={18} />
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase">Discover on Instagram</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Collection;