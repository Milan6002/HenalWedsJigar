/**
 * Form validation helpers for EverAfter
 */

export function validateEmail(email) {
  if (!email) return false;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).trim());
}

export function validatePhone(phone) {
  if (!phone) return false;
  // Accepts digits, spaces, dashes, parentheses and optional leading +
  const cleaned = String(phone).replace(/[\s\-()]/g, '');
  return cleaned.length >= 7 && cleaned.length <= 16 && /^\+?[0-9]+$/.test(cleaned);
}

export function validateRsvpForm(formData) {
  const errors = {};

  // Guest name validation
  const trimmedName = (formData.guest_name || '').trim();
  if (!trimmedName) {
    errors.guest_name = 'Please provide your full name.';
  } else if (trimmedName.length > 100) {
    errors.guest_name = 'Name must be 100 characters or less.';
  }

  // At least one contact field (email or phone) is required
  const hasEmail = Boolean(formData.email && formData.email.trim());
  const hasPhone = Boolean(formData.phone && formData.phone.trim());

  if (!hasEmail && !hasPhone) {
    errors.contact = 'Please provide either an email address or a phone number so we can reach you.';
  } else {
    if (hasEmail && !validateEmail(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (hasPhone && !validatePhone(formData.phone.trim())) {
      errors.phone = 'Please enter a valid phone number.';
    }
  }

  // Attendance validation
  if (!formData.attendance || !['joyfully-accept', 'regretfully-decline'].includes(formData.attendance)) {
    errors.attendance = 'Please select whether you will be joining us.';
  }

  // Guest count validation
  const guestCount = parseInt(formData.guest_count, 10);
  if (formData.attendance === 'joyfully-accept') {
    if (isNaN(guestCount) || guestCount < 1 || guestCount > 10) {
      errors.guest_count = 'Please select a valid guest count (1 to 10).';
    }
  }

  // Message length check (max 1,000 characters per PRD)
  if (formData.message && formData.message.length > 1000) {
    errors.message = 'Message must be 1,000 characters or less.';
  }

  // Honeypot spam check (must be empty)
  if (formData.website_url && formData.website_url.trim().length > 0) {
    errors.spam = 'Bot submission detected.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
