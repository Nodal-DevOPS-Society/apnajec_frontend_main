import React, { useState } from 'react';
import Icon from '../ui/Icon';
import BottomSheet from '../ui/BottomSheet';
import QuickActionButton from '../shared/QuickActionButton';
import { QUICK_ACTIONS } from '../../config/campus';

/**
 * FloatingActionButton — the fastest path to the common creation flows
 * (upload notes, sell an item, ask a senior). Tapping it opens a bottom
 * sheet of large, thumb-friendly action rows. It rotates into a close icon
 * while open. Positioned above the mobile bottom nav.
 */
const FloatingActionButton = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close quick actions' : 'Open quick actions'}
        aria-expanded={open}
        className="fixed z-[65] right-4 lg:right-8 bottom-[calc(env(safe-area-inset-bottom)+5.5rem)] lg:bottom-8
          w-14 h-14 rounded-full bg-[var(--color-brand-green)] text-white grid place-items-center
          shadow-[var(--shadow-3)] hover:bg-[var(--color-text-primary)] hover:-translate-y-0.5
          active:translate-y-0 transition-all duration-200"
      >
        <Icon
          name="plus"
          size={26}
          className={`transition-transform duration-300 ${open ? 'rotate-45' : ''}`}
        />
      </button>

      <BottomSheet open={open} onClose={() => setOpen(false)} title="Quick Actions">
        <p className="text-[13px] text-[var(--color-text-secondary)] -mt-1 mb-4">
          What would you like to do?
        </p>
        <div className="flex flex-col gap-2">
          {QUICK_ACTIONS.map((action) => (
            <QuickActionButton
              key={action.id}
              action={action}
              layout="row"
              onClick={() => setOpen(false)}
            />
          ))}
        </div>
      </BottomSheet>
    </>
  );
};

export default FloatingActionButton;
