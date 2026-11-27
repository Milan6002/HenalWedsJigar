/**
 * Add-to-Calendar utility: Google Calendar URL and iCalendar (.ics) download
 */

function formatIcsDateTime(dateObj) {
  return dateObj.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
}

export function generateGoogleCalendarUrl({ title, description, venueName, venueAddress, startTime, endTime }) {
  const start = new Date(startTime);
  const end = endTime ? new Date(endTime) : new Date(start.getTime() + 4 * 60 * 60 * 1000); // default 4 hrs

  const isoStart = formatIcsDateTime(start);
  const isoEnd = formatIcsDateTime(end);
  const location = [venueName, venueAddress].filter(Boolean).join(', ');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${isoStart}/${isoEnd}`,
    details: description || 'Celebrating the wedding with our family and friends.',
    location: location,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile({ title, description, venueName, venueAddress, startTime, endTime, coupleNames }) {
  const start = new Date(startTime);
  const end = endTime ? new Date(endTime) : new Date(start.getTime() + 4 * 60 * 60 * 1000);

  const isoStart = formatIcsDateTime(start);
  const isoEnd = formatIcsDateTime(end);
  const now = formatIcsDateTime(new Date());
  const location = [venueName, venueAddress].filter(Boolean).join(', ');

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//EverAfter Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:wedding-${start.getTime()}@everafter.invitation`,
    `DTSTAMP:${now}`,
    `DTSTART:${isoStart}`,
    `DTEND:${isoEnd}`,
    `SUMMARY:${title || `${coupleNames} Wedding`}`,
    `DESCRIPTION:${description || `Wedding celebration of ${coupleNames}`}`,
    `LOCATION:${location}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = window.URL.createObjectURL(blob);
  link.setAttribute('download', `${(coupleNames || 'wedding').replace(/\s+/g, '_')}_wedding.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
