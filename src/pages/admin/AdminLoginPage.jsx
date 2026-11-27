import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Lock, Mail, ArrowRight, ShieldCheck, Info } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { signIn, isConfigured } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/admin';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const result = await signIn(email, password);
    setLoading(false);

    if (result.error) {
      setError(result.error);
    } else {
      navigate(from, { replace: true });
    }
  };

  const handleDemoSignIn = async () => {
    setLoading(true);
    await signIn('admin@everafterwedding.com', 'demo-password');
    setLoading(false);
    navigate(from, { replace: true });
  };

  return (
    <div className="admin-login-wrapper">
      <div className="admin-login-box">
        <h1 className="admin-login-logo">EverAfter</h1>
        <p className="admin-login-subtitle">Wedding Invitation Administration</p>

        {!isConfigured && (
          <div style={{ backgroundColor: '#FAF2E3', border: '1px solid #EEDBB2', padding: 14, borderRadius: 4, textAlign: 'left', marginBottom: 20, fontSize: '0.82rem', color: '#7D5B18' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, marginBottom: 4 }}>
              <Info size={16} /> Local Demo Mode
            </div>
            Supabase credentials are not configured yet. You can sign in using one-click demo login below to inspect all administrator features.
          </div>
        )}

        {error && (
          <div className="admin-alert-error" style={{ textAlign: 'left' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
          <div style={{ marginBottom: 16 }}>
            <label className="admin-label" htmlFor="admin-email">Admin Email</label>
            <input
              id="admin-email"
              type="email"
              className="admin-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@everafterwedding.com"
              required={isConfigured}
            />
          </div>

          <div style={{ marginBottom: 24 }}>
            <label className="admin-label" htmlFor="admin-pass">Password</label>
            <input
              id="admin-pass"
              type="password"
              className="admin-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              required={isConfigured}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary"
            style={{ width: '100%' }}
          >
            {loading ? 'Signing in...' : 'Sign In to Dashboard'} <ArrowRight size={16} />
          </button>
        </form>

        {!isConfigured && (
          <div style={{ marginTop: 20, paddingTop: 20, borderTop: '1px solid var(--border-light)' }}>
            <button
              type="button"
              onClick={handleDemoSignIn}
              className="btn-gold"
              style={{ width: '100%' }}
            >
              <ShieldCheck size={16} /> One-Click Demo Admin Login
            </button>
          </div>
        )}

        <div style={{ marginTop: 28, fontSize: '0.82rem', color: 'var(--muted-text)' }}>
          <Link to="/" style={{ color: 'var(--antique-gold)' }}>&larr; Back to Public Invitation</Link>
        </div>
      </div>
    </div>
  );
}
