# APNAJEC — Project Overview

> Connecting Campus. Empowering Students.
> A private digital ecosystem built exclusively for JEC students.

---

## What Is APNAJEC?

APNAJEC is a closed, verified platform for students of Jabalpur Engineering College (JEC). It replaces the chaos of WhatsApp groups, scattered Google Drives, and outdated notice boards with a single, structured hub.

There are four things a JEC student does every day that are currently broken:
1. Looking for notes or assignments → scattered across drives and DMs
2. Buying or selling something on campus → WhatsApp groups with zero trust
3. Checking if there's an exam, event, or scholarship → multiple sites, frequent misses
4. Knowing who to contact in the college ecosystem → no centralized directory

APNAJEC fixes all four.

---

## Core Features (MVP)

### 1. Student Authentication
Only verified JEC students can access the platform. Students register with their enrollment number, branch, and semester. An admin approves the account manually. No outsiders, no anonymous users.

**Tech:** Clerk for authentication. Admin panel for verification.

### 2. Campus Marketplace
Think OLX but only for JEC campus — and with trust built in, because every seller is a verified student.

Students can list: books, calculators, electronics, cycles, hostel essentials. Buyers can browse, filter by category, and directly contact the seller. No in-app payments in MVP — contact happens off-platform (WhatsApp/phone).

### 3. Announcements Hub
A single feed for everything official: exams, placements, events, club announcements, scholarships. Admins create and pin notices. Students filter and search. No more "did you see the notice?" panic.

### 4. Notes & Resources Repository
Academic resources organized as: **Branch → Semester → Subject → Resource**.

Students upload PDFs, DOCX, PPT, and images. Other students download. Content is moderated to prevent duplicates and inappropriate uploads. In future versions, this becomes an AI-powered study assistant.

---

## User Roles

| Role | Access |
|------|--------|
| **Student** | Browse marketplace, create listings, upload/download notes, view announcements, manage own profile |
| **Admin** | Verify new users, create/pin announcements, remove any content, moderate marketplace and notes |

---

## User Flows

### New Student Onboarding
```
Sign Up (enrollment + branch + semester + docs)
  → Pending admin verification
    → Email approval notification
      → Complete profile
        → Dashboard
```

### Buy Something
```
Dashboard → Marketplace → Filter/Search → Product Detail → Contact Seller
```

### Sell Something
```
Dashboard → "Create Listing" → Fill form → Publish → Listing live
```

### Get Notes
```
Dashboard → Notes → Select Branch → Select Semester → Select Subject → Download
```

### Upload Notes
```
Dashboard → Notes → Upload Resource → Fill metadata → Submit → Visible after moderation
```

### Check Announcements
```
Dashboard → Announcements → Filter by category → Read detail
```

---

## Page Map

### Pages Being Designed
| Page | Route | Description |
|------|-------|-------------|
| Landing | `/` | Public marketing page. Converts visitors to registrations. |
| Dashboard | `/dashboard` | Main hub after login. Widgets for all 4 features. |
| Marketplace | `/marketplace` | Browse, search, filter listings. |
| Notes | `/notes` | Browse, search, upload academic resources. |

### Pages Left for the Other Developer
| Page | Route | Status |
|------|-------|--------|
| Login | `/login` | Stub — structure done |
| Register | `/register` | Stub — structure done |
| Forgot Password | `/forgot-password` | Stub — structure done |
| Product Detail | `/marketplace/:id` | Stub — structure done |
| Create Listing | `/marketplace/create` | Stub — structure done |
| Upload Resource | `/notes/upload` | Stub — structure done |
| Announcements | `/announcements` | Stub — structure done |
| Announcement Detail | `/announcements/:id` | Stub — structure done |
| Profile | `/profile` | Stub — structure done |

---

## Tech Stack

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | React 19 + Vite | Fast, modern, ecosystem |
| Styling | Tailwind CSS v4 | Utility-first, global theme via CSS vars |
| State | Zustand | Lightweight, no boilerplate, simple stores |
| HTTP | Axios | Interceptors for auth tokens, clean API layer |
| Routing | React Router v6 | Industry standard |
| Auth | Clerk | Handles verification flows, admin panel, JWT |
| Frontend Deploy | Vercel | Zero-config for Vite |

