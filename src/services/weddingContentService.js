import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';

const STORAGE_KEY = 'everafter_wedding_content_demo';

export const initialWeddingContent = {
  id: '00000000-0000-0000-0000-000000000001',
  couple_name_1: 'Henal',
  couple_name_2: 'Jigar',
  initials: 'H & J',
  hero_title: '॥ શ્રી ગણેશાય નમઃ ॥  ॥ શ્રી ઉમિયા માતાય નમઃ ॥  ॥ શ્રીનાથજી પ્રસન્નસ્તુ ॥',
  hero_subtitle: 'સહર્ષ ખુશાલી સાથે જણાવવાનું કે અમારા કન્યા ચિ. હેનલ (CA) તથા વર ચિ. જીગર (CA) ના શુભ લગ્ન પ્રસંગે આપનું હાર્દિક સ્વાગત છે',
  invitation_text: 'શુભ વિવાહ · એક પવિત્ર બંધન... ૨૦૨૬',
  story_heading: 'સ્નેહ, સંબંધ અને સાત્વિકતાનો ઐક્યોત્સવ',
  story_text: 'સહર્ષ ખુશાલી સાથે જણાવવાનું કે અમારા કુળદેવી શ્રી ઉમિયા માતાજી તથા શ્રી નાથજી બાવાની અસીમ કૃપાથી મહેકતા માંડવે, મહેકતા ચંદરવે, અમ આંગણે આવ્યો છે અવસર... ભાલોડીયા પરિવાર તથા માકડિયા પરિવાર વચ્ચે રચાયેલ સ્નેહ, સંબંધ, અખંડ અતુટ અને સાત્વિક બનાવતા આ અમૂલ્ય ઐક્યોત્સવ... અગ્નિદેવની સાક્ષીએ સાજન-માજન ના સથવારે લગ્નગ્રંથીથી જોડાશે તો આ શુભ અવસરે નવદંપતિને અંતરના આશીર્વાદ આપવા પધારી શોભામાં અભિવૃદ્ધિ કરશોજી.',
  family_line: 'વિક્રમ સંવત ૨૦૮૩ માગશર સુદ - ૪ ને રવિવાર તા. ૧૩-૧૨-૨૦૨૬',
  wedding_at: '2026-12-13T11:00:00+05:30',
  timezone: 'Asia/Kolkata',
  venue_name: 'ઓલ ગુજરાત રીસર્જન્ટ ટ્રસ્ટ (All Gujarat Resurgent Trust)',
  venue_address: 'ડી- ૫૯, ડાયમંડ પાર્ક, જી.આઈ.ડી.સી., નેશનલ હાઈવે - ૮, નરોડા, અમદાવાદ-૩૮૨૩૩૦',
  directions_url: 'https://maps.google.com/?q=All+Gujarat+Resurgent+Trust+Diamond+Park+Naroda+Ahmedabad',
  contact_email: 'bhalodiya@example.com',
  contact_phone: '+91 98253 16600, +91 95127 96272',
  footer_text: 'શુભ વિવાહ · ૧૩ ડિસેમ્બર ૨૦૨૬ · હેનલ અને જીગર',
  couple_photo_1_url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=85',
  couple_photo_2_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85',
  music_url: '/audio/wedding-melody.mp3',
  enable_music: true,
  is_published: true,
};

function getLocalDemoContent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      // Migrate legacy mixkit 403 URLs to local bundled audio
      if (parsed.music_url?.includes('mixkit.co')) {
        parsed.music_url = '/audio/wedding-melody.mp3';
        saveLocalDemoContent(parsed);
      }
      return parsed;
    }
  } catch (err) {
    console.warn('Failed to read demo content from localStorage:', err);
  }
  return initialWeddingContent;
}

function saveLocalDemoContent(content) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
  } catch (err) {
    console.warn('Failed to write demo content to localStorage:', err);
  }
}

