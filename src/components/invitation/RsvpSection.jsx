import { useState } from 'react';
import ScrollReveal from '../common/ScrollReveal';
import { Heart, Send, CheckCircle2 } from 'lucide-react';
import { validateRsvpForm } from '../../lib/validation';
import { submitRsvp } from '../../services/rsvpService';
import { translations } from '../../lib/i18n';

export default function RsvpSection({ lang }) {
  const [form, setForm] = useState({
    guest_name: '',
    email: '',
    phone: '',
    attendance: 'joyfully-accept',
    guest_count: 2,
    message: '',
    website_url: '', // Honeypot
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState(null);

  const t = translations[lang].rsvp;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name] || errors.contact) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        delete next.contact;
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError(null);

    const validation = validateRsvpForm(form);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setSubmitting(true);
    const result = await submitRsvp(form);
    setSubmitting(false);

    if (result.error) {
      setServerError(result.error);
    } else {
      setSubmitted(true);
      // Reset sensitive form input while retaining a clean confirmation
      setForm({
        guest_name: '',
        email: '',
        phone: '',
        attendance: 'joyfully-accept',
        guest_count: 2,
        message: '',
        website_url: '',
      });
    }
  };

  return (
    <section className="rsvp-section section-padding" id="rsvp">
      <div className="container rsvp-container">
        <div className="text-center">
          <ScrollReveal animation="fade-down">
            <p className="eyebrow light">{t.eyebrow}</p>
            <h2 className="section-title" style={{ color: 'var(--white)' }}>
              {t.heading}
            </h2>
            <p className="section-desc" style={{ color: '#E2DFD8' }}>
              {t.copy}
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal animation="fade-up" delay={150}>
          <div className="rsvp-form-card">
          {submitted ? (
            <div className="rsvp-success-banner" role="status">
              <CheckCircle2 size={44} style={{ color: 'var(--antique-gold-light)', margin: '0 auto 16px' }} />
              <h3>{t.successTitle}</h3>
              <p style={{ maxWidth: 480, margin: '0 auto 24px', lineHeight: 1.6 }}>
                {t.successDesc}
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="btn-gold"
              >
                {t.submitAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {/* Honeypot Field for anti-bot spam protection */}
              <div style={{ display: 'none' }} aria-hidden="true">
                <label htmlFor="website_url">Website URL (leave blank)</label>
                <input
                  id="website_url"
                  name="website_url"
                  type="text"
                  tabIndex="-1"
                  autoComplete="off"
                  value={form.website_url}
                  onChange={handleChange}
                />
              </div>

              {serverError && (
                <div style={{ backgroundColor: 'rgba(255, 100, 100, 0.2)', border: '1px solid #FF8A80', color: '#FFD7D7', padding: 14, borderRadius: 2, marginBottom: 20, fontSize: '0.88rem' }}>
                  {serverError}
                </div>
              )}

              <div className="rsvp-grid-form">
                <div className="form-field-group full-width">
                  <label className="form-label" htmlFor="guest_name">
                    {t.fullName} *
                  </label>
                  <input
                    id="guest_name"
                    name="guest_name"
                    className="form-input"
                    value={form.guest_name}
                    onChange={handleChange}
                    placeholder="e.g., Ananya & Rohan Patel"
                    required
                  />
                  {errors.guest_name && (
                    <span className="field-error-text">{errors.guest_name}</span>
                  )}
                </div>

                <div className="form-field-group">
                  <label className="form-label" htmlFor="email">
                    {t.email}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="form-input"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <span className="field-error-text">{errors.email}</span>
                  )}
                </div>

                <div className="form-field-group">
                  <label className="form-label" htmlFor="phone">
                    {t.phone}
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className="form-input"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                  />
                  {errors.phone && (
                    <span className="field-error-text">{errors.phone}</span>
                  )}
                </div>

                {errors.contact && (
                  <div className="full-width" style={{ marginTop: -10 }}>
                    <span className="field-error-text">{errors.contact}</span>
                  </div>
                )}

                <div className="form-field-group">
                  <label className="form-label" htmlFor="attendance">
                    {t.attendance} *
                  </label>
                  <select
                    id="attendance"
                    name="attendance"
                    className="form-select"
                    value={form.attendance}
                    onChange={handleChange}
                  >
                    <option value="joyfully-accept">{t.accept}</option>
                    <option value="regretfully-decline">{t.decline}</option>
                  </select>
                </div>

                <div className="form-field-group">
                  <label className="form-label" htmlFor="guest_count">
                    {t.guestCount} *
                  </label>
                  <select
                    id="guest_count"
                    name="guest_count"
                    className="form-select"
                    value={form.guest_count}
                    onChange={handleChange}
                    disabled={form.attendance === 'regretfully-decline'}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field-group full-width">
                  <label className="form-label" htmlFor="message">
                    {t.message}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="3"
                    className="form-textarea"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share a wish or blessing for the couple..."
                    maxLength={1000}
                  />
                  {errors.message && (
                    <span className="field-error-text">{errors.message}</span>
                  )}
                </div>
              </div>

              <p className="privacy-notice">{t.consent}</p>

              <div className="text-center">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-gold"
                  style={{ width: '100%', maxWidth: 300 }}
                >
                  {submitting ? t.submitting : (
                    <>
                      {t.submit} <Heart size={16} fill="currentColor" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
