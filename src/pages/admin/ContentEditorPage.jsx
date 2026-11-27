import { useState, useEffect } from 'react';
import { Save, Check, AlertCircle, Upload, Image as ImageIcon } from 'lucide-react';
import { useWeddingContent } from '../../hooks/useWeddingContent';
import { uploadCouplePhoto } from '../../services/weddingContentService';

const DEFAULT_BRIDE_PHOTO = 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=85';
const DEFAULT_GROOM_PHOTO = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85';

export default function ContentEditorPage() {
  const { content, loading, saveContent } = useWeddingContent();
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [uploadingBride, setUploadingBride] = useState(false);
  const [uploadingGroom, setUploadingGroom] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [infoMessage, setInfoMessage] = useState(null);

  useEffect(() => {
    if (content) {
      setForm({
        ...content,
        couple_photo_1_url: content.couple_photo_1_url || DEFAULT_BRIDE_PHOTO,
        couple_photo_2_url: content.couple_photo_2_url || DEFAULT_GROOM_PHOTO,
      });
    }
  }, [content]);

  if (loading || !form) {
    return <p style={{ padding: 40 }}>Loading wedding content editor...</p>;
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setSaved(false);
  };

  const handlePhotoUpload = async (e, partnerKey) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMessage(null);
    setInfoMessage(null);
    if (partnerKey === 'bride') setUploadingBride(true);
    else setUploadingGroom(true);

    const { publicUrl, error } = await uploadCouplePhoto(file, partnerKey);

    if (partnerKey === 'bride') setUploadingBride(false);
    else setUploadingGroom(false);

    if (error) {
      setErrorMessage(error);
    } else if (publicUrl) {
      const fieldName = partnerKey === 'bride' ? 'couple_photo_1_url' : 'couple_photo_2_url';
      setForm((prev) => ({
        ...prev,
        [fieldName]: publicUrl,
      }));
      setSaved(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrorMessage(null);
    setInfoMessage(null);

    const res = await saveContent(form);
    setSaving(false);

    if (res.error) {
      setErrorMessage(res.error);
    } else {
      setSaved(true);
      if (res.note) {
        setInfoMessage(res.note);
      }
      setTimeout(() => setSaved(false), 5000);
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Content & Details Editor</h1>
          <p className="admin-page-subtitle">
            Update couple names, portrait photos, wedding schedule, story wording, venue details, and contact information.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={saving}
          className="btn-primary"
        >
          {saving ? 'Saving...' : <><Save size={16} /> Save Changes</>}
        </button>
      </div>

      {saved && (
        <div className="admin-alert-success" style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
          <Check size={18} /> Wedding content updated successfully!
        </div>
      )}

      {infoMessage && (
        <div className="admin-alert-info" style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, background: '#EFF6FF', border: '1px solid #BFDBFE', padding: '12px 16px', borderRadius: 8, color: '#1E40AF', fontSize: '0.9rem' }}>
          <AlertCircle size={18} /> {infoMessage}
        </div>
      )}

      {errorMessage && (
        <div className="admin-alert-error" style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
          <AlertCircle size={18} /> Error updating content: {errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* Section 1: Couple Names & Monogram */}
        <div className="admin-card">
          <h2 className="admin-card-title">Couple Information</h2>
          <div className="admin-form-grid" style={{ marginTop: 16 }}>
            <div>
              <label className="admin-label" htmlFor="couple_name_1">Partner 1 Full Name (Bride) *</label>
              <input
                id="couple_name_1"
                name="couple_name_1"
                className="admin-input"
                value={form.couple_name_1 || ''}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="admin-label" htmlFor="couple_name_2">Partner 2 Full Name (Groom) *</label>
              <input
                id="couple_name_2"
                name="couple_name_2"
                className="admin-input"
                value={form.couple_name_2 || ''}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="admin-label" htmlFor="initials">Couple Initials / Monogram *</label>
              <input
                id="initials"
                name="initials"
                className="admin-input"
                value={form.initials || ''}
                onChange={handleChange}
                placeholder="H & J"
                required
              />
            </div>

            <div>
              <label className="admin-label" htmlFor="family_line">Family / Host Blessing Line</label>
              <input
                id="family_line"
                name="family_line"
                className="admin-input"
                value={form.family_line || ''}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* Section 2: Couple Portraits & Arch Photos */}
        <div className="admin-card">
          <h2 className="admin-card-title">Couple Portraits (Royal Arch Photos)</h2>
          <p style={{ color: 'var(--muted-text)', fontSize: '0.9rem', marginTop: 4, marginBottom: 20 }}>
            Upload portraits from your computer/phone or enter direct image URLs. These appear inside the royal arch frames in the Couple section.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
            {/* Bride Portrait */}
            <div style={{ border: '1px solid #E5E7EB', borderRadius: 12, padding: 20, background: '#FAFAFA' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
                <div style={{ width: 90, height: 120, borderRadius: '45px 45px 8px 8px', overflow: 'hidden', border: '2px solid #D4AF37', flexShrink: 0, background: '#eee' }}>
                  <img
                    src={form.couple_photo_1_url || DEFAULT_BRIDE_PHOTO}
                    alt="Bride Portrait"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div>
                  <h4 style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--primary-green)' }}>Bride Portrait (કન્યા)</h4>
                  <p style={{ fontSize: '0.82rem', color: 'var(--muted-text)', marginTop: 2 }}>
                    {form.couple_name_1 || 'Henal'}
                  </p>
                  <label
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      marginTop: 10,
                      padding: '6px 14px',
                      background: 'var(--primary-green)',
                      color: '#fff',
                      borderRadius: 6,
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      fontWeight: 500,
                    }}
                  >
                    <Upload size={14} />
                    {uploadingBride ? 'Uploading...' : 'Upload Photo'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handlePhotoUpload(e, 'bride')}
                      style={{ display: 'none' }}
                      disabled={uploadingBride}
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="admin-label" htmlFor="couple_photo_1_url" style={{ fontSize: '0.85rem' }}>
                  Or enter Image URL
                </label>
                <input
                  id="couple_photo_1_url"
                  name="couple_photo_1_url"
                  className="admin-input"
                  style={{ fontSize: '0.85rem' }}
                  value={form.couple_photo_1_url || ''}
                  onChange={handleChange}
                  placeholder="https://..."
                />
              </div>
            </div>

            {/* Groom Portrait */}
            <div style={{ border: '1px solid #E5E7EB', borderRadius: 12, padding: 20, background: '#FAFAFA' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
                <div style={{ width: 90, height: 120, borderRadius: '45px 45px 8px 8px', overflow: 'hidden', border: '2px solid #D4AF37', flexShrink: 0, background: '#eee' }}>
                  <img
                    src={form.couple_photo_2_url || DEFAULT_GROOM_PHOTO}
                    alt="Groom Portrait"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div>
                  <h4 style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--primary-green)' }}>Groom Portrait (વરરાજા)</h4>
                  <p style={{ fontSize: '0.82rem', color: 'var(--muted-text)', marginTop: 2 }}>
                    {form.couple_name_2 || 'Jigar'}
                  </p>
                  <label
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      marginTop: 10,
                      padding: '6px 14px',
                      background: 'var(--primary-green)',
                      color: '#fff',
                      borderRadius: 6,
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      fontWeight: 500,
                    }}
                  >
                    <Upload size={14} />
                    {uploadingGroom ? 'Uploading...' : 'Upload Photo'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handlePhotoUpload(e, 'groom')}
                      style={{ display: 'none' }}
                      disabled={uploadingGroom}
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="admin-label" htmlFor="couple_photo_2_url" style={{ fontSize: '0.85rem' }}>
                  Or enter Image URL
                </label>
                <input
                  id="couple_photo_2_url"
                  name="couple_photo_2_url"
                  className="admin-input"
                  style={{ fontSize: '0.85rem' }}
                  value={form.couple_photo_2_url || ''}
                  onChange={handleChange}
                  placeholder="https://..."
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Date & Timezone */}
        <div className="admin-card">
          <h2 className="admin-card-title">Wedding Date & Timezone</h2>
          <div className="admin-form-grid" style={{ marginTop: 16 }}>
            <div>
              <label className="admin-label" htmlFor="wedding_at">Wedding Ceremony Date & Time *</label>
              <input
                id="wedding_at"
                name="wedding_at"
                type="datetime-local"
                className="admin-input"
                value={form.wedding_at ? form.wedding_at.substring(0, 16) : '2026-12-13T11:00'}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="admin-label" htmlFor="timezone">Timezone (default Asia/Kolkata)</label>
              <select
                id="timezone"
                name="timezone"
                className="admin-select"
                value={form.timezone || 'Asia/Kolkata'}
                onChange={handleChange}
              >
                <option value="Asia/Kolkata">Asia/Kolkata (IST +5:30)</option>
                <option value="UTC">UTC (+0:00)</option>
                <option value="America/New_York">America/New_York (EST)</option>
                <option value="Europe/London">Europe/London (GMT/BST)</option>
                <option value="Asia/Dubai">Asia/Dubai (GST +4:00)</option>
                <option value="Asia/Singapore">Asia/Singapore (SGT +8:00)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 4: Story & Text */}
        <div className="admin-card">
          <h2 className="admin-card-title">Hero & Story Copy</h2>
          <div className="admin-form-grid" style={{ marginTop: 16 }}>
            <div className="admin-form-full">
              <label className="admin-label" htmlFor="hero_title">Hero Eyebrow Tagline</label>
              <input
                id="hero_title"
                name="hero_title"
                className="admin-input"
                value={form.hero_title || ''}
                onChange={handleChange}
              />
            </div>

            <div className="admin-form-full">
              <label className="admin-label" htmlFor="hero_subtitle">Hero Invitation Line</label>
              <input
                id="hero_subtitle"
                name="hero_subtitle"
                className="admin-input"
                value={form.hero_subtitle || ''}
                onChange={handleChange}
              />
            </div>

            <div className="admin-form-full">
              <label className="admin-label" htmlFor="story_heading">Story Section Heading</label>
              <input
                id="story_heading"
                name="story_heading"
                className="admin-input"
                value={form.story_heading || ''}
                onChange={handleChange}
              />
            </div>

            <div className="admin-form-full">
              <label className="admin-label" htmlFor="story_text">Story Narrative Copy</label>
              <textarea
                id="story_text"
                name="story_text"
                rows="4"
                className="admin-textarea"
                value={form.story_text || ''}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* Section 5: Venue & Contact */}
        <div className="admin-card">
          <h2 className="admin-card-title">Venue & Contact</h2>
          <div className="admin-form-grid" style={{ marginTop: 16 }}>
            <div>
              <label className="admin-label" htmlFor="venue_name">Venue Name *</label>
              <input
                id="venue_name"
                name="venue_name"
                className="admin-input"
                value={form.venue_name || ''}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="admin-label" htmlFor="directions_url">Google Maps Directions URL</label>
              <input
                id="directions_url"
                name="directions_url"
                className="admin-input"
                value={form.directions_url || ''}
                onChange={handleChange}
                placeholder="https://maps.google.com/?q=..."
              />
            </div>

            <div className="admin-form-full">
              <label className="admin-label" htmlFor="venue_address">Full Postal Address *</label>
              <input
                id="venue_address"
                name="venue_address"
                className="admin-input"
                value={form.venue_address || ''}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="admin-label" htmlFor="contact_email">Contact Email</label>
              <input
                id="contact_email"
                name="contact_email"
                type="email"
                className="admin-input"
                value={form.contact_email || ''}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="admin-label" htmlFor="contact_phone">Contact Phone</label>
              <input
                id="contact_phone"
                name="contact_phone"
                className="admin-input"
                value={form.contact_phone || ''}
                onChange={handleChange}
              />
            </div>

            <div className="admin-form-full">
              <label className="admin-label" htmlFor="footer_text">Footer Bottom Note</label>
              <input
                id="footer_text"
                name="footer_text"
                className="admin-input"
                value={form.footer_text || ''}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 40 }}>
          <button
            type="submit"
            disabled={saving}
            className="btn-primary"
            style={{ minWidth: 200 }}
          >
            {saving ? 'Saving...' : <><Save size={16} /> Save Changes</>}
          </button>
        </div>
      </form>
    </div>
  );
}
