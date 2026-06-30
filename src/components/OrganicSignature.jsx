import React from 'react';

const OrganicSignature = ({ title, content, children, className = '' }) => {
  return (
    <div className={`relative w-full max-w-6xl mx-auto min-h-[500px] flex flex-col justify-center items-start p-12 md:p-32 ${className}`}>
      
      {/* Background Graphic - Premium Cut Corner */}
      <div className="absolute inset-0 bg-[var(--color-secondary)] clip-signature-lg z-0 opacity-100 shadow-xl overflow-hidden">
         {/* Abstract Texture / Grain overlay */}
         <div className="absolute inset-0 opacity-[0.05] bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%221%22/%3E%3C/svg%3E')] mix-blend-multiply"></div>
      </div>
      
      {/* Content Layer */}
      <div className="relative z-10 max-w-3xl text-[var(--color-surface)]">
        <h2 className="text-6xl md:text-[8rem] font-serif-heading tracking-tighter mb-8 text-[var(--color-accent)]">{title}</h2>
        <p className="text-xl md:text-3xl font-light leading-relaxed max-w-2xl font-serif-heading opacity-95">
          {content}
        </p>
        <div className="mt-16 flex">
          {children}
        </div>
      </div>
      
      {/* Absolute Decorative Element */}
      <div className="absolute bottom-16 right-0 w-32 h-1 bg-[var(--color-accent)] z-10 transform -translate-x-16"></div>
      
    </div>
  );
};

export default OrganicSignature;

