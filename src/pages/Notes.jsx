import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/ui/PageHeader';
import FilterChips from '../components/ui/FilterChips';
import Icon from '../components/ui/Icon';
import NoteCard from '../components/shared/NoteCard';
import EmptyState from '../components/ui/EmptyState';
import { NOTES } from '../config/campus';

const BRANCHES = ['All', 'CSE', 'IT', 'EC', 'EE', 'ME'];
const SEMS = ['All', '1', '2', '3', '4', '5', '6'];

/**
 * Notes — the Library. Resources organised as Branch → Semester → Subject.
 * Chip filters keep browsing fast; three-tap flow to a download.
 */
const Notes = () => {
  const [branch, setBranch] = useState('All');
  const [sem, setSem] = useState('All');

  const notes = useMemo(
    () =>
      NOTES.filter(
        (n) =>
          (branch === 'All' || n.branch === branch || n.branch === 'All') &&
          (sem === 'All' || String(n.semester) === sem),
      ),
    [branch, sem],
  );

  return (
    <>
      <PageHeader
        title="Library"
        description="Notes, PYQs and resources — organised by branch and semester."
        figure="FIG.02 / Central Library"
      >
        <Link
          to="/notes/upload"
          className="inline-flex items-center gap-2 bg-[var(--color-brand-green)] text-white px-4 h-11 rounded-full
            text-[14px] font-medium hover:bg-[var(--color-text-primary)] transition-colors"
        >
          <Icon name="upload" size={16} />
          <span className="hidden sm:inline">Upload Notes</span>
          <span className="sm:hidden">Upload</span>
        </Link>
      </PageHeader>

      <div className="space-y-2 mb-5">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--color-text-secondary)]">
            Branch
          </span>
          <FilterChips items={BRANCHES} value={branch} onChange={setBranch} />
        </div>
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--color-text-secondary)]">
            Semester
          </span>
          <FilterChips items={SEMS} value={sem} onChange={setSem} />
        </div>
      </div>

      {notes.length ? (
        <div className="space-y-3 animate-fade-up">
          {notes.map((n) => (
            <NoteCard key={n.id} item={n} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon="library"
          title="Nothing here yet"
          hint="Be the first to upload notes for this branch and semester. Your classmates will thank you."
          actionLabel="Upload Notes"
          to="/notes/upload"
        />
      )}
    </>
  );
};

export default Notes;
