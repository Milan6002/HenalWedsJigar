# EVERAFTER — Wedding Invitation Website

A single-couple, mobile-first Indian wedding invitation website built with **React**, **Vite**, **Supabase**, and designed for deployment on **Cloudflare Pages**.

Features a public invitation with bilingual support (English & Gujarati), live countdown in Asia/Kolkata timezone, ceremony timeline, venue directions, responsive photo gallery with accessible lightbox, spam-protected RSVP submission, background music player, add-to-calendar actions (.ics download and Google Calendar), and a protected content-management administration portal with RSVP CSV export.

---

## 1. Quick Start (Local Development)

### Prerequisites
- Node.js 20.19+ or 22.12+
- npm

### Run Locally
```bash
# 1. Install dependencies
npm install

# 2. Start Vite development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

> **Local Demo Mode:** If Supabase credentials are not yet configured in `.env.local`, EverAfter automatically runs in **Local Demo Mode**. All features (public invitation, admin login, content editing, event scheduling, gallery management, and RSVP submissions) function using browser storage with sample placeholder data.

---

## 2. Supabase Backend Setup

To connect live PostgreSQL database storage, Supabase Auth, and image storage:

### Step 2.1: Create a Supabase Project
1. Log in to [Supabase](https://supabase.com/) (free tier).
2. Create a new project (e.g., `everafter-wedding`).
3. Note your **Project URL** and **anon/public API key** from **Project Settings → API**.

### Step 2.2: Apply Database Schema & RLS Policies
1. In the Supabase Dashboard, open the **SQL Editor**.
2. Open the file `supabase/migrations/20261123000000_init_schema.sql` from this repository.
3. Paste the contents into the SQL Editor and click **Run**.
   - This creates `wedding_content`, `wedding_events`, `gallery_photos`, `rsvps`, and `admin_profile` tables.
   - It enables **Row Level Security (RLS)** on all tables, granting anonymous visitors read-only access to published content, insert-only access to RSVPs, and restricts all management/read operations on RSVPs to authenticated administrators.
   - It creates the `wedding-gallery` storage bucket with public read and authenticated admin upload/delete policies.
4. *(Optional)* To populate sample data, run `supabase/seed.sql` in the SQL Editor.

### Step 2.3: Create an Administrator User
1. Go to **Authentication → Users** in your Supabase dashboard.
2. Click **Add User → Create User**.
3. Enter your administrator email and a secure password.
4. Uncheck "Auto Confirm User" or ensure email is confirmed so you can sign in directly.

### Step 2.4: Configure Environment Variables
Create a file named `.env.local` in the project root (copied from `.env.example`):

```bash
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

> **Security Note:** Never expose `SUPABASE_SERVICE_ROLE_KEY` in Vite environment variables or browser code. Only the anon/publishable key is used.

---

## 3. Cloudflare Pages Deployment (Free Tier)

This application is optimized for zero-cost static hosting on **Cloudflare Pages**.

### Step 3.1: Build Configuration
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Root directory:** `/`

### Step 3.2: SPA Routing Fallback
Client-side routes (such as `/admin`, `/admin/login`, `/admin/events`) require single-page app fallback. This project includes `public/_redirects` which automatically configures Cloudflare Pages:
```
/*    /index.html   200
```

### Step 3.3: Production Environment Variables
In your Cloudflare Pages project dashboard:
1. Navigate to **Settings → Environment variables**.
2. Add:
   - `VITE_SUPABASE_URL`: Your Supabase project URL.
   - `VITE_SUPABASE_ANON_KEY`: Your Supabase anon/publishable key.
3. Trigger a deployment.

---

## 4. Protected Admin Portal

Access the administration portal at `/admin/login`.

- **Dashboard (`/admin`):** Real-time RSVP metrics (total submissions, accepts, declines, expected attending guest headcount), publication status, and quick links.
- **Content & Details (`/admin/content`):** Edit couple names, monogram initials, hero titles, wedding date/time, timezone (Asia/Kolkata default), venue address, Google Maps link, and contact details.
- **Ceremony Events (`/admin/events`):** Add, update, delete, reorder (Mandap Muhurat, Haldi, Sangeet, Wedding, Reception), and toggle visibility.
- **Photo Gallery (`/admin/gallery`):** Upload photos (JPEG/PNG/WebP up to 5 MB per image) or provide web image URLs, set captions, alt text, and reorder photos.
- **Guest RSVPs (`/admin/rsvps`):** Search guest names, filter by attendance, view messages, and **Export to CSV**.
- **Settings (`/admin/settings`):** Toggle Draft/Published status, configure background music MP3 stream, and view Supabase connection status.

---

## 5. Owner Information Checklist Before Publishing

Before sharing the live invitation URL with guests, please ensure the following details are customized in the Admin Portal:

- [ ] **Couple Names:** Verify spelling of couple names and monogram initials (e.g., `R & A`).
- [ ] **Ceremony Schedule:** Verify function dates, start/end times, venues, and descriptions.
- [ ] **Venue & Map Links:** Test the Google Maps directions link on both mobile and desktop.
- [ ] **Photographs:** Replace demo Unsplash placeholder photos with authorized couple photographs in the Gallery Manager.
- [ ] **Contact Details:** Set host phone number and email address for guest inquiries.
- [ ] **Background Music:** Provide a licensed/royalty-free gentle instrumental MP3 link or disable the music toggle in Settings.
- [ ] **Publication Status:** Once verified, switch publication status from Draft to **Published** in `/admin/settings`.
