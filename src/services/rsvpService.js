import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';

const STORAGE_KEY = 'everafter_rsvps_demo';

export const initialDemoRsvps = [
  {
    id: 'demo-rsvp-1',
    guest_name: 'Pooja & Rohan Sharma',
    email: 'pooja.sharma@example.com',
    phone: '+91 98200 12345',
    attendance: 'joyfully-accept',
    guest_count: 2,
    message: 'Heartiest congratulations to Riya and Aarav! Cannot wait to celebrate with you all.',
    created_at: '2026-11-20T10:15:00Z',
  },
  {
    id: 'demo-rsvp-2',
    guest_name: 'Dr. Vikram Patel',
    email: 'vikram.patel@example.com',
    phone: '+91 98980 54321',
    attendance: 'joyfully-accept',
    guest_count: 4,
    message: 'Looking forward to the Sangeet and wedding ceremony. Blessings from our whole family.',
    created_at: '2026-11-21T14:30:00Z',
  },
  {
    id: 'demo-rsvp-3',
    guest_name: 'Ananya Desai',
    email: 'ananya.desai@example.com',
    phone: '+91 97123 45678',
    attendance: 'regretfully-decline',
    guest_count: 0,
    message: 'Wishing you both a lifetime of happiness! Sending all our love from London.',
    created_at: '2026-11-22T09:45:00Z',
  },
];

function getLocalDemoRsvps() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (err) {
    console.warn('Failed to read demo RSVPs from localStorage:', err);
  }
  return initialDemoRsvps;
}

function saveLocalDemoRsvps(rsvps) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rsvps));
  } catch (err) {
    console.warn('Failed to write demo RSVPs to localStorage:', err);
  }
}

/**
 * Submit RSVP from public invitation
 * Anonymous insert policy applies in Supabase.
 */
export async function submitRsvp(rsvpData) {
  // Normalize guest_count: if declining, count is 0 per PRD 5.1
  const normalizedGuestCount = rsvpData.attendance === 'regretfully-decline'
    ? 0
    : Math.max(1, parseInt(rsvpData.guest_count, 10) || 1);

  const payload = {
    guest_name: rsvpData.guest_name.trim(),
    email: (rsvpData.email || '').trim() || null,
    phone: (rsvpData.phone || '').trim() || null,
    attendance: rsvpData.attendance,
    guest_count: normalizedGuestCount,
    message: (rsvpData.message || '').trim() || null,
  };

  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalDemoRsvps();
    const newEntry = {
      ...payload,
      id: `demo-rsvp-${Date.now()}`,
      created_at: new Date().toISOString(),
    };
    current.unshift(newEntry);
    saveLocalDemoRsvps(current);
    return { data: newEntry, isDemo: true, error: null };
  }

  try {
    const { data, error } = await supabase
      .from('rsvps')
      .insert([payload])
      .select('id, guest_name')
      .single();

    if (error) {
      console.error('Supabase RSVP insert error:', error.message);
      return { data: null, isDemo: false, error: 'Could not record RSVP. Please try again shortly.' };
    }

    return { data, isDemo: false, error: null };
  } catch (err) {
    return { data: null, isDemo: false, error: 'Network error submitting RSVP. Please try again.' };
  }
}

/**
 * Get RSVPs (Admin only)
 */
export async function getRsvps() {
  if (!isSupabaseConfigured || !supabase) {
    const rsvps = getLocalDemoRsvps();
    return { data: rsvps, isDemo: true, error: null };
  }

  try {
    const { data, error } = await supabase
      .from('rsvps')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      return { data: getLocalDemoRsvps(), isDemo: true, error: error.message };
    }

    return { data: data || [], isDemo: false, error: null };
  } catch (err) {
    return { data: getLocalDemoRsvps(), isDemo: true, error: err.message };
  }
}

/**
 * Export RSVPs as CSV string
 */
export function exportRsvpsToCsv(rsvps) {
  if (!rsvps || !rsvps.length) return;

  const headers = ['Guest Name', 'Attendance', 'Guest Count', 'Email', 'Phone', 'Date Submitted', 'Message'];
  const rows = rsvps.map(r => [
    `"${(r.guest_name || '').replace(/"/g, '""')}"`,
    r.attendance === 'joyfully-accept' || r.attendance === 'accepted' ? 'Accepted' : 'Declined',
    r.guest_count ?? 0,
    `"${(r.email || '').replace(/"/g, '""')}"`,
    `"${(r.phone || '').replace(/"/g, '""')}"`,
    `"${new Date(r.created_at).toLocaleString()}"`,
    `"${(r.message || '').replace(/"/g, '""')}"`,
  ]);

  const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.setAttribute('download', `EverAfter_Wedding_RSVP_Export_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
