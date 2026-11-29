import { INVITATION } from '../constants/tokens';

function formatUtcCompact(iso: string): string {
  const date = new Date(iso);
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

export function getGoogleCalendarUrl(): string {
  const start = formatUtcCompact(INVITATION.eventStartIso);
  const end = formatUtcCompact(INVITATION.eventEndIso);
  const title = encodeURIComponent(
    `${INVITATION.groom} & ${INVITATION.bride} — Wedding Reception`,
  );
  const location = encodeURIComponent(
    `${INVITATION.venueName}, ${INVITATION.venueAddress}`,
  );
  const details = encodeURIComponent(
    `Wedding Reception of ${INVITATION.groom} & ${INVITATION.bride}. Hosted by ${INVITATION.hosts}.`,
  );
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&location=${location}&details=${details}`;
}

export function downloadIcsFile(): void {
  const start = formatUtcCompact(INVITATION.eventStartIso);
  const end = formatUtcCompact(INVITATION.eventEndIso);
  const now = formatUtcCompact(new Date().toISOString());

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//The Garden of Noor//Wedding Reception//EN',
    'BEGIN:VEVENT',
    `UID:garden-of-noor-20270125@noor.invite`,
    `DTSTAMP:${now}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${INVITATION.groom} & ${INVITATION.bride} — Wedding Reception`,
    `LOCATION:${INVITATION.venueName}, ${INVITATION.venueAddress}`,
    `DESCRIPTION:Wedding Reception of ${INVITATION.groom} & ${INVITATION.bride}.`,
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
