-- ==============================================================================
-- EverAfter Wedding Invitation - Seed Data for Henal & Jigar
-- File: supabase/seed.sql
-- ==============================================================================

-- 1. SEED WEDDING CONTENT
INSERT INTO public.wedding_content (
    id,
    couple_name_1,
    couple_name_2,
    initials,
    hero_title,
    hero_subtitle,
    invitation_text,
    story_heading,
    story_text,
    family_line,
    wedding_at,
    timezone,
    venue_name,
    venue_address,
    directions_url,
    contact_email,
    contact_phone,
    footer_text,
    couple_photo_1_url,
    couple_photo_2_url,
    music_url,
    enable_music,
    is_published
) VALUES (
    '00000000-0000-0000-0000-000000000001'::uuid,
    'Henal',
    'Jigar',
    'H & J',
    '॥ શ્રી ગણેશાય નમઃ ॥  ॥ શ્રી ઉમિયા માતાય નમઃ ॥  ॥ શ્રીનાથજી પ્રસન્નસ્તુ ॥',
    'સહર્ષ ખુશાલી સાથે જણાવવાનું કે અમારા કન્યા ચિ. હેનલ (CA) તથા વર ચિ. જીગર (CA) ના શુભ લગ્ન પ્રસંગે આપનું હાર્દિક સ્વાગત છે',
    'શુભ વિવાહ · એક પવિત્ર બંધન...',
    'સ્નેહ, સંબંધ અને સાત્વિકતાનો ઐક્યોત્સવ',
    'સહર્ષ ખુશાલી સાથે જણાવવાનું કે અમારા કુળદેવી શ્રી ઉમિયા માતાજી તથા શ્રી નાથજી બાવાની અસીમ કૃપાથી મહેકતા માંડવે, મહેકતા ચંદરવે, અમ આંગણે આવ્યો છે અવસર... ભાલોડીયા પરિવાર તથા માકડિયા પરિવાર વચ્ચે રચાયેલ સ્નેહ, સંબંધ, અખંડ અતુટ અને સાત્વિક બનાવતા આ અમૂલ્ય ઐક્યોત્સવ... અગ્નિદેવની સાક્ષીએ સાજન-માજન ના સથવારે લગ્નગ્રંથીથી જોડાશે તો આ શુભ અવસરે નવદંપતિને અંતરના આશીર્વાદ આપવા પધારી શોભામાં અભિવૃદ્ધિ કરશોજી.',
    'વિક્રમ સંવત ૨૦૮૩ માગશર સુદ - ૪ ને રવિવાર તા. ૧૩-૧૨-૨૦૨૬',
    '2026-12-13T11:00:00+05:30',
    'Asia/Kolkata',
    'ઓલ ગુજરાત રીસર્જન્ટ ટ્રસ્ટ (All Gujarat Resurgent Trust)',
    'ડી- ૫૯, ડાયમંડ પાર્ક, જી.આઈ.ડી.સી., નેશનલ હાઈવે - ૮, નરોડા, અમદાવાદ-૩૮૨૩૩૦',
    'https://maps.google.com/?q=All+Gujarat+Resurgent+Trust+Diamond+Park+Naroda+Ahmedabad',
    'bhalodiya@example.com',
    '+91 98253 16600, +91 95127 96272',
    'શુભ વિવાહ · ૧૩ ડિસેમ્બર ૨૦૨૬ · હેનલ અને જીગર',
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=85',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85',
    '/audio/wedding-melody.mp3',
    true,
    true
)
ON CONFLICT (id) DO UPDATE SET
    couple_name_1 = EXCLUDED.couple_name_1,
    couple_name_2 = EXCLUDED.couple_name_2,
    couple_photo_1_url = EXCLUDED.couple_photo_1_url,
    couple_photo_2_url = EXCLUDED.couple_photo_2_url,
    wedding_at = EXCLUDED.wedding_at,
    venue_name = EXCLUDED.venue_name,
    venue_address = EXCLUDED.venue_address,
    updated_at = NOW();

-- 2. SEED CEREMONY EVENTS (From Final Physical Card)
DELETE FROM public.wedding_events;

