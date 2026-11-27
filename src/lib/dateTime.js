/**
 * Timezone and Date-Time utilities for EverAfter
 * Centralizes date/time formatting with explicit Asia/Kolkata timezone support.
 */

export const DEFAULT_TIMEZONE = 'Asia/Kolkata';

/**
 * Calculates countdown units from now to the wedding date.
 * If wedding date has passed, zeroes out all units.
 */
export function calculateCountdown(targetDateString) {
  if (!targetDateString) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const targetTime = new Date(targetDateString).getTime();
  const now = Date.now();
  const distance = targetTime - now;

  if (isNaN(distance) || distance <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  return {
    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
    hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((distance % (1000 * 60)) / 1000),
    isPast: false,
  };
}

/**
 * Formats a date string into readable format: "14 February 2027"
 */
export function formatLongDate(dateString, timeZone = DEFAULT_TIMEZONE) {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;

  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone,
  }).format(date);
}

/**
 * Formats date into day of week: "Sunday"
 */
export function formatDayOfWeek(dateString, timeZone = DEFAULT_TIMEZONE) {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return '';

  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    timeZone,
  }).format(date);
}

/**
 * Extracts day, month, year components for display cards
 */
export function getDateParts(dateString, timeZone = DEFAULT_TIMEZONE) {
  if (!dateString) return { day: '14', month: 'FEB', year: '2027' };
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return { day: '14', month: 'FEB', year: '2027' };

  const day = new Intl.DateTimeFormat('en-IN', { day: '2-digit', timeZone }).format(date);
  const month = new Intl.DateTimeFormat('en-IN', { month: 'short', timeZone }).format(date).toUpperCase();
  const year = new Intl.DateTimeFormat('en-IN', { year: 'numeric', timeZone }).format(date);

  return { day, month, year };
}
