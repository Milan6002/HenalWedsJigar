import { useState, useEffect } from 'react';
import { Search, Download, Users, CheckCircle2, XCircle } from 'lucide-react';
import { getRsvps, exportRsvpsToCsv } from '../../services/rsvpService';

export default function RsvpsPage() {
  const [rsvps, setRsvps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [attendanceFilter, setAttendanceFilter] = useState('all');

  useEffect(() => {
    getRsvps().then((res) => {
      setRsvps(res.data || []);
      setLoading(false);
    });
  }, []);

  const filteredRsvps = rsvps.filter((r) => {
    const matchesSearch = (r.guest_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (r.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (r.phone || '').includes(searchTerm);

    if (!matchesSearch) return false;

    if (attendanceFilter === 'accepted') {
      return r.attendance === 'joyfully-accept' || r.attendance === 'accepted';
    }
    if (attendanceFilter === 'declined') {
      return r.attendance === 'regretfully-decline' || r.attendance === 'declined';
    }
    return true;
  });

  const totalAcceptedCount = rsvps
    .filter(r => r.attendance === 'joyfully-accept' || r.attendance === 'accepted')
    .reduce((sum, r) => sum + (parseInt(r.guest_count, 10) || 1), 0);

  const handleExport = () => {
    exportRsvpsToCsv(filteredRsvps);
  };

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Guest RSVP Management</h1>
          <p className="admin-page-subtitle">
            Search guest responses, filter by attendance, and export guest records to CSV for wedding coordination.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExport}
          disabled={filteredRsvps.length === 0}
          className="btn-gold"
        >
          <Download size={16} /> Export to CSV
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="admin-card" style={{ padding: 20 }}>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ position: 'relative', flexGrow: 1, minWidth: 240 }}>
            <Search size={16} color="var(--muted-text)" style={{ position: 'absolute', left: 12, top: 12 }} />
            <input
              type="text"
              className="admin-input"
              style={{ paddingLeft: 36 }}
              placeholder="Search by guest name, email, or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div style={{ minWidth: 180 }}>
            <select
              className="admin-select"
              value={attendanceFilter}
              onChange={(e) => setAttendanceFilter(e.target.value)}
            >
              <option value="all">All Responses ({rsvps.length})</option>
              <option value="accepted">Accepted Only</option>
              <option value="declined">Declined Only</option>
            </select>
          </div>

          <div style={{ fontSize: '0.85rem', color: 'var(--muted-text)', paddingLeft: 8 }}>
            Showing <strong>{filteredRsvps.length}</strong> of {rsvps.length} records · <strong>{totalAcceptedCount}</strong> guests expected
          </div>
        </div>
      </div>

      {/* RSVPs Table */}
      <div className="admin-card">
        {loading ? (
          <p style={{ padding: 20, color: 'var(--muted-text)' }}>Loading RSVP records...</p>
        ) : filteredRsvps.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--muted-text)' }}>
            No RSVP records match the selected filter or search term.
          </div>
        ) : (
          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Guest Name</th>
                  <th>Attendance</th>
                  <th>Guests</th>
                  <th>Contact Info</th>
                  <th>Submitted At</th>
                  <th>Note for Couple</th>
                </tr>
              </thead>
              <tbody>
                {filteredRsvps.map((r) => {
                  const isAccepted = r.attendance === 'joyfully-accept' || r.attendance === 'accepted';
                  return (
                    <tr key={r.id}>
                      <td><strong>{r.guest_name}</strong></td>
                      <td>
                        <span className={isAccepted ? 'badge-accept' : 'badge-decline'}>
                          {isAccepted ? 'Accepted' : 'Declined'}
                        </span>
                      </td>
                      <td>{r.guest_count}</td>
                      <td>
                        {r.email && <div><a href={`mailto:${r.email}`} style={{ textDecoration: 'underline' }}>{r.email}</a></div>}
                        {r.phone && <div style={{ color: 'var(--muted-text)', fontSize: '0.8rem' }}>{r.phone}</div>}
                        {!r.email && !r.phone && '—'}
                      </td>
                      <td>{new Date(r.created_at).toLocaleString()}</td>
                      <td style={{ maxWidth: 300 }}>
                        {r.message || <span style={{ color: 'var(--muted-text)' }}>None</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
