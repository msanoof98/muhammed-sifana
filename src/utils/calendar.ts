import { INVITATION } from '../constants/tokens';

function formatUtcCompact(iso: string): string {
  const date = new Date(iso);
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function formatIstLocalCompact(iso: string): string {
  // Extracts YYYYMMDDTHHMMSS directly from ISO strings locked to +05:30 (Asia/Kolkata)
  const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/);
  if (match) {
    return `${match[1]}${match[2]}${match[3]}T${match[4]}${match[5]}${match[6]}`;
  }
  return formatUtcCompact(iso).replace(/Z$/, '');
}

export function getGoogleCalendarUrl(): string {
  // Explicit local wall-clock time locked with ctz=Asia/Kolkata (11:00–14:00 IST)
  const start = formatIstLocalCompact(INVITATION.eventStartIso);
  const end = formatIstLocalCompact(INVITATION.eventEndIso);
  const title = encodeURIComponent(
    `${INVITATION.groom} & ${INVITATION.bride} — Wedding Reception`,
  );
  const location = encodeURIComponent(
    `${INVITATION.venueName}, ${INVITATION.venueAddress}`,
  );
  const details = encodeURIComponent(
    `Wedding Reception of ${INVITATION.groom} & ${INVITATION.bride}. Hosted by ${INVITATION.hosts}.\nVenue: ${INVITATION.venueName}, ${INVITATION.venueAddress}\nGoogle Maps: ${INVITATION.mapsUrl}`,
  );
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&ctz=Asia/Kolkata&location=${location}&details=${details}`;
}

export function downloadIcsFile(): void {
  const startLocal = formatIstLocalCompact(INVITATION.eventStartIso);
  const endLocal = formatIstLocalCompact(INVITATION.eventEndIso);
  const now = formatUtcCompact(new Date().toISOString());

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//The Garden of Noor//Wedding Reception//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VTIMEZONE',
    'TZID:Asia/Kolkata',
    'BEGIN:STANDARD',
    'TZOFFSETFROM:+0530',
    'TZOFFSETTO:+0530',
    'TZNAME:IST',
    'DTSTART:19700101T000000',
    'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    'UID:muhammed-sanoof-sifana-20270125@noor.invite',
    `DTSTAMP:${now}`,
    `DTSTART;TZID=Asia/Kolkata:${startLocal}`,
    `DTEND;TZID=Asia/Kolkata:${endLocal}`,
    `SUMMARY:${INVITATION.groom} & ${INVITATION.bride} — Wedding Reception`,
    `LOCATION:${INVITATION.venueName}\\, ${INVITATION.venueAddress}`,
    `DESCRIPTION:Wedding Reception of ${INVITATION.groom} & ${INVITATION.bride}. Hosted by ${INVITATION.hosts}.\\nDirections: ${INVITATION.mapsUrl}`,
    `URL:${INVITATION.mapsUrl}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Muhammed-Sanoof-Sifana-Reception.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
