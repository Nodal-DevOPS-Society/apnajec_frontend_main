import React from 'react';

const LayoutTwo = () => {
  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col md:flex-row gap-6 p-4 h-auto md:h-[500px]">
      {/* Left side: 40% width, 100% height */}
      <div className="w-full md:w-[40%] h-[300px] md:h-full bg-[var(--color-ink)] rounded-[var(--radius-card)] shadow-lg overflow-hidden group hover:shadow-xl transition-all p-8 flex flex-col justify-between">
        <div>
           <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white text-2xl mb-6">📉</div>
           <h3 className="text-3xl font-bold text-white mb-4 display-whisper">The Old Way</h3>
           <ul className="text-white/70 space-y-4">
             <li>❌ Scattered Google Drives</li>
             <li>❌ Missed important notices</li>
             <li>❌ WhatsApp groups with zero trust</li>
             <li>❌ No centralized directory</li>
           </ul>
        </div>
      </div>
      
      {/* Right side: 60% width, two stacked 50% height items */}
      <div className="w-full md:w-[60%] flex flex-col gap-6 h-[500px] md:h-full">
        <div className="w-full h-1/2 bg-[var(--color-card-bg)] rounded-[var(--radius-card)] shadow-sm border border-[var(--color-lavender-wash)] overflow-hidden group hover:shadow-md transition-all p-8 flex items-center">
          <div>
            <h3 className="text-2xl font-bold text-[var(--color-ink)] mb-2">Verified Ecosystem</h3>
            <p className="text-[var(--color-slate)]">Only students with a valid Jabalpur Engineering College enrollment number can access the platform.</p>
          </div>
        </div>
        <div className="w-full h-1/2 bg-gradient-to-r from-[var(--color-lavender-wash)] to-[var(--color-rose-drift)] rounded-[var(--radius-card)] shadow-sm overflow-hidden group hover:shadow-md transition-all p-8 flex items-center">
          <div>
            <h3 className="text-2xl font-bold text-[var(--color-ink)] mb-2">Everything Organized</h3>
            <p className="text-[var(--color-ink)]/80 font-medium">Find notes by Branch → Semester → Subject. No more endless scrolling to find what you need before an exam.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LayoutTwo;

