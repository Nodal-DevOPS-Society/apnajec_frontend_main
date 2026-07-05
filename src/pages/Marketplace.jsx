import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/ui/PageHeader';
import FilterChips from '../components/ui/FilterChips';
import BottomSheet from '../components/ui/BottomSheet';
import Icon from '../components/ui/Icon';
import MarketplaceCard from '../components/shared/MarketplaceCard';
import EmptyState from '../components/ui/EmptyState';
import { LISTINGS, MARKETPLACE_FILTERS } from '../config/campus';

/**
 * Marketplace — browse trusted campus listings. Category chips scroll
 * horizontally; deeper filters (condition, price) live in a bottom sheet so
 * they never eat permanent screen space.
 */
const Marketplace = () => {
  const [category, setCategory] = useState('All');
  const [condition, setCondition] = useState('Any');
  const [sheetOpen, setSheetOpen] = useState(false);

  const listings = useMemo(() => {
    return LISTINGS.filter(
      (l) =>
        (category === 'All' || l.category === category) &&
        (condition === 'Any' || l.condition === condition),
    );
  }, [category, condition]);

  return (
    <>
      <PageHeader
        title="Marketplace"
        description="Browse trusted listings from verified JEC students."
        figure="FIG.03 / Student Center"
      >
        <Link
          to="/marketplace/create"
          className="inline-flex items-center gap-2 bg-[var(--color-brand-green)] text-white px-4 h-11 rounded-full
            text-[14px] font-medium hover:bg-[var(--color-text-primary)] transition-colors"
        >
          <Icon name="tag" size={16} />
          <span className="hidden sm:inline">Sell an Item</span>
          <span className="sm:hidden">Sell</span>
        </Link>
      </PageHeader>

      {/* Filter rail */}
      <div className="flex items-center gap-2 mb-5 sticky top-[76px] z-20 py-1">
        <FilterChips items={MARKETPLACE_FILTERS} value={category} onChange={setCategory} className="flex-1" />
        <button
          onClick={() => setSheetOpen(true)}
          aria-label="More filters"
          className="shrink-0 w-10 h-10 rounded-full grid place-items-center bg-[var(--color-surface)]
            border border-[var(--border-medium)] text-[var(--color-text-secondary)] hover:text-[var(--color-brand-green)]
            hover:border-[var(--color-brand-green)] transition-colors shadow-[var(--shadow-1)]"
        >
          <Icon name="filter" size={18} />
        </button>
      </div>

      {listings.length ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 animate-fade-up">
          {listings.map((m) => (
            <MarketplaceCard key={m.id} item={m} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon="marketplace"
          title="Nothing here yet"
          hint="No listings match these filters. Try widening your search or list something of your own."
          actionLabel="Sell an Item"
          to="/marketplace/create"
        />
      )}

      {/* Advanced filters */}
      <BottomSheet open={sheetOpen} onClose={() => setSheetOpen(false)} title="Filters">
        <p className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--color-text-secondary)] mb-2">
          Condition
        </p>
        <FilterChips
          items={['Any', 'New', 'Good', 'Fair']}
          value={condition}
          onChange={setCondition}
          className="mb-2"
        />
        <button
          onClick={() => setSheetOpen(false)}
          className="mt-4 w-full h-12 rounded-full bg-[var(--color-brand-green)] text-white font-medium
            hover:bg-[var(--color-text-primary)] transition-colors"
        >
          Show {listings.length} results
        </button>
      </BottomSheet>
    </>
  );
};

export default Marketplace;
