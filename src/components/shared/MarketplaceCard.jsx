import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';

const TONE_BG = {
  sand: 'var(--color-accent-sand)',
  bronze: 'rgba(200,121,65,0.16)',
  green: 'rgba(24,74,61,0.10)',
};
const TONE_FG = {
  sand: 'var(--color-text-primary)',
  bronze: 'var(--color-muted-bronze)',
  green: 'var(--color-brand-green)',
};

/**
 * MarketplaceCard — a "paper" product card. Image placeholder up top, then
 * title, seller metadata, price, and a condition badge. Compact by design so
 * three fit without heavy scrolling.
 */
const MarketplaceCard = ({ item }) => {
  return (
    <Link
      to={`/marketplace/${item.id}`}
      className="group flex flex-col bg-[var(--color-surface)] border border-[var(--border-medium)]
        rounded-[var(--radius-card)] overflow-hidden shadow-[var(--shadow-1)] hover:shadow-[var(--shadow-2)]
        hover:-translate-y-0.5 transition-all duration-200"
    >
      {/* Product image placeholder */}
      <div
        className="aspect-[4/3] grid place-items-center relative"
        style={{ background: TONE_BG[item.tone] || TONE_BG.green, color: TONE_FG[item.tone] || TONE_FG.green }}
      >
        <Icon name={item.category === 'Cycles' ? 'marketplace' : 'book'} size={40} strokeWidth={1.3} />
        <span className="absolute top-2 right-2 text-[10px] font-medium bg-white/85 backdrop-blur
          text-[var(--color-text-primary)] px-2 py-0.5 rounded-full">
          {item.condition}
        </span>
      </div>

      <div className="p-3.5 flex flex-col flex-1">
        <h3 className="text-[14px] font-medium text-[var(--color-text-primary)] leading-snug line-clamp-2">
          {item.title}
        </h3>
        <span className="text-[12px] text-[var(--color-text-secondary)] mt-1">{item.seller}</span>
        <div className="mt-auto pt-2 flex items-center justify-between">
          <span className="text-[16px] font-semibold text-[var(--color-brand-green)]">
            ₹{item.price.toLocaleString('en-IN')}
          </span>
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--color-text-secondary)]">
            {item.category}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default MarketplaceCard;
