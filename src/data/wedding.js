/* ==========================================================================
   WEDDING CONTENT — edit this file to personalise the whole website.

   Every value wrapped in [square brackets] is a PLACEHOLDER and must be
   replaced with confirmed details. Nothing here is real wedding information.
   ========================================================================== */

/* ---------- THE WEDDING DATE ----------
   PLACEHOLDER — change it here only. The opening, hero, countdown, venue,
   celebrations, calendar file and footer are all worked out from this line.
   Format: YYYY-MM-DDTHH:MM:SS+05:30 (India time, the Muhurtham). */
const WEDDING_DATE = '2027-02-14T10:30:00+05:30';

/** Parts of the date `offset` days from the wedding, in India time */
function dayParts(offset, opts) {
  const d = new Date(new Date(WEDDING_DATE).getTime() + offset * 86_400_000);
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', ...opts }).formatToParts(d);
  return Object.fromEntries(parts.map((x) => [x.type, x.value]));
}
const dayLabel = (offset, style) => {
  const x = dayParts(offset, { weekday: style, day: 'numeric', month: style, year: 'numeric' });
  return `${x.weekday}, ${x.day} ${x.month} ${x.year}`;
};
const longDate = (offset = 0) => dayLabel(offset, 'long');
const shortDate = (offset = 0) => dayLabel(offset, 'short');
const clock = () => {
  const x = dayParts(0, { hour: 'numeric', minute: '2-digit', hour12: true });
  return `${x.hour}:${x.minute} ${x.dayPeriod.toUpperCase()}`;
};
const dateRange = (from, to) => {
  const o = { day: 'numeric', month: 'long', year: 'numeric' };
  const a = dayParts(from, o);
  const b = dayParts(to, o);
  return `${a.month === b.month ? a.day : `${a.day} ${a.month}`} – ${b.day} ${b.month} ${b.year}`;
};

export const wedding = {
  /* ---------- The couple ---------- */
  groom: {
    firstName: 'Deepak',
    initial: 'D',
    family: 'Son of Vishnumurthy and Lakshmi',
    intro: '[Profession and workplace, with a short professional introduction to the groom.]',
  },
  bride: {
    firstName: 'Aparna',
    initial: 'A',
    family: 'Daughter of Prakash and Sirisha',
    intro: '[Profession and workplace, with a short professional introduction to the bride.]',
  },

  /* ---------- Dates (all derived from WEDDING_DATE above) ---------- */
  dateISO: WEDDING_DATE,
  durationMinutes: 180,
  dateLabel: longDate(),
  muhurthamLabel: `${longDate()} · ${clock()} onwards`,
  celebrationsLabel: dateRange(-2, 0),

  /* ---------- Blessing & messages ---------- */
  blessing: 'Om Shri Ganeshaya Namah',
  heroTagline: 'Two families, one auspicious beginning',
  invitationMessage:
    'With the blessings of the Almighty and our beloved elders, we joyfully request the honour of your presence and blessings at the marriage of',
  closingBlessing: 'Sarve Bhavantu Sukhinah',
  closingBlessingMeaning: 'May all be happy, may all be blessed.',
  thankYouMessage:
    'Your love and blessings mean the world to us. We look forward to celebrating this beautiful beginning with you.',
  footerHeading: 'We Await Your Gracious Presence',

  /* ---------- Venue ---------- */
  venue: {
    name: '[Wedding Venue Name]',
    hall: '[Auditorium / Temple Hall]',
    addressLines: ['[Street / Locality]', '[Town], [District]', 'Kerala [PIN]'],
    location: '[Town], Kerala', // short form for the footer
    // Used for the embedded map and the Directions link. Replace with the
    // exact venue name + town, or with "lat,lng" coordinates.
    mapQuery: 'Kerala, India',
    mapZoom: 7, // use about 15 once mapQuery is the real venue
    notes: [
      { label: 'Parking', value: '[Parking details]' },
      { label: 'Nearest railway station', value: '[Station name, distance]' },
      { label: 'Nearest airport', value: '[Airport name, distance]' },
    ],
  },

  /* ---------- Celebrations (section 04) ----------
     Dates are days before/after the wedding day. Times are placeholders. */
  events: [
    {
      id: 'mehendi',
      name: 'Mehendi',
      subtitle: 'Henna & flowers',
      date: shortDate(-2),
      time: '4:00 PM onwards',
      place: '[Venue]',
      description: 'An afternoon of henna, flowers and laughter with family and friends.',
    },
    {
      id: 'haldi-sangeet',
      name: 'Haldi & Sangeet',
      subtitle: 'Turmeric, music & dance',
      date: shortDate(-1),
      time: '10:00 AM onwards',
      place: '[Venue]',
      description: 'A joyful haldi ceremony followed by an evening of music and dance.',
    },
    {
      id: 'muhurtham',
      name: 'Wedding / Muhurtham',
      subtitle: 'The wedding',
      date: shortDate(0),
      time: `${clock()} onwards`,
      place: '[Venue]',
      description: 'The auspicious Thalikettu, followed by the traditional sadya.',
      highlight: true,
    },
    {
      id: 'reception',
      name: 'Reception',
      subtitle: 'An evening celebration',
      date: shortDate(0),
      time: '6:30 PM onwards',
      place: '[Venue]',
      description: 'An elegant evening to celebrate the newlyweds with friends and loved ones.',
    },
  ],

  /* ---------- Ceremony details (not currently on the page) ---------- */
  ceremony: {
    muhurthamTime: '[Muhurtham time, e.g. 10:30 AM – 11:15 AM]',
    nakshatram: '[Nakshatram]',
    arrival: '[Guest arrival time]',
    dressCode: '[Dress code — e.g. traditional Kerala attire / Kasavu]',
    sadya: '[Sadya time]',
    rituals: [
      {
        name: 'Ganapathi Pooja',
        text: 'Prayers to Lord Ganesha to remove obstacles and bless the day.',
      },
      {
        name: 'Thalikettu',
        text: 'The groom ties the sacred thali around the bride’s neck at the auspicious Muhurtham.',
      },
      {
        name: 'Pudavakoda',
        text: 'The groom presents the bride with a new pudava, symbolising care and commitment.',
      },
      {
        name: 'Kanyadanam',
        text: 'The bride’s father places her hand in the groom’s, entrusting her with love.',
      },
      {
        name: 'Pradakshinam',
        text: 'The couple walk around the lit nilavilakku, sealing their vows in its light.',
      },
      {
        name: 'Sadya',
        text: 'A traditional feast served on banana leaves for every guest.',
      },
    ],
  },

  /* ---------- RSVP ----------
     endpoint: leave empty to keep responses in the browser only (prototype).
     Set to a form backend URL (e.g. Formspree / Google Apps Script) to
     receive responses. */
  rsvp: {
    deadline: longDate(-21),
    endpoint: '',
    contacts: [
      { name: '[Contact name]', phone: '[+91 XXXXX XXXXX]' },
      { name: '[Contact name]', phone: '[+91 XXXXX XXXXX]' },
    ],
  },
};

export const coupleNames = `${wedding.groom.firstName} & ${wedding.bride.firstName}`;
