import { useState } from 'react';
import { Info, X, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DemoBanner({ isDemo, isConfigured }) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || !isDemo) return null;

  return (
    <div className="demo-banner" role="status" aria-live="polite">
      <Info size={16} />
      <span>
        <strong>Demo Mode Active:</strong> Running with local sample content & mock storage. To connect live PostgreSQL & Auth, configure <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code>.
      </span>
      <Link to="/admin" style={{ marginLeft: 8 }}>Test Admin &rarr;</Link>
      <button
        onClick={() => setDismissed(true)}
        className="demo-banner-close"
        aria-label="Dismiss banner"
      >
        <X size={15} />
      </button>
    </div>
  );
}
