import { useState } from 'react';
import { Upload, Plus, Trash2, Eye, EyeOff, Image as ImageIcon, Link as LinkIcon, Check, AlertCircle } from 'lucide-react';
import { useGallery } from '../../hooks/useGallery';

export default function GalleryPage() {
  const { photos, loading, addPhoto, removePhoto, editPhoto } = useGallery(false);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  // Direct image URL or file upload state
  const [imageUrl, setImageUrl] = useState('');
  const [caption, setCaption] = useState('');
  const [altText, setAltText] = useState('');

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMsg(null);
    setSuccessMsg(null);
    setUploading(true);

    const result = await addPhoto(file, {
      caption: caption || file.name.replace(/\.[^/.]+$/, ''),
      alt_text: altText || 'Wedding memory photo',
      display_order: photos.length + 1,
      is_visible: true,
    });

    setUploading(false);

    if (result.error) {
      setErrorMsg(result.error);
    } else {
      setSuccessMsg('Photo uploaded and added to gallery successfully!');
      setCaption('');
      setAltText('');
      e.target.value = '';
    }
  };

  const handleUrlAdd = async (e) => {
    e.preventDefault();
    if (!imageUrl.trim()) return;

    setErrorMsg(null);
    setSuccessMsg(null);
    setUploading(true);

    const result = await addPhoto(null, {
      public_url: imageUrl.trim(),
      caption: caption.trim() || null,
      alt_text: altText.trim() || 'Wedding photograph',
      display_order: photos.length + 1,
      is_visible: true,
    });

    setUploading(false);

    if (result.error) {
      setErrorMsg(result.error);
    } else {
      setSuccessMsg('Photo added to gallery successfully!');
      setImageUrl('');
      setCaption('');
      setAltText('');
    }
  };

  const handleDelete = async (photo) => {
    if (window.confirm('Are you sure you want to delete this photograph?')) {
      await removePhoto(photo.id, photo.storage_path);
    }
  };

  const handleToggleVisible = async (photo) => {
    await editPhoto(photo.id, { is_visible: !photo.is_visible });
  };

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Photo Gallery Manager</h1>
          <p className="admin-page-subtitle">
            Upload images (JPEG, PNG, WebP up to 5 MB) or add image links, set captions, and manage visibility.
          </p>
        </div>
      </div>

      {successMsg && (
        <div className="admin-alert-success" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Check size={18} /> {successMsg}
        </div>
      )}

      {errorMsg && (
        <div className="admin-alert-error" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <AlertCircle size={18} /> {errorMsg}
        </div>
      )}

      {/* Upload & Add Section */}
      <div className="admin-card">
        <h2 className="admin-card-title">Add New Photograph</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, marginTop: 18 }}>
          {/* Option A: Upload File */}
          <div style={{ border: '2px dashed var(--border-light)', padding: 24, borderRadius: 6, textAlign: 'center' }}>
            <Upload size={32} color="var(--antique-gold)" style={{ margin: '0 auto 12px' }} />
            <h4 style={{ fontSize: '1rem', marginBottom: 6 }}>Upload Image File</h4>
            <p style={{ fontSize: '0.78rem', color: 'var(--muted-text)', marginBottom: 16 }}>
              Supports JPG, PNG, WebP (max 5 MB).
            </p>

            <label className="btn-primary" style={{ display: 'inline-flex', cursor: 'pointer' }}>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileUpload}
                disabled={uploading}
                style={{ display: 'none' }}
              />
              {uploading ? 'Uploading...' : 'Choose File to Upload'}
            </label>
          </div>

          {/* Option B: Add by Public URL */}
          <form onSubmit={handleUrlAdd} style={{ padding: 20, border: '1px solid var(--border-light)', borderRadius: 6 }}>
            <h4 style={{ fontSize: '1rem', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
              <LinkIcon size={16} /> Or Add via Web Image URL
            </h4>
            <div style={{ marginBottom: 12 }}>
              <input
                className="admin-input"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                required
              />
            </div>
            <div style={{ marginBottom: 12 }}>
              <input
                className="admin-input"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Optional caption..."
              />
            </div>
            <button type="submit" disabled={uploading || !imageUrl.trim()} className="btn-gold" style={{ width: '100%' }}>
              Add to Gallery
            </button>
          </form>
        </div>
      </div>

      {/* Gallery Photos Grid */}
      <div className="admin-card">
        <div className="admin-card-header">
          <h2 className="admin-card-title">Current Gallery Photos ({photos.length})</h2>
        </div>

        {loading ? (
          <p style={{ padding: 20, color: 'var(--muted-text)' }}>Loading gallery photos...</p>
        ) : photos.length === 0 ? (
          <p style={{ padding: 20, color: 'var(--muted-text)' }}>No photos uploaded yet.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 20 }}>
            {photos.map((photo) => (
              <div
                key={photo.id}
                style={{
                  border: '1px solid var(--border-light)',
                  borderRadius: 4,
                  overflow: 'hidden',
                  backgroundColor: '#FCFAF6',
                  opacity: photo.is_visible ? 1 : 0.6,
                }}
              >
                <div style={{ height: 180, overflow: 'hidden', position: 'relative' }}>
                  <img
                    src={photo.public_url}
                    alt={photo.alt_text}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  {!photo.is_visible && (
                    <span style={{ position: 'absolute', top: 8, left: 8, backgroundColor: 'rgba(0,0,0,0.7)', color: 'white', padding: '2px 8px', fontSize: '0.7rem', borderRadius: 2 }}>
                      Hidden
                    </span>
                  )}
                </div>

                <div style={{ padding: 12 }}>
                  <p style={{ fontSize: '0.85rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginBottom: 4 }}>
                    {photo.caption || 'Untitled photo'}
                  </p>
                  <p style={{ fontSize: '0.74rem', color: 'var(--muted-text)', marginBottom: 12 }}>
                    Order: {photo.display_order}
                  </p>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: 8 }}>
                    <button
                      type="button"
                      onClick={() => handleToggleVisible(photo)}
                      style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.75rem', color: photo.is_visible ? 'var(--primary-green)' : 'var(--muted-text)' }}
                      title={photo.is_visible ? 'Hide from public invitation' : 'Show on public invitation'}
                    >
                      {photo.is_visible ? <Eye size={15} /> : <EyeOff size={15} />}
                      {photo.is_visible ? 'Visible' : 'Hidden'}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(photo)}
                      style={{ color: 'var(--error)', padding: 4 }}
                      title="Delete photograph"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
