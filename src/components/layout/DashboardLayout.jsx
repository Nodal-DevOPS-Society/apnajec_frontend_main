import React, { useCallback, useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import CampusSidebar from './CampusSidebar';
import BottomNav from './BottomNav';
import TopBar from './TopBar';
import FloatingActionButton from './FloatingActionButton';
import CommandPalette from './CommandPalette';
import NotificationPanel from './NotificationPanel';

/**
 * DashboardLayout — the authenticated shell (the "campus"). Composes the
 * floating desktop sidebar, mobile bottom nav, floating top bar, FAB, and the
 * two global overlays (command palette + notice board). Feature pages render
 * into the <Outlet />.
 *
 * The layout is mobile-first: content is a single scrolling column with a
 * bottom-nav offset; the sidebar and its left margin only appear at lg+.
 */
const DashboardLayout = () => {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const openNotifications = useCallback(() => setNotifOpen(true), []);

  // Global ⌘/Ctrl+K to summon the command palette.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="min-h-screen campus-canvas text-[var(--color-text-primary)] font-sans-body overflow-x-clip">
      <CampusSidebar />

      {/* Content column — offset for the floating sidebar on desktop. */}
      <div className="lg:pl-[100px] transition-[padding] duration-300">
        <TopBar onSearch={openPalette} onNotifications={openNotifications} />

        <main
          id="campus-main"
          className="px-4 lg:px-8 pb-[calc(env(safe-area-inset-bottom)+6rem)] lg:pb-12 max-w-6xl mx-auto"
        >
          <Outlet context={{ openPalette, openNotifications }} />
        </main>
      </div>

      {/* Mobile-only navigation + universal quick action */}
      <BottomNav />
      <FloatingActionButton />

      {/* Global overlays */}
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <NotificationPanel open={notifOpen} onClose={() => setNotifOpen(false)} />
    </div>
  );
};

export default DashboardLayout;
