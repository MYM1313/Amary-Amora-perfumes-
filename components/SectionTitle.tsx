import React from 'react';

interface SectionTitleProps {
  subtitle?: string;
  title: string;
  center?: boolean;
  light?: boolean;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ subtitle, title, center = true, light = false }) => {
  return (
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
};

export default SectionTitle;