import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';

const STORAGE_KEY = 'everafter_wedding_gallery_demo';

export const initialGalleryPhotos = [
  {
    id: 'demo-photo-1',
    storage_path: null,
    public_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
    caption: 'The beginning of our journey',
    alt_text: 'Bride and groom walking together in a beautiful courtyard',
    display_order: 1,
    is_visible: true,
  },
  {
    id: 'demo-photo-2',
    storage_path: null,
    public_url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85',
    caption: 'Traditional celebratory moments',
    alt_text: 'Henna-adorned hands with gold jewelry and traditional bangles',
    display_order: 2,
    is_visible: true,
  },
  {
    id: 'demo-photo-3',
    storage_path: null,
    public_url: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=85',
    caption: 'Joy, laughter and family blessings',
    alt_text: 'Smiling couple sharing a candid moment during wedding preparations',
    display_order: 3,
    is_visible: true,
  },
  {
    id: 'demo-photo-4',
    storage_path: null,
    public_url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85',
    caption: 'Golden hour memories together',
    alt_text: 'Couple holding hands under warm twinkling fairy lights',
    display_order: 4,
    is_visible: true,
  },
  {
    id: 'demo-photo-5',
    storage_path: null,
    public_url: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85',
    caption: 'Sacred vows and timeless rings',
    alt_text: 'Wedding bands nestled among delicate fresh white and blush florals',
    display_order: 5,
    is_visible: true,
  },
  {
    id: 'demo-photo-6',
    storage_path: null,
    public_url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85',
    caption: 'Celebration under the starlit sky',
    alt_text: 'Outdoor wedding dining table set up with flowers and candles',
    display_order: 6,
    is_visible: true,
  },
];

function getLocalDemoPhotos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (err) {
    console.warn('Failed to read demo photos from localStorage:', err);
  }
  return initialGalleryPhotos;
}

function saveLocalDemoPhotos(photos) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(photos));
  } catch (err) {
    console.warn('Failed to save demo photos to localStorage:', err);
  }
}

export async function getGalleryPhotos(visibleOnly = true) {
  if (!isSupabaseConfigured || !supabase) {
    const all = getLocalDemoPhotos();
    const filtered = visibleOnly ? all.filter(p => p.is_visible) : all;
    return { data: filtered.sort((a, b) => a.display_order - b.display_order), isDemo: true, error: null };
  }

  try {
    let query = supabase.from('gallery_photos').select('*').order('display_order', { ascending: true });
    if (visibleOnly) {
      query = query.eq('is_visible', true);
    }
    const { data, error } = await query;
    if (error) {
      const all = getLocalDemoPhotos();
      const filtered = visibleOnly ? all.filter(p => p.is_visible) : all;
      return { data: filtered, isDemo: true, error: error.message };
    }
    if (!data || data.length === 0) {
      return { data: initialGalleryPhotos, isDemo: false, error: null };
    }
    return { data, isDemo: false, error: null };
  } catch (err) {
    return { data: getLocalDemoPhotos(), isDemo: true, error: err.message };
  }
}

export async function uploadGalleryPhoto(file, metadata = {}) {
  // Configurable size limit: 5 MB as recommended in PRD
  const MAX_FILE_SIZE = 5 * 1024 * 1024;
  if (file && file.size > MAX_FILE_SIZE) {
    return { data: null, error: 'File size exceeds maximum allowed 5 MB.' };
  }

  if (!isSupabaseConfigured || !supabase) {
    // Demo fallback: create object URL or base64
    let publicUrl = '';
    if (file instanceof File) {
      publicUrl = URL.createObjectURL(file);
    } else if (typeof metadata.public_url === 'string') {
      publicUrl = metadata.public_url;
    }

    const current = getLocalDemoPhotos();
    const newPhoto = {
      id: `demo-photo-${Date.now()}`,
      storage_path: null,
      public_url: publicUrl,
      caption: metadata.caption || '',
      alt_text: metadata.alt_text || 'Wedding photograph memory',
      display_order: (metadata.display_order ?? current.length) + 1,
      is_visible: metadata.is_visible ?? true,
      created_at: new Date().toISOString(),
    };
    current.push(newPhoto);
    saveLocalDemoPhotos(current);
    return { data: newPhoto, isDemo: true, error: null };
  }

  try {
    let storagePath = null;
    let publicUrl = metadata.public_url || '';

    if (file instanceof File) {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
      storagePath = `photos/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('wedding-gallery')
        .upload(storagePath, file, { cacheControl: '3600', upsert: false });

      if (uploadError) {
        return { data: null, error: `Upload failed: ${uploadError.message}` };
      }

      const { data: publicUrlData } = supabase.storage
        .from('wedding-gallery')
        .getPublicUrl(storagePath);

      publicUrl = publicUrlData.publicUrl;
    }

    const { data: record, error: dbError } = await supabase
      .from('gallery_photos')
      .insert([{
        storage_path: storagePath,
        public_url: publicUrl,
        caption: metadata.caption || null,
        alt_text: metadata.alt_text || 'Wedding photograph memory',
        display_order: metadata.display_order || 0,
        is_visible: metadata.is_visible ?? true,
      }])
      .select()
      .single();

    if (dbError) return { data: null, error: dbError.message };
    return { data: record, error: null };
  } catch (err) {
    return { data: null, error: err.message };
  }
}

export async function deleteGalleryPhoto(id, storagePath) {
  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalDemoPhotos();
    const filtered = current.filter(p => p.id !== id);
    saveLocalDemoPhotos(filtered);
    return { success: true, isDemo: true, error: null };
  }

  try {
    if (storagePath) {
      await supabase.storage.from('wedding-gallery').remove([storagePath]);
    }
    const { error } = await supabase.from('gallery_photos').delete().match({ id });
    if (error) return { success: false, error: error.message };
    return { success: true, error: null };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export async function updateGalleryPhoto(id, fields) {
  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalDemoPhotos();
    const index = current.findIndex(p => p.id === id);
    if (index !== -1) {
      current[index] = { ...current[index], ...fields };
      saveLocalDemoPhotos(current);
      return { data: current[index], isDemo: true, error: null };
    }
    return { data: null, error: 'Photo not found in demo storage' };
  }

  try {
    const { data, error } = await supabase
      .from('gallery_photos')
      .update(fields)
      .match({ id })
      .select()
      .single();
    if (error) return { data: null, error: error.message };
    return { data, error: null };
  } catch (err) {
    return { data: null, error: err.message };
  }
}
