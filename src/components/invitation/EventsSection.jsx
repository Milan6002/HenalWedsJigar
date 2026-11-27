import ScrollReveal from '../common/ScrollReveal';
import MandalaOrnament from '../common/MandalaOrnament';
import { Calendar, Clock, MapPin, Heart, Sparkles, Sun, Music, Utensils, Download } from 'lucide-react';
import { formatLongDate } from '../../lib/dateTime';
import { generateGoogleCalendarUrl, downloadIcsFile } from '../../lib/calendar';
import { translations } from '../../lib/i18n';

const ICON_MAP = {
  Heart: Heart,
  Sparkles: Sparkles,
  Sun: Sun,
  Music: Music,
  Utensils: Utensils,
};

export default function EventsSection({ events, content, lang }) {
  const t = translations[lang].events;

  const handleDownloadIcs = (event) => {
    const coupleNames = `Henal & Jigar`;
    const startIso = `${event.event_date}T${convertTo24Hr(event.start_time)}:00+05:30`;
    const endIso = event.end_time ? `${event.event_date}T${convertTo24Hr(event.end_time)}:00+05:30` : null;

    downloadIcsFile({
      title: `${event.title} - ${coupleNames} Wedding`,
      description: event.description,
      venueName: event.venue_name,
      venueAddress: event.venue_address,
      startTime: startIso,
      endTime: endIso,
      coupleNames,
    });
  };

  const getGoogleCalendarHref = (event) => {
    const coupleNames = `Henal & Jigar`;
    const startIso = `${event.event_date}T${convertTo24Hr(event.start_time)}:00+05:30`;
    const endIso = event.end_time ? `${event.event_date}T${convertTo24Hr(event.end_time)}:00+05:30` : null;

    return generateGoogleCalendarUrl({
      title: `${event.title} - ${coupleNames}`,
      description: event.description,
      venueName: event.venue_name,
      venueAddress: event.venue_address,
      startTime: startIso,
      endTime: endIso,
    });
  };

  return (
    <section className="events-section section-padding" id="celebrations">
      <div className="container">
        <div className="text-center">
          <ScrollReveal animation="fade-down">
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 className="section-title">{t.heading}</h2>
            <p className="section-desc">{t.intro}</p>
            <MandalaOrnament />
          </ScrollReveal>
        </div>

        <div className="events-grid">
          {events.map((event, idx) => {
            const IconComponent = ICON_MAP[event.icon_name] || Sparkles;

            return (
              <ScrollReveal
                key={event.id || idx}
                animation={idx % 2 === 0 ? 'fade-up' : 'fade-up'}
                delay={idx * 120}
              >
                <article className="event-card" style={{ height: '100%' }}>
                  <span className="event-number-tag">0{idx + 1}</span>

                  <div>
                    <div className="event-icon-wrapper">
                      <IconComponent size={22} />
                    </div>

                    <p className="event-time-badge">
                      <Calendar size={13} /> {formatLongDate(event.event_date, content?.timezone)}
                    </p>

                    <p className="event-time-badge" style={{ color: 'var(--muted-text)', marginBottom: 14 }}>
                      <Clock size={13} /> {event.start_time} {event.end_time ? `– ${event.end_time}` : ''}
                    </p>

                    <h3 className="event-title">{event.title}</h3>
                    <p className="event-desc">{event.description}</p>
                  </div>

                  <div>
                    <div className="event-actions">
                      {event.directions_url && (
                        <a
                          href={event.directions_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="event-action-link"
                        >
                          <MapPin size={14} /> {t.directions}
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function convertTo24Hr(timeStr) {
  if (!timeStr) return '12:00';
  const match = timeStr.match(/(\d+):(\d+)\s*(AM|PM)?/i);
  if (!match) return '12:00';

  let hours = parseInt(match[1], 10);
  const minutes = match[2];
  const period = match[3]?.toUpperCase();

  if (period === 'PM' && hours < 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;

  return `${String(hours).padStart(2, '0')}:${minutes}`;
}
