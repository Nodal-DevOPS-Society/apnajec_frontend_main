import React, { useMemo, useState } from 'react';
import PageHeader from '../components/ui/PageHeader';
import FilterChips from '../components/ui/FilterChips';
import AnnouncementCard from '../components/shared/AnnouncementCard';
import EmptyState from '../components/ui/EmptyState';
import { ANNOUNCEMENTS } from '../config/campus';

const CATEGORIES = ['All', 'Placement', 'Examination', 'Events', 'Clubs', 'Academic', 'Scholarships'];

/**
 * Announcements — the Notice Board. A single official feed with pinned notices
 * floated to the top and category chips for quick filtering.
 */
const Announcements = () => {
  const [category, setCategory] = useState('All');

  const items = useMemo(() => {
    const filtered = ANNOUNCEMENTS.filter((a) => category === 'All' || a.category === category);
    // Pinned first, then the rest in feed order.
    return [...filtered].sort((a, b) => Number(b.pinned) - Number(a.pinned));
  }, [category]);

  return (
    <>
      <PageHeader
        title="Notice Board"
        description="Everything official — exams, placements, events and circulars."
        figure="FIG.04 / Academic Block"
      />

      <div className="mb-5 sticky top-[76px] z-20 py-1">
        <FilterChips items={CATEGORIES} value={category} onChange={setCategory} />
      </div>

      {items.length ? (
        <div className="space-y-3 animate-fade-up">
          {items.map((a) => (
            <AnnouncementCard key={a.id} item={a} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon="announcements"
          title="All caught up"
          hint="There are no announcements in this category right now. Check back soon."
        />
      )}
    </>
  );
};

export default Announcements;
