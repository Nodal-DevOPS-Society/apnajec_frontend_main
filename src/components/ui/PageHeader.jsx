import React from 'react';

/**
 * PageHeader — the editorial banner that opens each feature page. A location
 * name and a one-line description, framed with a mono coordinate tag, so
 * every page feels like a labelled plate in a draughted document.
 */
const PageHeader = ({ title, description, figure, children }) => {
  return (
    <div className="pt-2 pb-5 animate-fade-up">
      {figure && (
        <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--color-text-secondary)] block mb-2">
          {figure}
        </span>
      )}
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-serif-heading text-[32px] md:text-[40px] leading-[1.05] text-[var(--color-text-primary)]">
            {title}
          </h1>
          {description && (
            <p className="text-[15px] text-[var(--color-text-secondary)] mt-1 max-w-xl">{description}</p>
          )}
        </div>
        {children && <div className="shrink-0">{children}</div>}
      </div>
    </div>
  );
};

export default PageHeader;
