/**
 * campus.js — the single source of truth for the Campus Hub's navigation
 * and the demo data that fills the dashboard. Everything is named after a
 * physical campus location so the product feels like a place, not an app.
 *
 * When the API layer lands, only the mock arrays below get replaced; the
 * navigation and component contracts stay identical.
 */

// ---- Primary navigation ("campus locations") ----------------------------
// `primary` items appear in the mobile bottom bar (max 5) and desktop sidebar.
export const NAV_ITEMS = [
  {
    id: 'home',
    label: 'Campus Hub',
    short: 'Home',
    icon: 'home',
    to: '/dashboard',
    blurb: 'Your day at a glance',
    stat: 'Today',
  },
  {
    id: 'notes',
    label: 'Library',
    short: 'Notes',
    icon: 'library',
    to: '/notes',
    blurb: 'Notes & resources',
    stat: '312 resources',
  },
  {
    id: 'marketplace',
    label: 'Marketplace',
    short: 'Market',
    icon: 'marketplace',
    to: '/marketplace',
    blurb: 'Buy & sell on campus',
    stat: '48 listings',
  },
  {
    id: 'announcements',
    label: 'Notice Board',
    short: 'Notices',
    icon: 'announcements',
    to: '/announcements',
    blurb: 'Everything official',
    stat: '2 new',
  },
  {
    id: 'profile',
    label: 'Student ID',
    short: 'Profile',
    icon: 'community',
    to: '/profile',
    blurb: 'Your campus identity',
    stat: 'Level 3',
  },
];

// Secondary destinations — desktop sidebar only, below a divider.
export const NAV_SECONDARY = [
  { id: 'settings', label: 'Settings', short: 'Settings', icon: 'settings', to: '/settings' },
];

// ---- Quick actions (FAB + dashboard tiles) -------------------------------
export const QUICK_ACTIONS = [
  { id: 'upload-notes', label: 'Upload Notes', icon: 'upload', to: '/notes/upload', tone: 'green' },
  { id: 'sell-item', label: 'Sell an Item', icon: 'tag', to: '/marketplace/create', tone: 'bronze' },
  { id: 'ask', label: 'Ask a Senior', icon: 'chat', to: '/community', tone: 'sand' },
  { id: 'scan', label: 'Scan QR', icon: 'qr', to: '/scan', tone: 'muted', soon: true },
];

// ---- Demo student --------------------------------------------------------
export const STUDENT = {
  name: 'Garvit Dayal',
  firstName: 'Garvit',
  branch: 'Information Technology',
  branchShort: 'IT',
  semester: 3,
  enrollment: '0208IT221045',
  verified: true,
  level: 3,
  contributorTitle: 'Contributor',
  notesUploaded: 32,
  initials: 'GD',
};

// ---- Contextual greeting summary ----------------------------------------
export const TODAY_SUMMARY = [
  { id: 't1', icon: 'announcements', text: '2 new announcements', to: '/announcements' },
  { id: 't2', icon: 'marketplace', text: '1 marketplace reply waiting', to: '/marketplace' },
  { id: 't3', icon: 'library', text: '3 new notes uploaded', to: '/notes' },
  { id: 't4', icon: 'calendar', text: 'Placement drive tomorrow', to: '/announcements' },
];

// ---- Announcements -------------------------------------------------------
export const ANNOUNCEMENTS = [
  {
    id: 'a1',
    title: 'TCS NQT Placement Drive — Registration Open',
    category: 'Placement',
    body: 'Eligible students of B.Tech 2026 batch must register on the T&P portal before Friday 5 PM.',
    pinned: true,
    time: '2h ago',
  },
  {
    id: 'a2',
    title: 'Mid-Semester Exam Datesheet Released',
    category: 'Examination',
    body: 'The datesheet for the odd-semester mid-term examinations is now available on the notice board.',
    pinned: false,
    time: '5h ago',
  },
  {
    id: 'a3',
    title: 'Coding Club — Weekly Hackathon Saturday',
    category: 'Clubs',
    body: 'Join the 6-hour build sprint in the CSE lab. Teams of up to 3. Snacks provided.',
    pinned: false,
    time: '1d ago',
  },
];

