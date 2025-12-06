import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle: string;
  centered?: boolean;
  light?: boolean;
  className?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle, centered = false, light = false, className = '' }) => {
  return (
    <div className={`mb-16 ${centered ? 'text-center' : 'text-left'} ${className}`}>
      <span className={`inline-block py-1 px-3 mb-4 text-xs font-bold uppercase tracking-[0.2em] rounded border ${
        light 
          ? 'text-white border-white/30 bg-white/10' 
          : 'text-primary border-primary/20 bg-primary/5'
      }`}>
        {title}
      </span>
      <h2 className={`text-3xl md:text-5xl font-heading font-extrabold leading-tight ${
        light ? 'text-white' : 'text-secondary'
      }`}>
        {subtitle}
      </h2>
      <div className={`h-1.5 w-24 bg-gradient-to-r from-primary to-transparent mt-6 rounded-full ${centered ? 'mx-auto' : ''} ${light ? 'from-white' : ''}`} />
    </div>
  );
};

export default SectionHeader;