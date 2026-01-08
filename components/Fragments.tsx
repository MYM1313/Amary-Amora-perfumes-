import React from 'react';
import SectionTitle from './SectionTitle.tsx';
import { Fragment } from '../types.ts';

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

const Fragments: React.FC = () => {
  return (
    <section id="fragments" className="py-24 bg-[#F9F7F2] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle 
          subtitle="The Archive" 
          title="Fragments" 
        />

        <div className="flex overflow-x-auto gap-10 pb-16 snap-x snap-mandatory no-scrollbar -mx-6 px-6 sm:mx-0 sm:px-0">
          {fragments.map((fragment) => (
            <div 
              key={fragment.id} 
              className="flex-shrink-0 w-[60vw] sm:w-[35vw] md:w-[26vw] lg:w-[20vw] snap-center group cursor-pointer"
            >
              <div className="relative aspect-[4/5] rounded-[1.5rem] overflow-hidden shadow-[0_20px_40px_-15px_rgba(0,0,0,0.12)] group-hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] transition-all duration-1000 transform group-hover:-translate-y-3">
                <img 
                  src={fragment.image} 
                  alt={fragment.title}
                  className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-90" />
                
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <h3 className="font-serif text-lg md:text-2xl text-white tracking-wide mb-1 drop-shadow-md">
                    {fragment.title}
                  </h3>
                  <p className="text-white/60 text-[9px] font-bold tracking-[0.2em] uppercase italic opacity-80 group-hover:opacity-100 transition-opacity">
                    {fragment.subtitle}
                  </p>
                  <div className="w-8 h-[1px] bg-brand-gold mt-5 transform origin-left transition-all duration-700 group-hover:w-16 group-hover:bg-white" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Fragments;