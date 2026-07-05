import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../ui/Icon';
import { useBodyScrollLock, useEscapeKey } from '../../hooks/useUI';
import {
  NAV_ITEMS,
  QUICK_ACTIONS,
  ANNOUNCEMENTS,
  LISTINGS,
  NOTES,
} from '../../config/campus';

/**
 * CommandPalette — the campus-wide spotlight. Opens on Ctrl/⌘+K (or a tap on
 * the search bar) and searches every corner of the platform: destinations,
 * commands, notes, marketplace, and notices. Raycast-style keyboard driven.
 *
 * The searchable inner panel only mounts while open, so it always starts with
 * fresh state (no reset-on-open effects) and focuses on mount.
 */

// Flatten everything searchable into one indexed list (computed once).
function buildIndex() {
  const idx = [];
  NAV_ITEMS.forEach((n) =>
    idx.push({ id: `nav-${n.id}`, group: 'Go to', label: n.label, icon: n.icon, to: n.to }),
  );
  QUICK_ACTIONS.forEach(
    (a) => !a.soon && idx.push({ id: `act-${a.id}`, group: 'Actions', label: a.label, icon: a.icon, to: a.to }),
  );
  NOTES.forEach((n) =>
    idx.push({ id: `note-${n.id}`, group: 'Notes', label: n.title, sub: n.subject, icon: 'file', to: `/notes/${n.id}` }),
  );
  LISTINGS.forEach((m) =>
    idx.push({ id: `mkt-${m.id}`, group: 'Marketplace', label: m.title, sub: `₹${m.price}`, icon: 'tag', to: `/marketplace/${m.id}` }),
  );
  ANNOUNCEMENTS.forEach((a) =>
    idx.push({ id: `ann-${a.id}`, group: 'Notices', label: a.title, sub: a.category, icon: 'announcements', to: `/announcements/${a.id}` }),
  );
  return idx;
}

const INDEX = buildIndex();

const CommandPalette = ({ open, onClose }) => {
  useBodyScrollLock(open);
  useEscapeKey(open, onClose);
  if (!open) return null;
  return <PalettePanel onClose={onClose} />;
};

/** The interactive panel — mounts fresh each time the palette opens. */
const PalettePanel = ({ onClose }) => {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);

  // Focus the input on mount (syncing an external DOM node — safe in effect).
  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 40);
    return () => clearTimeout(t);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? INDEX.filter((i) => `${i.label} ${i.sub || ''} ${i.group}`.toLowerCase().includes(q))
      : INDEX.filter((i) => i.group === 'Go to' || i.group === 'Actions');
    return list.slice(0, 8);
  }, [query]);

  // Clamp the highlighted row during render so it always stays in range,
  // even as the result set shrinks — no setState-in-effect required.
  const activeIndex = results.length ? Math.min(active, results.length - 1) : 0;

  const go = (item) => {
    if (!item) return;
    onClose();
    navigate(item.to);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive(Math.min(activeIndex + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive(Math.max(activeIndex - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      go(results[activeIndex]);
    }
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center p-4 pt-[12vh]">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-overlay-in" onClick={onClose} />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Campus command palette"
        className="relative w-full max-w-xl bg-[var(--color-surface)] border border-[var(--border-medium)]
          rounded-[24px] shadow-[var(--shadow-3)] overflow-hidden animate-pop-in"
      >
        {/* Search input */}
        <div className="flex items-center gap-3 px-4 border-b border-[var(--border-soft)]">
          <Icon name="search" size={20} className="text-[var(--color-text-secondary)]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Search notes, marketplace, notices, commands…"
            className="flex-1 py-4 bg-transparent outline-none text-[16px] text-[var(--color-text-primary)]
              placeholder:text-[var(--color-text-secondary)]"
          />
          <kbd className="font-mono-tech text-[10px] text-[var(--color-text-secondary)] bg-[var(--color-bg)]
            border border-[var(--border-soft)] rounded px-1.5 py-0.5">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-[52vh] overflow-y-auto no-scrollbar py-2">
          {results.length === 0 && (
            <div className="px-4 py-10 text-center text-[14px] text-[var(--color-text-secondary)]">
              Nothing matches “{query}”.
            </div>
          )}

          {results.map((item, i) => {
            const showGroup = i === 0 || results[i - 1].group !== item.group;
            const isActive = activeIndex === i;
            return (
              <React.Fragment key={item.id}>
                {showGroup && (
                  <div className="px-4 pt-3 pb-1 font-mono-tech text-[10px] uppercase tracking-widest text-[var(--color-text-secondary)]">
                    {item.group}
                  </div>
                )}
                <button
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(item)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                    isActive ? 'bg-[var(--color-brand-green)]/[0.08]' : ''
                  }`}
                >
                  <span
                    className={`w-8 h-8 shrink-0 rounded-lg grid place-items-center ${
                      isActive
                        ? 'bg-[var(--color-brand-green)] text-white'
                        : 'bg-[var(--color-bg)] text-[var(--color-brand-green)]'
                    }`}
                  >
                    <Icon name={item.icon} size={16} />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-[14px] text-[var(--color-text-primary)] truncate">{item.label}</span>
                    {item.sub && (
                      <span className="block text-[12px] text-[var(--color-text-secondary)] truncate">{item.sub}</span>
                    )}
                  </span>
                  {isActive && <Icon name="arrowRight" size={15} className="text-[var(--color-text-secondary)]" />}
                </button>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
