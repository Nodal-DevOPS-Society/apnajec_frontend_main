import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * CampusMap — a small blueprint-style plan of campus where each building is a
 * shortcut to a feature. Clicking the Library goes to Notes, the Student
 * Center to Marketplace, and the Academic Block to Announcements. A tiny,
 * memorable navigational flourish rather than another list of links.
 */
const BUILDINGS = [
  { id: 'library', label: 'Library', to: '/notes', x: 12, y: 14, w: 74, h: 46 },
  { id: 'academic', label: 'Academic Block', to: '/announcements', x: 100, y: 14, w: 96, h: 46 },
  { id: 'center', label: 'Student Center', to: '/marketplace', x: 12, y: 74, w: 112, h: 46 },
  { id: 'hostel', label: 'Community', to: '/profile', x: 138, y: 74, w: 58, h: 46 },
];

const CampusMap = () => {
  const navigate = useNavigate();
  const [hover, setHover] = useState(null);

  return (
    <div className="relative bg-[var(--color-surface)] border border-[var(--border-medium)]
      rounded-[var(--radius-card)] p-4 shadow-[var(--shadow-1)] overflow-hidden">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--color-text-secondary)]">
          Campus Map
        </span>
        <span className="font-mono-tech text-[9px] text-[var(--color-muted-bronze)]">
          23.19°N 79.98°E
        </span>
      </div>

      <svg viewBox="0 0 208 134" className="w-full h-auto" role="img" aria-label="Interactive campus map">
        {/* Blueprint grid */}
        <defs>
          <pattern id="mapgrid" width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M16 0H0V16" fill="none" stroke="rgba(24,74,61,0.10)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="208" height="134" fill="url(#mapgrid)" rx="8" />

        {/* Pathways */}
        <path d="M62 60 V74 M124 60 V74 M86 37 H100" stroke="var(--color-accent-sand)" strokeWidth="3" strokeLinecap="round" />

        {BUILDINGS.map((b) => {
          const active = hover === b.id;
          return (
            <g
              key={b.id}
              role="button"
              tabIndex={0}
              onClick={() => navigate(b.to)}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && navigate(b.to)}
              onMouseEnter={() => setHover(b.id)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(b.id)}
              onBlur={() => setHover(null)}
              className="cursor-pointer outline-none"
            >
              <rect
                x={b.x}
                y={b.y}
                width={b.w}
                height={b.h}
                rx="6"
                fill={active ? 'var(--color-brand-green)' : 'var(--color-panel-warm)'}
                stroke={active ? 'var(--color-brand-green)' : 'var(--border-medium)'}
                strokeWidth="1"
                className="transition-all duration-200"
              />
              <text
                x={b.x + b.w / 2}
                y={b.y + b.h / 2 + 3}
                textAnchor="middle"
                fontSize="9"
                fontWeight="600"
                fill={active ? '#fff' : 'var(--color-text-secondary)'}
                className="transition-colors duration-200 select-none pointer-events-none"
              >
                {b.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default CampusMap;
