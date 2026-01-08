import React from 'react';
import SectionTitle from './SectionTitle.tsx';
import { Feature } from '../types.ts';
import { Sparkles, History, Wind, Clock } from 'lucide-react';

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

const WhyAmary: React.FC = () => {
  return (
    <section id="why-amary" className="py-24 bg-[#F9F7F2] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle 
          subtitle="Our Distinction" 
          title="Why Amary" 
        />

        <div className="flex overflow-x-auto gap-8 pb-12 snap-x snap-mandatory no-scrollbar -mx-6 px-6 sm:mx-0 sm:px-0">
          {features.map((feature) => (
            <div 
              key={feature.id} 
              className="flex-shrink-0 w-[55vw] sm:w-[35vw] md:w-[22vw] snap-center relative aspect-[3/4] rounded-[2rem] overflow-hidden group shadow-[0_15px_35px_-5px_rgba(0,0,0,0.08)] hover:shadow-[0_25px_50px_-10px_rgba(0,0,0,0.15)] transition-all duration-1000 transform hover:-translate-y-2"
            >
              <img 
                src={feature.image} 
                alt={feature.title}
                className="w-full h-full object-cover brightness-[0.95] contrast-[1.05] transition-transform duration-[2s] group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-left">
                <div className="text-brand-gold mb-4 transform group-hover:-translate-y-1 transition-transform duration-700">
                  {feature.icon}
                </div>
                <h3 className="font-serif text-xl md:text-2xl text-white leading-tight mb-3 drop-shadow-md">
                  {feature.title}
                </h3>
                <p className="text-white/70 text-[10px] md:text-[11px] leading-relaxed max-w-[200px] opacity-0 group-hover:opacity-100 transform translate-y-3 group-hover:translate-y-0 transition-all duration-700">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyAmary;