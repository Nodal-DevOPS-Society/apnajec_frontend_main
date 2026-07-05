import React from 'react';
import { useOutletContext } from 'react-router-dom';

import GreetingHero from '../components/shared/GreetingHero';
import QuickActionButton from '../components/shared/QuickActionButton';
import AnnouncementCard from '../components/shared/AnnouncementCard';
import MarketplaceCard from '../components/shared/MarketplaceCard';
import NoteCard from '../components/shared/NoteCard';
import EventCard from '../components/shared/EventCard';
import ActivityTimeline from '../components/shared/ActivityTimeline';
import CampusMap from '../components/shared/CampusMap';
import FloatingWidgets from '../components/shared/FloatingWidgets';
import SectionHeader from '../components/ui/SectionHeader';

import {
  STUDENT,
  TODAY_SUMMARY,
  QUICK_ACTIONS,
  ANNOUNCEMENTS,
  LISTINGS,
  NOTES,
  EVENTS,
  ACTIVITY,
} from '../config/campus';

/**
 * Dashboard — "My Campus Today". A mobile-first, lightweight home built from
 * small modules that preview each feature (three items, then "View all") so a
 * student sees everything that matters without endless scrolling. On desktop
 * a right rail carries the always-alive activity timeline, campus map, and
 * glanceable widgets.
 */
const Dashboard = () => {
  // The FAB already covers quick actions on mobile; the palette lives in the shell.
  useOutletContext?.();

  // Small helper to stagger each module's entrance.
  const module = (i) => ({
    className: 'animate-fade-up',
    style: { animationDelay: `${i * 70}ms` },
  });

  return (
    <div className="lg:grid lg:grid-cols-[1fr_320px] lg:gap-8 pt-2">
      {/* ---- Primary column ---- */}
      <div className="space-y-8">
        <GreetingHero student={STUDENT} summary={TODAY_SUMMARY} />

        {/* Quick actions */}
        <section {...module(1)}>
          <SectionHeader title="Quick Actions" index="01" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {QUICK_ACTIONS.map((a) => (
              <QuickActionButton key={a.id} action={a} />
            ))}
          </div>
        </section>

        {/* Announcements */}
        <section {...module(2)}>
          <SectionHeader title="Notice Board" index="02" subtitle="Latest from around campus" to="/announcements" />
          <div className="space-y-3">
            {ANNOUNCEMENTS.slice(0, 3).map((a) => (
              <AnnouncementCard key={a.id} item={a} compact />
            ))}
          </div>
        </section>

        {/* Marketplace */}
        <section {...module(3)}>
          <SectionHeader title="Marketplace" index="03" subtitle="Trusted campus listings" to="/marketplace" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {LISTINGS.slice(0, 3).map((m) => (
              <MarketplaceCard key={m.id} item={m} />
            ))}
          </div>
        </section>

        {/* Recently uploaded notes */}
        <section {...module(4)}>
          <SectionHeader title="Library" index="04" subtitle="Recently uploaded notes" to="/notes" />
          <div className="space-y-3">
            {NOTES.slice(0, 3).map((n) => (
              <NoteCard key={n.id} item={n} />
            ))}
          </div>
        </section>

        {/* Upcoming events */}
        <section {...module(5)}>
          <SectionHeader title="Upcoming" index="05" subtitle="Events & deadlines" to="/announcements" />
          <div className="space-y-3">
            {EVENTS.slice(0, 3).map((e) => (
              <EventCard key={e.id} item={e} />
            ))}
          </div>
        </section>

        {/* Activity timeline surfaces on mobile at the end (right rail on desktop). */}
        <section className="lg:hidden" {...module(6)}>
          <SectionHeader title="Campus Today" index="06" subtitle="What's happening right now" />
          <div className="bg-[var(--color-surface)] border border-[var(--border-medium)] rounded-[var(--radius-card)] p-4 shadow-[var(--shadow-1)]">
            <ActivityTimeline items={ACTIVITY} />
          </div>
        </section>
      </div>

      {/* ---- Right rail (desktop) ---- */}
      <aside className="hidden lg:block space-y-6">
        <div className="sticky top-24 space-y-6">
          <FloatingWidgets />
          <CampusMap />
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)] animate-pulse" />
              <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--color-text-secondary)]">
                Campus Activity · Live
              </span>
            </div>
            <div className="bg-[var(--color-surface)] border border-[var(--border-medium)] rounded-[var(--radius-card)] p-4 shadow-[var(--shadow-1)]">
              <ActivityTimeline items={ACTIVITY} />
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default Dashboard;
