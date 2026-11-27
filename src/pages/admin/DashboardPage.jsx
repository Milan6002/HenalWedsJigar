import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, UserCheck, UserX, Clock, CalendarDays, Image, FileText, ExternalLink, ArrowRight } from 'lucide-react';
import { getRsvps } from '../../services/rsvpService';
import { useWeddingContent } from '../../hooks/useWeddingContent';
import { formatLongDate } from '../../lib/dateTime';

export default function DashboardPage() {
  const { content } = useWeddingContent();
  const [rsvps, setRsvps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRsvps().then((res) => {
      setRsvps(res.data || []);
      setLoading(false);
    });
  }, []);

  const totalSubmissions = rsvps.length;
  const acceptedRsvps = rsvps.filter(r => r.attendance === 'joyfully-accept' || r.attendance === 'accepted');
  const declinedRsvps = rsvps.filter(r => r.attendance === 'regretfully-decline' || r.attendance === 'declined');
  const totalAttendingGuests = acceptedRsvps.reduce((sum, r) => sum + (parseInt(r.guest_count, 10) || 1), 0);

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Invitation Dashboard</h1>
          <p className="admin-page-subtitle">
            Overview of wedding details, response metrics and quick administrative actions.
          </p>
        </div>

        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline"
          style={{ borderColor: 'var(--primary-green)', color: 'var(--primary-green)' }}
        >
          <ExternalLink size={15} /> Preview Invitation
        </a>
      </div>

      {/* Summary Stat Cards per PRD 6.1 */}
      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="stat-icon-wrapper green">
            <Users size={24} />
          </div>
          <div>
            <div className="stat-val-text">{totalSubmissions}</div>
            <div className="stat-lbl-text">Total RSVPs</div>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="stat-icon-wrapper green">
            <UserCheck size={24} />
          </div>
          <div>
            <div className="stat-val-text">{acceptedRsvps.length}</div>
            <div className="stat-lbl-text">Joyfully Accepting</div>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="stat-icon-wrapper gold">
            <Users size={24} />
          </div>
          <div>
            <div className="stat-val-text">{totalAttendingGuests}</div>
            <div className="stat-lbl-text">Expected Attending Guests</div>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="stat-icon-wrapper red">
            <UserX size={24} />
          </div>
          <div>
            <div className="stat-val-text">{declinedRsvps.length}</div>
            <div className="stat-lbl-text">Regretfully Declining</div>
          </div>
        </div>
      </div>

      {/* Quick Action Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, marginBottom: 36 }}>
        <div className="admin-card" style={{ marginBottom: 0 }}>
          <h3 className="admin-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <FileText size={18} color="var(--antique-gold)" /> Couple & Wedding Details
          </h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--muted-text)', margin: '12px 0 20px' }}>
            Couple: <strong>{content?.couple_name_1 || 'Henal'} & {content?.couple_name_2 || 'Jigar'}</strong><br />
            Wedding Date: <strong>{formatLongDate(content?.wedding_at)}</strong><br />
            Venue: <strong>{content?.venue_name}</strong>
          </p>
          <Link to="/admin/content" className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.75rem' }}>
            Edit Content <ArrowRight size={14} />
          </Link>
        </div>

        <div className="admin-card" style={{ marginBottom: 0 }}>
          <h3 className="admin-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <CalendarDays size={18} color="var(--antique-gold)" /> Ceremony Schedule
          </h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--muted-text)', margin: '12px 0 20px' }}>
            Manage ceremony functions: Haldi, Mehendi, Sangeet, Wedding, and Reception events with dates and times.
          </p>
          <Link to="/admin/events" className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.75rem' }}>
            Manage Events <ArrowRight size={14} />
          </Link>
        </div>

        <div className="admin-card" style={{ marginBottom: 0 }}>
          <h3 className="admin-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Image size={18} color="var(--antique-gold)" /> Photo Gallery
          </h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--muted-text)', margin: '12px 0 20px' }}>
            Upload high-resolution couple photographs, adjust display order, add captions, and set visibility.
          </p>
          <Link to="/admin/gallery" className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.75rem' }}>
            Manage Gallery <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Recent RSVPs Preview */}
      <div className="admin-card">
        <div className="admin-card-header">
          <h2 className="admin-card-title">Recent RSVP Submissions</h2>
          <Link to="/admin/rsvps" style={{ fontSize: '0.82rem', color: 'var(--antique-gold)', fontWeight: 600 }}>
            View & Export All RSVPs &rarr;
          </Link>
        </div>

        {loading ? (
          <p style={{ padding: 20, color: 'var(--muted-text)' }}>Loading guest responses...</p>
        ) : rsvps.length === 0 ? (
          <p style={{ padding: 20, color: 'var(--muted-text)' }}>No RSVPs received yet.</p>
        ) : (
          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Guest Name</th>
                  <th>Attendance</th>
                  <th>Guests</th>
                  <th>Contact</th>
                  <th>Submitted At</th>
                  <th>Note</th>
                </tr>
              </thead>
              <tbody>
                {rsvps.slice(0, 5).map((r) => (
                  <tr key={r.id}>
                    <td><strong>{r.guest_name}</strong></td>
                    <td>
                      <span className={r.attendance === 'joyfully-accept' || r.attendance === 'accepted' ? 'badge-accept' : 'badge-decline'}>
                        {r.attendance === 'joyfully-accept' || r.attendance === 'accepted' ? 'Accepted' : 'Declined'}
                      </span>
                    </td>
                    <td>{r.guest_count}</td>
                    <td>{r.email || r.phone || '—'}</td>
                    <td>{new Date(r.created_at).toLocaleDateString()}</td>
                    <td style={{ maxWidth: 260, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {r.message || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
