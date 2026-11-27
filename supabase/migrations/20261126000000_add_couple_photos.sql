-- Migration to add couple photo URLs to wedding_content table
-- Enables dynamic storage and updating of Bride & Groom portraits via Admin Panel & Supabase Storage

ALTER TABLE public.wedding_content
ADD COLUMN IF NOT EXISTS couple_photo_1_url text DEFAULT 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=85',
ADD COLUMN IF NOT EXISTS couple_photo_2_url text DEFAULT 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85';

-- Update existing record with the default portraits if currently NULL
UPDATE public.wedding_content
SET
  couple_photo_1_url = COALESCE(couple_photo_1_url, 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=85'),
  couple_photo_2_url = COALESCE(couple_photo_2_url, 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85')
WHERE id = '00000000-0000-0000-0000-000000000001';
