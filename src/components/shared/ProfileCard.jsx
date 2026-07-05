import React from 'react';
import Icon from '../ui/Icon';

/**
 * ProfileCard — a campus Student ID rather than a plain avatar. Deep-green
 * card with a faint blueprint grid, photo chip, verified mark, and the
 * enrollment number set in the mono technical face.
 */
const ProfileCard = ({ student }) => {
  return (
    <div className="relative overflow-hidden rounded-[var(--radius-lg)] p-5 text-[var(--color-accent-sand)]
      shadow-[var(--shadow-2)]"
      style={{ background: 'linear-gradient(150deg, var(--color-green-900), var(--color-green-950))' }}
    >
      {/* Blueprint grid overlay */}
      <span
        className="absolute inset-0 opacity-[0.12] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="relative flex items-center gap-4">
        {/* Photo chip */}
        <div className="w-16 h-16 shrink-0 rounded-2xl bg-[var(--color-accent-sand)] text-[var(--color-green-950)]
          grid place-items-center font-serif-heading text-2xl">
          {student.initials}
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <h3 className="font-serif-heading text-[22px] text-white leading-tight truncate">{student.name}</h3>
            {student.verified && (
              <Icon name="verified" size={18} className="text-[var(--color-amber)] shrink-0" />
            )}
          </div>
          <p className="text-[13px] text-[var(--color-accent-sand)]/80">
            {student.branch} · Semester {student.semester}
          </p>
        </div>
      </div>

      {/* ID footer */}
      <div className="relative mt-5 pt-4 border-t border-white/15 flex items-end justify-between">
        <div>
          <span className="block font-mono-tech text-[9px] uppercase tracking-[0.2em] text-[var(--color-accent-sand)]/60">
            Enrollment No.
          </span>
          <span className="font-mono-tech text-[13px] tracking-widest text-white">{student.enrollment}</span>
        </div>
        <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--color-accent-sand)]/70">
          {student.contributorTitle} · Lvl {student.level}
        </span>
      </div>
    </div>
  );
};

export default ProfileCard;
