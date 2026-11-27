import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';

const STORAGE_KEY = 'everafter_wedding_events_demo';

export const initialEvents = [
  {
    id: 'demo-event-1',
    title: 'મંડપ મુહૂર્ત (Mandap Muhurat)',
    description: 'અમારા કુળદેવી શ્રી ઉમિયા માતાજી અને શ્રી નાથજી બાવાની અસીમ કૃપા સાથે મંડપ સ્થાપના.',
    event_date: '2026-12-12',
    start_time: '08:30 AM',
    end_time: '11:00 AM',
    venue_name: 'અવસરનું આંગણું - બોપલ',
    venue_address: 'એ-૨/૨૩, સેફોની એપાર્ટમેન્ટ, સરકારી ટ્યુબવેલની સામે, બોપલ, અમદાવાદ',
    directions_url: 'https://maps.google.com/?q=Bopal+Ahmedabad',
    icon_name: 'Sparkles',
    display_order: 1,
    is_active: true,
  },
  {
    id: 'demo-event-2',
    title: 'રાસ - ગરબા (Raas - Garba)',
    description: 'સ્નેહીજનો સંગાથે ઢોલના તાલે પારંપરિક દાંડિયા રાસ અને સંગીતની રમઝટ.',
    event_date: '2026-12-12',
    start_time: '08:00 PM',
    end_time: '11:59 PM',
    venue_name: 'ઓલ ગુજરાત રીસર્જન્ટ ટ્રસ્ટ',
    venue_address: 'ડી- ૫૯, ડાયમંડ પાર્ક, જી.આઈ.ડી.સી., નેશનલ હાઈવે - ૮, નરોડા, અમદાવાદ',
    directions_url: 'https://maps.google.com/?q=Diamond+Park+Naroda+Ahmedabad',
    icon_name: 'Music',
    display_order: 2,
    is_active: true,
  },
  {
    id: 'demo-event-3',
    title: 'જાન આગમન (Jaan Aagaman)',
    description: 'વરપક્ષની જાનનું ઢોલ-નગારા અને પુષ્પવૃષ્ટિ સાથે ભવ્ય સ્વાગત.',
    event_date: '2026-12-13',
    start_time: '09:30 AM',
    end_time: '10:30 AM',
    venue_name: 'ઓલ ગુજરાત રીસર્જન્ટ ટ્રસ્ટ',
    venue_address: 'ડી- ૫૯, ડાયમંડ પાર્ક, જી.આઈ.ડી.સી., નેશનલ હાઈવે - ૮, નરોડા, અમદાવાદ',
    directions_url: 'https://maps.google.com/?q=Diamond+Park+Naroda+Ahmedabad',
    icon_name: 'Sun',
    display_order: 3,
    is_active: true,
  },
  {
    id: 'demo-event-4',
    title: 'હસ્ત મેળાપ (Hasta Melap - Wedding Ceremony)',
    description: 'અગ્નિદેવની સાક્ષીએ સાજન-માજન ના સથવારે વૈદિક મંત્રોચ્ચાર સાથે પવિત્ર લગ્ન સંસ્કાર.',
    event_date: '2026-12-13',
    start_time: '11:00 AM',
    end_time: '01:00 PM',
    venue_name: 'ઓલ ગુજરાત રીસર્જન્ટ ટ્રસ્ટ (મુખ્ય મંડપ)',
    venue_address: 'ડી- ૫૯, ડાયમંડ પાર્ક, જી.આઈ.ડી.સી., નેશનલ હાઈવે - ૮, નરોડા, અમદાવાદ',
    directions_url: 'https://maps.google.com/?q=Diamond+Park+Naroda+Ahmedabad',
    icon_name: 'Heart',
    display_order: 4,
    is_active: true,
  },
  {
    id: 'demo-event-5',
    title: 'ભોજન સમારંભ (Bhojan Samarambh / Feast)',
    description: 'નવદંપતિને આશીર્વાદ સહ પારંપરિક સ્વાદિષ્ટ ભોજન સમારંભ.',
    event_date: '2026-12-13',
    start_time: '12:00 PM',
    end_time: '03:00 PM',
    venue_name: 'ઓલ ગુજરાત રીસર્જન્ટ ટ્રસ્ટ',
    venue_address: 'ડી- ૫૯, ડાયમંડ પાર્ક, જી.આઈ.ડી.સી., નેશનલ હાઈવે - ૮, નરોડા, અમદાવાદ',
    directions_url: 'https://maps.google.com/?q=Diamond+Park+Naroda+Ahmedabad',
    icon_name: 'Utensils',
    display_order: 5,
    is_active: true,
  },
];

function getLocalDemoEvents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (err) {
    console.warn('Failed to read demo events from localStorage:', err);
  }
  return initialEvents;
}

function saveLocalDemoEvents(events) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  } catch (err) {
    console.warn('Failed to save demo events to localStorage:', err);
  }
}

export async function getEvents(activeOnly = true) {
  if (!isSupabaseConfigured || !supabase) {
    const all = getLocalDemoEvents();
    const filtered = activeOnly ? all.filter(e => e.is_active) : all;
    return { data: filtered.sort((a, b) => a.display_order - b.display_order), isDemo: true, error: null };
  }

  try {
    let query = supabase.from('wedding_events').select('*').order('display_order', { ascending: true });
    if (activeOnly) {
      query = query.eq('is_active', true);
    }
    const { data, error } = await query;
    if (error) {
      const all = getLocalDemoEvents();
      const filtered = activeOnly ? all.filter(e => e.is_active) : all;
      return { data: filtered, isDemo: true, error: error.message };
    }
    // If Supabase has zero events seeded, return our complete physical card events
    if (!data || data.length === 0) {
      return { data: initialEvents, isDemo: false, error: null };
    }
    return { data, isDemo: false, error: null };
  } catch (err) {
    return { data: getLocalDemoEvents(), isDemo: true, error: err.message };
  }
}

export async function createEvent(eventData) {
  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalDemoEvents();
    const newEvent = {
      ...eventData,
      id: `demo-event-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    current.push(newEvent);
    saveLocalDemoEvents(current);
    return { data: newEvent, isDemo: true, error: null };
  }

  try {
    const { data, error } = await supabase.from('wedding_events').insert([eventData]).select().single();
    if (error) return { data: null, error: error.message };
    return { data, error: null };
  } catch (err) {
    return { data: null, error: err.message };
  }
}

export async function updateEvent(id, fields) {
  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalDemoEvents();
    const index = current.findIndex(e => e.id === id);
    if (index !== -1) {
      current[index] = { ...current[index], ...fields, updated_at: new Date().toISOString() };
      saveLocalDemoEvents(current);
      return { data: current[index], isDemo: true, error: null };
    }
    return { data: null, error: 'Event not found in demo storage' };
  }

  try {
    const { data, error } = await supabase
      .from('wedding_events')
      .update({ ...fields, updated_at: new Date().toISOString() })
      .match({ id })
      .select()
      .single();
    if (error) return { data: null, error: error.message };
    return { data, error: null };
  } catch (err) {
    return { data: null, error: err.message };
  }
}

export async function deleteEvent(id) {
  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalDemoEvents();
    const filtered = current.filter(e => e.id !== id);
    saveLocalDemoEvents(filtered);
    return { success: true, isDemo: true, error: null };
  }

  try {
    const { error } = await supabase.from('wedding_events').delete().match({ id });
    if (error) return { success: false, error: error.message };
    return { success: true, error: null };
  } catch (err) {
    return { success: false, error: err.message };
  }
}
