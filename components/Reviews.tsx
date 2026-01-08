import React from 'react';
import SectionTitle from './SectionTitle.tsx';
import { Review } from '../types.ts';
import { Star } from 'lucide-react';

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

const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionTitle 
          subtitle="Voices" 
          title="Reviews" 
        />

        <div className="flex overflow-x-auto gap-4 pb-10 snap-x snap-mandatory no-scrollbar -mx-4 px-6 sm:mx-0 sm:px-0">
          {reviews.map((review) => (
            <div 
              key={review.id} 
              className="flex-shrink-0 w-[70vw] sm:w-[40vw] md:w-[250px] snap-center bg-brand-light p-6 rounded-2xl flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex gap-0.5 mb-4 text-brand-gold">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={10} fill="currentColor" />
                  ))}
                </div>
                <p className="text-brand-dark/70 italic text-[11px] leading-relaxed mb-6">
                  "{review.text}"
                </p>
              </div>
              
              <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                <img 
                  src={review.avatar} 
                  alt={review.name} 
                  className="w-8 h-8 rounded-full object-cover border border-gray-100"
                />
                <div>
                  <h4 className="font-serif text-[12px] font-bold text-brand-dark leading-tight">{review.name}</h4>
                  <p className="text-[8px] tracking-widest text-brand-muted uppercase">{review.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;