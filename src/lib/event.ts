// Every detail of TPH Creatives Night lives here, so the site, the form and the
// emails all say the same thing.

export const EVENT = {
  name: "TPH Creatives Night",
  tagline: "A festive evening of music & arts",
  weekday: "Saturday",
  dateLabel: "19th December",
  dateShort: "19 Dec",
  time: "6PM",
  venue: "The Power House Int'l",
  eircode: "H91 P3Y7",
  // Saturday 19 December 2026, 6 PM Irish time (GMT, UTC+0 in winter).
  startIso: "2026-12-19T18:00:00Z",
  // Used only for calendar invites; the evening is planned to wrap around 9 PM.
  endIso: "2026-12-19T21:00:00Z",
  flyer: "/creatives-night-h91p3y7.jpg",
  instagram: "https://www.instagram.com/tphcreatives",
  youtube: "https://www.youtube.com/@tphcreativess",
  email: "tphcreatives@gmail.com",
  // Stored on each registration so the organiser desk can tell events apart.
  registrationLabel: "Creatives Night · Sat 19 Dec",
} as const;

export const EVENT_START = new Date(EVENT.startIso).getTime();

export const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(EVENT.eircode)}&z=15&output=embed`;
export const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(EVENT.eircode)}`;

const calStamp = (iso: string) => iso.replace(/[-:]/g, "").replace(/\.\d{3}/, "");

const CAL_DETAILS = `${EVENT.tagline}. ${EVENT.dateLabel} at ${EVENT.time}, ${EVENT.venue} (${EVENT.eircode}).`;

export const GOOGLE_CALENDAR = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
  EVENT.name,
)}&dates=${calStamp(EVENT.startIso)}/${calStamp(EVENT.endIso)}&details=${encodeURIComponent(
  CAL_DETAILS,
)}&location=${encodeURIComponent(`${EVENT.venue}, ${EVENT.eircode}`)}`;

export function icsFile() {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//TPH Creatives//Creatives Night//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:tph-creatives-night-2026@tphcreatives",
    `DTSTAMP:${calStamp(new Date().toISOString())}`,
    `DTSTART:${calStamp(EVENT.startIso)}`,
    `DTEND:${calStamp(EVENT.endIso)}`,
    `SUMMARY:${EVENT.name}`,
    `DESCRIPTION:${CAL_DETAILS}`,
    `LOCATION:${EVENT.venue}\\, ${EVENT.eircode}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT3H",
    "ACTION:DISPLAY",
    `DESCRIPTION:${EVENT.name} tonight at ${EVENT.time}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join("\r\n"))}`;
}

export const SHARE_TEXT = `${EVENT.name}: ${EVENT.tagline}. ${EVENT.weekday} ${EVENT.dateLabel}, ${EVENT.time} at ${EVENT.venue} (${EVENT.eircode}).`;