---

## Folder Structure

```
src/
├── api/                    # All Axios API calls, grouped by feature
│   ├── axios.js            # Axios instance with auth interceptor
│   ├── auth.js
│   ├── marketplace.js
│   ├── notes.js
│   └── announcements.js
│
├── config/
│   └── theme.js            # ← THE ONE FILE TO CHANGE COLORS
│
├── components/
│   ├── layout/             # Navbar, DashboardLayout (sidebar + shell)
│   ├── ui/                 # Primitive components: Button, Input, Badge, Modal
│   └── shared/             # Feature components: ProductCard, NoteCard, AnnouncementCard
│
├── hooks/                  # Custom React hooks
│
├── pages/
│   ├── Landing.jsx         # Designed
│   ├── Dashboard.jsx       # Designed
│   ├── Marketplace.jsx     # Designed
│   ├── Notes.jsx           # Designed
│   ├── auth/               # Login, Register, ForgotPassword — stubs
│   ├── marketplace/        # ProductDetail, CreateListing — stubs
│   ├── notes/              # UploadResource — stub
│   ├── announcements/      # Announcements, AnnouncementDetail — stubs
│   └── profile/            # Profile — stub
│
├── store/                  # Zustand stores (one per feature)
│   ├── authStore.js
│   ├── marketplaceStore.js
│   ├── notesStore.js
│   └── announcementsStore.js
│
├── utils/                  # Pure utility functions
│
├── App.jsx                 # Router configuration
├── main.jsx                # React root
└── index.css               # Tailwind @theme + global styles
```

---

## State Management (Zustand)

Each feature has its own store. No global God store.

```
authStore         → user, isAuthenticated, login(), logout(), register()
marketplaceStore  → listings, filters, selectedListing, fetchListings(), createListing()
notesStore        → resources, filters, selectedSubject, fetchResources(), uploadResource()
announcementsStore → announcements, filters, fetchAnnouncements()
```

---

## API Layer (Axios)

All API calls go through `src/api/axios.js` — a configured Axios instance that:
- Sets the `BASE_URL` from environment variable
- Attaches the Clerk JWT as `Authorization: Bearer <token>` on every request
- Handles 401 by redirecting to login

Individual files (`auth.js`, `marketplace.js`, etc.) export named functions that call this instance. Pages and stores import from these files, never from axios directly.

---

## Environment Variables

```
VITE_API_BASE_URL=http://localhost:8000/api
VITE_CLERK_PUBLISHABLE_KEY=pk_...
```

Create a `.env` file based on `.env.example` at the project root.

---

## Marketplace — Feature Detail

### Categories
Books · Electronics · Calculators · Cycles · Hostel Items · Accessories · Study Materials · Other

### Listing Fields
Product Name · Description · Price · Category · Images (up to 5) · Condition (New / Good / Fair)

### Buyer Actions
Browse listings · Search · Filter by category / condition / price range · View seller details · Contact seller (off-platform)

### Seller Actions
Create listing · Edit listing · Delete listing · Mark as Sold

---

## Notes Repository — Feature Detail

### Organization
```
Branch → Semester → Subject → Resource
```
Example: Computer Science → Semester 3 → Data Structures → Unit 1 Notes

### Accepted File Types
PDF · DOCX · PPT · Images (JPG, PNG)

### Student Actions
Upload resource (with branch/semester/subject metadata) · Download resource · Search · Filter by branch / semester / subject / type

### Moderation
Report inappropriate content · Admin can remove resources

---

## Announcements — Feature Detail

### Categories
Academic · Examination · Placement · Events · Clubs · Scholarships · Circulars

### Student Actions
View feed · Search · Filter by category

### Admin Actions
Create · Edit · Delete · Pin important notices (shown at top of feed)

---

## Future Scope (Not in MVP)

- Push notifications for announcements
- Online payments for marketplace
- Delivery tracking / escrow system
- AI search and RAG for notes (ask questions about uploaded PDFs)
- Personalized announcement feeds
- Resource ratings
- Mobile app
