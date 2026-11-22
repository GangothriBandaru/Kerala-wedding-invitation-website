import { useEffect, useId, useRef, useState } from 'react';
import { wedding, coupleNames } from '../../data/wedding';
import { Button } from './Button';

const pad = (n) => String(n).padStart(2, '0');
const toUTC = (d) =>
  `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(
    d.getUTCMinutes(),
  )}00Z`;

function eventDetails() {
  const start = new Date(wedding.dateISO);
  const end = new Date(start.getTime() + wedding.durationMinutes * 60_000);
  return {
    title: `Wedding of ${coupleNames}`,
    details: 'Muhurtham & Thalikettu. Your presence and blessings are our greatest gift.',
    location: [wedding.venue.name, ...wedding.venue.addressLines].join(', '),
    start,
    end,
  };
}

function googleUrl() {
  const e = eventDetails();
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: e.title,
    dates: `${toUTC(e.start)}/${toUTC(e.end)}`,
    details: e.details,
    location: e.location,
  });
  return `https://calendar.google.com/calendar/render?${p}`;
}

function downloadIcs() {
  const e = eventDetails();
  const esc = (s) => s.replace(/[,;\\]/g, (m) => `\\${m}`);
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Kerala Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${toUTC(e.start)}-wedding@invitation`,
    `DTSTAMP:${toUTC(new Date())}`,
    `DTSTART:${toUTC(e.start)}`,
    `DTEND:${toUTC(e.end)}`,
    `SUMMARY:${esc(e.title)}`,
    `DESCRIPTION:${esc(e.details)}`,
    `LOCATION:${esc(e.location)}`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    'DESCRIPTION:Wedding tomorrow',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'wedding-invitation.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** "Add to Calendar" button with a small menu: Google Calendar or .ics (Apple / Outlook). */
export function AddToCalendar({ variant = 'outline', className = '' }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => {
      if (e.type === 'keydown' && e.key !== 'Escape') return;
      if (e.type === 'pointerdown' && wrap.current?.contains(e.target)) return;
      setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  return (
    <div className={`atc ${className}`} ref={wrap}>
      <Button
        variant={variant}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((o) => !o)}
        icon="+"
      >
        Add to Calendar
      </Button>
      <div id={menuId} role="menu" className="atc__menu" hidden={!open}>
        <a role="menuitem" href={googleUrl()} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
          Google Calendar
        </a>
        <button
          role="menuitem"
          type="button"
          onClick={() => {
            downloadIcs();
            setOpen(false);
          }}
        >
          Apple / Outlook (.ics)
        </button>
      </div>
    </div>
  );
}
