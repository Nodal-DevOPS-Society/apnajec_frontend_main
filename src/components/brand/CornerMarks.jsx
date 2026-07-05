import React from 'react';

/**
 * CornerMarks — architectural registration brackets.
 *
 * Drop inside a `relative` container to draw four thin L-shaped corner
 * marks just outside its edges, like a draughting crop frame. The marks
 * react on hover when the parent carries the `corner-marks` class (handled
 * in App.css). Purely decorative — pointer-events disabled.
 *
 *   corners — which corners to draw; defaults to all four.
 */
const CornerMarks = ({ corners = ['tl', 'tr', 'bl', 'br'] }) => (
  <div className="corner-marks pointer-events-none absolute inset-0 z-30">
    {corners.map((c) => (
      <span key={c} className={`corner-mark ${c}`} />
    ))}
  </div>
);

export default CornerMarks;
