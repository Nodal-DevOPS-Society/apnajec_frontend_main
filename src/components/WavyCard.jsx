import React from 'react';
import './WavyCard.css';

const WavyCard = ({ title, content, children, className = '' }) => {
  return (
    <div className={`wavy-container-both ${className} shadow-lg mx-auto w-full max-w-4xl min-h-[300px] flex flex-col items-center justify-center`}>
      {title && <h2 className="text-4xl font-bold mb-4">{title}</h2>}
      {content && <p className="text-lg mb-6 max-w-2xl text-center opacity-90">{content}</p>}
      {children}
    </div>
  );
};

export default WavyCard;
