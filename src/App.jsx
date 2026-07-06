import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Landing from './pages/Landing';
import DashboardLayout from './components/layout/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Marketplace from './pages/Marketplace';
import Notes from './pages/Notes';
import Announcements from './pages/Announcements';
import Profile from './pages/Profile';
import ComingSoon from './pages/ComingSoon';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

import './App.css';

/**
 * App — top-level router.
 *
 *   /            → public landing page
 *   /dashboard   → the authenticated "Campus Hub" shell (DashboardLayout)
 *   nested       → feature pages render inside the shell via <Outlet />
 *
 * Auth-gating (Clerk) will wrap the DashboardLayout route once the backend
 * lands; the layout and pages below are already structured for it.
 */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />

        {/* Auth — public login & registration pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/profile" element={<Profile />} />

          {/* Stubs owned by the other developer — kept inside the shell so
              tapping a card never kicks the student back to the landing page. */}
          <Route path="/marketplace/create" element={<ComingSoon title="Sell an Item" />} />
          <Route path="/marketplace/:id" element={<ComingSoon title="Listing" />} />
          <Route path="/notes/upload" element={<ComingSoon title="Upload Notes" />} />
          <Route path="/notes/:id" element={<ComingSoon title="Resource" />} />
          <Route path="/announcements/:id" element={<ComingSoon title="Announcement" />} />
          <Route path="/community" element={<ComingSoon title="Community" />} />
          <Route path="/scan" element={<ComingSoon title="Scan QR" />} />
          <Route path="/settings" element={<Navigate to="/profile" replace />} />
        </Route>

        {/* Unknown paths fall back to the landing page. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