INSERT INTO public.wedding_events (title, description, event_date, start_time, end_time, venue_name, venue_address, directions_url, icon_name, display_order, is_active)
VALUES
    ('મંડપ મુહૂર્ત (Mandap Muhurat)', 'અમારા કુળદેવી શ્રી ઉમિયા માતાજી અને શ્રી નાથજી બાવાની અસીમ કૃપા સાથે મંડપ સ્થાપના.', '2026-12-12', '08:30 AM', '11:00 AM', 'અવસરનું આંગણું - બોપલ', 'એ-૨/૨૩, સેફોની એપાર્ટમેન્ટ, સરકારી ટ્યુબવેલની સામે, બોપલ, અમદાવાદ', 'https://maps.google.com/?q=Bopal+Ahmedabad', 'Sparkles', 1, true),
    ('રાસ - ગરબા (Raas - Garba)', 'સ્નેહીજનો સંગાથે ઢોલના તાલે પારંપરિક દાંડિયા રાસ અને સંગીતની રમઝટ.', '2026-12-12', '08:00 PM', '11:59 PM', 'ઓલ ગુજરાત રીસર્જન્ટ ટ્રસ્ટ', 'ડી- ૫૯, ડાયમંડ પાર્ક, જી.આઈ.ડી.સી., નેશનલ હાઈવે - ૮, નરોડા, અમદાવાદ', 'https://maps.google.com/?q=Diamond+Park+Naroda+Ahmedabad', 'Music', 2, true),
    ('જાન આગમન (Jaan Aagaman)', 'વરપક્ષની જાનનું ઢોલ-નગારા અને પુષ્પવૃષ્ટિ સાથે ભવ્ય સ્વાગત.', '2026-12-13', '09:30 AM', '10:30 AM', 'ઓલ ગુજરાત રીસર્જન્ટ ટ્રસ્ટ', 'ડી- ૫૯, ડાયમંડ પાર્ક, જી.આઈ.ડી.સી., નેશનલ હાઈવે - ૮, નરોડા, અમદાવાદ', 'https://maps.google.com/?q=Diamond+Park+Naroda+Ahmedabad', 'Sun', 3, true),
    ('હસ્ત મેળાપ (Hasta Melap - Wedding Ceremony)', 'અગ્નિદેવની સાક્ષીએ સાજન-માજન ના સથવારે વૈદિક મંત્રોચ્ચાર સાથે પવિત્ર લગ્ન સંસ્કાર.', '2026-12-13', '11:00 AM', '01:00 PM', 'ઓલ ગુજરાત રીસર્જન્ટ ટ્રસ્ટ (મુખ્ય મંડપ)', 'ડી- ૫૯, ડાયમંડ પાર્ક, જી.આઈ.ડી.સી., નેશનલ હાઈવે - ૮, નરોડા, અમદાવાદ', 'https://maps.google.com/?q=Diamond+Park+Naroda+Ahmedabad', 'Heart', 4, true),
    ('ભોજન સમારંભ (Bhojan Samarambh / Feast)', 'નવદંપતિને આશીર્વાદ સહ પારંપરિક સ્વાદિષ્ટ ભોજન સમારંભ.', '2026-12-13', '12:00 PM', '03:00 PM', 'ઓલ ગુજરાત રીસર્જન્ટ ટ્રસ્ટ', 'ડી- ૫૯, ડાયમંડ પાર્ક, જી.આઈ.ડી.સી., નેશનલ હાઈવે - ૮, નરોડા, અમદાવાદ', 'https://maps.google.com/?q=Diamond+Park+Naroda+Ahmedabad', 'Utensils', 5, true);

-- 3. SEED CELEBRATORY GALLERY PHOTOS
DELETE FROM public.gallery_photos;

INSERT INTO public.gallery_photos (public_url, caption, alt_text, display_order, is_visible)
VALUES
    ('https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85', 'The beginning of our journey', 'Bride and groom walking together in a beautiful courtyard', 1, true),
    ('https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85', 'Traditional celebratory moments', 'Henna-adorned hands with gold jewelry and traditional bangles', 2, true),
    ('https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=85', 'Joy, laughter and family blessings', 'Smiling couple sharing a candid moment during wedding preparations', 3, true),
    ('https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85', 'Golden hour memories together', 'Couple holding hands under warm twinkling fairy lights', 4, true),
    ('https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85', 'Sacred vows and timeless rings', 'Wedding bands nestled among delicate fresh white and blush florals', 5, true),
    ('https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85', 'Celebration under the starlit sky', 'Outdoor wedding dining table set up with flowers and candles', 6, true);
