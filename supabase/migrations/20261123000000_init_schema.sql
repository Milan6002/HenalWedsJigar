-- ==============================================================================
-- EverAfter Wedding Invitation - Initial Database Schema & RLS Policies
-- Migration: 20261123000000_init_schema.sql
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. WEDDING CONTENT (Singleton Configuration Table)
CREATE TABLE IF NOT EXISTS public.wedding_content (
    id UUID PRIMARY KEY DEFAULT '00000000-0000-0000-0000-000000000001'::uuid,
    couple_name_1 TEXT NOT NULL DEFAULT 'Riya',
    couple_name_2 TEXT NOT NULL DEFAULT 'Aarav',
    initials TEXT NOT NULL DEFAULT 'R & A',
    hero_title TEXT DEFAULT 'Together with our families',
    hero_subtitle TEXT DEFAULT 'invite you to celebrate the beginning of their forever',
    invitation_text TEXT DEFAULT 'A DAY TO REMEMBER · A LOVE TO CELEBRATE',
    story_heading TEXT DEFAULT 'Two hearts, one beautiful journey.',
    story_text TEXT DEFAULT 'Some moments become memories, and some people become home. We found both in each other, and now we cannot wait to celebrate this new chapter surrounded by the people we love most.',
    family_line TEXT DEFAULT 'With love & blessings from our families',
    wedding_at TIMESTAMPTZ NOT NULL DEFAULT '2027-02-14T18:30:00+05:30',
    timezone TEXT NOT NULL DEFAULT 'Asia/Kolkata',
    venue_name TEXT NOT NULL DEFAULT 'The Royal Garden Palace',
    venue_address TEXT NOT NULL DEFAULT 'SG Highway, Ahmedabad, Gujarat 380054, India',
    directions_url TEXT DEFAULT 'https://maps.google.com/?q=SG+Highway+Ahmedabad',
    contact_email TEXT DEFAULT 'wedding@example.com',
    contact_phone TEXT DEFAULT '+91 98765 43210',
    footer_text TEXT DEFAULT 'MADE WITH LOVE · FOREVER & ALWAYS',
    music_url TEXT DEFAULT 'https://assets.mixkit.co/music/preview/mixkit-serene-view-443.mp3',
    enable_music BOOLEAN NOT NULL DEFAULT true,
    is_published BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. WEDDING CEREMONY EVENTS
CREATE TABLE IF NOT EXISTS public.wedding_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    event_date DATE NOT NULL,
    start_time TEXT NOT NULL,
    end_time TEXT,
    venue_name TEXT,
    venue_address TEXT,
    directions_url TEXT,
    icon_name TEXT DEFAULT 'Heart',
    display_order INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. GALLERY PHOTOS
CREATE TABLE IF NOT EXISTS public.gallery_photos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    storage_path TEXT,
    public_url TEXT NOT NULL,
    caption TEXT,
    alt_text TEXT DEFAULT 'Wedding photograph memory',
    display_order INTEGER NOT NULL DEFAULT 0,
    is_visible BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. RSVPS (Guest Responses)
CREATE TABLE IF NOT EXISTS public.rsvps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    guest_name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    attendance TEXT NOT NULL CHECK (attendance IN ('joyfully-accept', 'regretfully-decline', 'accepted', 'declined')),
    guest_count INTEGER NOT NULL DEFAULT 1 CHECK (guest_count >= 0),
    message TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT rsvp_has_contact CHECK (
        (email IS NOT NULL AND length(trim(email)) > 0) OR
        (phone IS NOT NULL AND length(trim(phone)) > 0)
    )
);

-- 6. ADMIN PROFILE (Optional Allow-list link to auth.users)
CREATE TABLE IF NOT EXISTS public.admin_profile (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    display_name TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. INDEXES FOR PERFORMANCE
CREATE INDEX IF NOT EXISTS idx_events_order_date ON public.wedding_events (event_date, display_order);
CREATE INDEX IF NOT EXISTS idx_gallery_order ON public.gallery_photos (display_order);
CREATE INDEX IF NOT EXISTS idx_rsvps_created_at ON public.rsvps (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_rsvps_guest_name ON public.rsvps (guest_name);
CREATE INDEX IF NOT EXISTS idx_rsvps_attendance ON public.rsvps (attendance);

-- 8. ROW LEVEL SECURITY (RLS)
ALTER TABLE public.wedding_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wedding_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rsvps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_profile ENABLE ROW LEVEL SECURITY;

-- 8.1 Wedding Content RLS Policies
-- Public visitors can only view when published
CREATE POLICY "Public read published wedding content"
    ON public.wedding_content FOR SELECT
    TO anon, authenticated
    USING (is_published = true);

-- Authenticated admins can view and update everything
CREATE POLICY "Admin full access wedding content"
    ON public.wedding_content FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- 8.2 Wedding Events RLS Policies
-- Public visitors can only view active events
CREATE POLICY "Public read active wedding events"
    ON public.wedding_events FOR SELECT
    TO anon, authenticated
    USING (is_active = true);

-- Authenticated admins can manage events
CREATE POLICY "Admin full access wedding events"
    ON public.wedding_events FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- 8.3 Gallery Photos RLS Policies
-- Public visitors can only view visible photos
CREATE POLICY "Public read visible gallery photos"
    ON public.gallery_photos FOR SELECT
    TO anon, authenticated
    USING (is_visible = true);

-- Authenticated admins can manage gallery photos
CREATE POLICY "Admin full access gallery photos"
    ON public.gallery_photos FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- 8.4 RSVPs RLS Policies
-- Anonymous & Authenticated public guests can INSERT an RSVP
CREATE POLICY "Public anonymous insert rsvp"
    ON public.rsvps FOR INSERT
    TO anon, authenticated
    WITH CHECK (
        guest_name IS NOT NULL AND length(trim(guest_name)) > 0 AND
        ((email IS NOT NULL AND length(trim(email)) > 0) OR (phone IS NOT NULL AND length(trim(phone)) > 0))
    );

-- Only authenticated administrators can view, search, export or delete RSVPs
CREATE POLICY "Admin view and manage rsvps"
    ON public.rsvps FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- 8.5 Admin Profile RLS Policies
CREATE POLICY "Admin view own profile"
    ON public.admin_profile FOR SELECT
    TO authenticated
    USING (auth.uid() = id);

-- 9. SUPABASE STORAGE BUCKET CONFIGURATION
-- Insert bucket for wedding gallery images
INSERT INTO storage.buckets (id, name, public)
VALUES ('wedding-gallery', 'wedding-gallery', true)
ON CONFLICT (id) DO NOTHING;

-- Storage RLS: Public read access for gallery images
CREATE POLICY "Public read wedding gallery images"
    ON storage.objects FOR SELECT
    TO anon, authenticated
    USING (bucket_id = 'wedding-gallery');

-- Storage RLS: Authenticated admin upload, update, delete
CREATE POLICY "Admin upload wedding gallery"
    ON storage.objects FOR INSERT
    TO authenticated
    WITH CHECK (bucket_id = 'wedding-gallery');

CREATE POLICY "Admin update wedding gallery"
    ON storage.objects FOR UPDATE
    TO authenticated
    USING (bucket_id = 'wedding-gallery');

CREATE POLICY "Admin delete wedding gallery"
    ON storage.objects FOR DELETE
    TO authenticated
    USING (bucket_id = 'wedding-gallery');