export async function uploadCouplePhoto(file, partnerKey = 'bride') {
  const MAX_FILE_SIZE = 5 * 1024 * 1024;
  if (file && file.size > MAX_FILE_SIZE) {
    return { publicUrl: null, error: 'File size exceeds maximum allowed 5 MB.' };
  }

  if (!isSupabaseConfigured || !supabase) {
    const publicUrl = file instanceof File ? URL.createObjectURL(file) : '';
    return { publicUrl, error: null };
  }

  try {
    const fileExt = file.name.split('.').pop();
    const fileName = `couple/${partnerKey}-${Date.now()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from('wedding-gallery')
      .upload(fileName, file, { cacheControl: '3600', upsert: true });

    if (uploadError) {
      return { publicUrl: null, error: `Upload failed: ${uploadError.message}` };
    }

    const { data: publicUrlData } = supabase.storage
      .from('wedding-gallery')
      .getPublicUrl(fileName);

    return { publicUrl: publicUrlData.publicUrl, error: null };
  } catch (err) {
    return { publicUrl: null, error: err.message };
  }
}

export async function getWeddingContent() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: getLocalDemoContent(), isDemo: true, error: null };
  }

  try {
    const { data, error } = await supabase
      .from('wedding_content')
      .select('*')
      .limit(1)
      .single();

    if (error) {
      console.warn('Supabase fetch wedding_content error; falling back to initial card content:', error.message);
      return { data: getLocalDemoContent(), isDemo: true, error: error.message };
    }

    const finalData = data || getLocalDemoContent();
    if (finalData?.music_url?.includes('mixkit.co')) {
      finalData.music_url = '/audio/wedding-melody.mp3';
    }

    // Merge cached local couple photos if Supabase table doesn't have the columns yet
    const localContent = getLocalDemoContent();
    if (!finalData.couple_photo_1_url && localContent.couple_photo_1_url) {
      finalData.couple_photo_1_url = localContent.couple_photo_1_url;
    }
    if (!finalData.couple_photo_2_url && localContent.couple_photo_2_url) {
      finalData.couple_photo_2_url = localContent.couple_photo_2_url;
    }
    if (!finalData.couple_photo_1_url) {
      finalData.couple_photo_1_url = initialWeddingContent.couple_photo_1_url;
    }
    if (!finalData.couple_photo_2_url) {
      finalData.couple_photo_2_url = initialWeddingContent.couple_photo_2_url;
    }

    return { data: finalData, isDemo: false, error: null };
  } catch (err) {
    console.warn('Network error fetching wedding_content:', err.message);
    return { data: getLocalDemoContent(), isDemo: true, error: err.message };
  }
}

export async function updateWeddingContent(updatedFields) {
  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalDemoContent();
    const merged = { ...current, ...updatedFields, updated_at: new Date().toISOString() };
    saveLocalDemoContent(merged);
    return { data: merged, isDemo: true, error: null };
  }

  try {
    const { data, error } = await supabase
      .from('wedding_content')
      .update({ ...updatedFields, updated_at: new Date().toISOString() })
      .match({ id: initialWeddingContent.id })
      .select()
      .single();

    if (error) {
      // If couple_photo columns don't exist yet in Supabase table (error code 42703),
      // strip them and save the rest to Supabase, while caching photos in localStorage
      if (error.code === '42703' || error.message?.includes('couple_photo')) {
        const { couple_photo_1_url, couple_photo_2_url, ...safeFields } = updatedFields;
        const current = getLocalDemoContent();
        const merged = { ...current, ...updatedFields, updated_at: new Date().toISOString() };
        saveLocalDemoContent(merged);

        const { data: fallbackData } = await supabase
          .from('wedding_content')
          .update({ ...safeFields, updated_at: new Date().toISOString() })
          .match({ id: initialWeddingContent.id })
          .select()
          .single();

        return {
          data: { ...(fallbackData || safeFields), couple_photo_1_url, couple_photo_2_url },
          isDemo: false,
          error: null,
          note: 'Saved locally. Please run the SQL migration in Supabase SQL editor to persist couple photo columns in database.'
        };
      }
      return { data: null, isDemo: false, error: error.message };
    }

    return { data, isDemo: false, error: null };
  } catch (err) {
    return { data: null, isDemo: false, error: err.message };
  }
}
