import React, { useState } from 'react';

/**
 * WaitlistButton — the primary CTA. On click it morphs from
 * "Join the Waitlist →" into "✓ You're on the waitlist" and locks.
 * Styling is passed in via `className` so it can match each placement
 * (hero, footer, nav); only the morph behaviour lives here.
 */
const WaitlistButton = ({
  className = '',
  label = 'Join the Waitlist',
  joinedLabel = "You're on the waitlist",
  joinedClassName = '',
  showArrow = true,
}) => {
  const [joined, setJoined] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setJoined(true)}
      disabled={joined}
      aria-live="polite"
      className={`${className} ${joined ? joinedClassName : ''}`}
    >
      {joined ? (
        <>
          <span className="inline-block animate-[float-soft_0.6s_ease-out]">✓</span>
          <span>{joinedLabel}</span>
        </>
      ) : (
        <>
          <span>{label}</span>
          {showArrow && (
            <span className="transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          )}
        </>
      )}
    </button>
  );
};

export default WaitlistButton;
