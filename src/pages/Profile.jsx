import React from 'react';
import PageHeader from '../components/ui/PageHeader';
import ProfileCard from '../components/shared/ProfileCard';
import StatisticCard from '../components/shared/StatisticCard';
import SectionHeader from '../components/ui/SectionHeader';
import ActivityTimeline from '../components/shared/ActivityTimeline';
import { STUDENT, ACTIVITY } from '../config/campus';

/**
 * Profile — the student's campus identity. Leads with the Student ID card,
 * then contribution stats and a personal activity thread.
 */
const Profile = () => {
  return (
    <>
      <PageHeader title="Student ID" description="Your verified campus identity." figure="FIG.05 / Records" />

      <div className="lg:grid lg:grid-cols-[1fr_1fr] lg:gap-8 space-y-6 lg:space-y-0">
        <div className="space-y-6">
          <div className="animate-fade-up">
            <ProfileCard student={STUDENT} />
          </div>

          <div className="grid grid-cols-2 gap-3 animate-fade-up" style={{ animationDelay: '80ms' }}>
            <StatisticCard icon="upload" value={STUDENT.notesUploaded} hint="Notes uploaded" />
            <StatisticCard icon="download" value="1.2k" hint="Total downloads" tone="bronze" />
            <StatisticCard icon="tag" value="3" hint="Active listings" tone="bronze" />
            <StatisticCard icon="spark" value={`Lvl ${STUDENT.level}`} hint={STUDENT.contributorTitle} />
          </div>
        </div>

        <div className="animate-fade-up" style={{ animationDelay: '120ms' }}>
          <SectionHeader title="Your Activity" index="01" />
          <div className="bg-[var(--color-surface)] border border-[var(--border-medium)] rounded-[var(--radius-card)] p-4 shadow-[var(--shadow-1)]">
            <ActivityTimeline items={ACTIVITY} />
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