// ---- Marketplace listings ------------------------------------------------
export const LISTINGS = [
  {
    id: 'm1',
    title: 'Casio FX-991EX Calculator',
    price: 700,
    category: 'Calculators',
    condition: 'Good',
    seller: 'Aditya · EE 3rd Yr',
    tone: 'sand',
  },
  {
    id: 'm2',
    title: 'Engineering Graphics Drafter',
    price: 350,
    category: 'Books',
    condition: 'Fair',
    seller: 'Priya · IT 2nd Yr',
    tone: 'bronze',
  },
  {
    id: 'm3',
    title: 'Firefly Hybrid Cycle',
    price: 4200,
    category: 'Cycles',
    condition: 'Good',
    seller: 'Rohan · ME 4th Yr',
    tone: 'green',
  },
];

export const MARKETPLACE_FILTERS = [
  'All', 'Books', 'Electronics', 'Calculators', 'Cycles', 'Hostel Items', 'Accessories',
];

// ---- Notes / resources ---------------------------------------------------
export const NOTES = [
  {
    id: 'n1',
    title: 'Data Structures — Unit 1: Arrays & Linked Lists',
    subject: 'Data Structures',
    branch: 'CSE',
    semester: 3,
    type: 'PDF',
    size: '2.4 MB',
    uploader: 'Prof. Sharma',
    downloads: 148,
  },
  {
    id: 'n2',
    title: 'Digital Electronics — Full Handwritten Notes',
    subject: 'Digital Electronics',
    branch: 'EC',
    semester: 3,
    type: 'PDF',
    size: '5.1 MB',
    uploader: 'Ananya',
    downloads: 92,
  },
  {
    id: 'n3',
    title: 'Engineering Mathematics III — Solved PYQs',
    subject: 'Mathematics III',
    branch: 'All',
    semester: 3,
    type: 'DOCX',
    size: '1.2 MB',
    uploader: 'Kunal',
    downloads: 210,
  },
];

// ---- Upcoming events -----------------------------------------------------
export const EVENTS = [
  { id: 'e1', title: 'TCS NQT Placement Drive', day: '06', month: 'JUL', time: '9:00 AM', place: 'Seminar Hall' },
  { id: 'e2', title: 'Coding Club Hackathon', day: '08', month: 'JUL', time: '2:00 PM', place: 'CSE Lab 3' },
  { id: 'e3', title: 'Cultural Fest — Aayaam', day: '14', month: 'JUL', time: 'All day', place: 'Main Ground' },
];

// ---- Campus activity timeline (the "living" feed) ------------------------
export const ACTIVITY = [
  { id: 'ac1', time: '9:00 AM', icon: 'library', text: 'Prof. Sharma uploaded Data Structures notes', tone: 'green' },
  { id: 'ac2', time: '11:20 AM', icon: 'marketplace', text: 'Aditya listed a Casio FX-991EX calculator', tone: 'bronze' },
  { id: 'ac3', time: '2:10 PM', icon: 'announcements', text: 'T&P posted the TCS placement announcement', tone: 'amber' },
  { id: 'ac4', time: '5:00 PM', icon: 'calendar', text: 'Coding Club scheduled the Saturday hackathon', tone: 'green' },
];

// ---- Notifications (notice-board panel) ----------------------------------
export const NOTIFICATIONS = [
  { id: 'no1', icon: 'announcements', title: 'Placement drive tomorrow', meta: 'T&P Cell · 2h ago', unread: true },
  { id: 'no2', icon: 'marketplace', title: 'Aditya replied to your enquiry', meta: 'Marketplace · 3h ago', unread: true },
  { id: 'no3', icon: 'library', title: '3 new notes in Data Structures', meta: 'Library · 5h ago', unread: false },
  { id: 'no4', icon: 'verified', title: 'Your profile was verified', meta: 'Admin · 1d ago', unread: false },
];

// ---- Floating widgets ----------------------------------------------------
export const WIDGETS = {
  weather: { city: 'Jabalpur', temp: 31, condition: 'Clear' },
  semester: STUDENT.semester,
  pendingUploads: 2,
};
