import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';

/**
 * ComingSoon — a graceful in-shell placeholder for the routes owned by the
 * other developer (detail pages, create/upload flows). Keeps the student
 * inside the campus instead of bouncing them to the marketing site.
 */
const ComingSoon = ({ title = 'Coming Soon' }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <>
      <PageHeader title={title} figure={`ROUTE ${pathname}`} />
      <EmptyState
        icon="spark"
        title="This flow is being built"
        hint="This screen isn't ready yet. It's part of the next milestone — check back soon."
        actionLabel="Back to Campus Hub"
        onAction={() => navigate('/dashboard')}
      />
    </>
  );
};

export default ComingSoon;
