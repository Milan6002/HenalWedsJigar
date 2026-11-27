import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24, textAlign: 'center', background: 'var(--bg-warm-ivory)' }}>
      <p className="eyebrow">404 · PAGE NOT FOUND</p>
      <h1 className="section-title">A Beautiful Detour</h1>
      <p style={{ maxWidth: 440, margin: '16px auto 32px', color: 'var(--muted-text)', fontSize: '1.1rem' }}>
        The page or ceremony link you are looking for does not exist or may have been moved.
      </p>
      <Link to="/" className="btn-primary">
        Return to Wedding Invitation
      </Link>
    </div>
  );
}
