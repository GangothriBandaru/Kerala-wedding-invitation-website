/* ==========================================================================
   WEDDING CONTENT — edit this file to personalise the whole website.

   Every value wrapped in [square brackets] is a PLACEHOLDER and must be
   replaced with confirmed details. Nothing here is real wedding information.
   ========================================================================== */

export const wedding = {
  /* ---------- The couple ---------- */
  groom: {
    firstName: "[Groom's Name]",
    fullName: "[Groom's Full Name]",
    initial: 'G',
    parents: "[Groom's Father] & [Groom's Mother]",
    hometown: '[Hometown, Kerala]',
    profession: '[Profession]',
    bio: '[A few warm lines about the groom — what he loves, what he is like, and what he is looking forward to.]',
  },
  bride: {
    firstName: "[Bride's Name]",
    fullName: "[Bride's Full Name]",
    initial: 'B',
    parents: "[Bride's Father] & [Bride's Mother]",
    hometown: '[Hometown, Kerala]',
    profession: '[Profession]',
    bio: '[A few warm lines about the bride — what she loves, what she is like, and what she is looking forward to.]',
  },

  /* ---------- Key date ----------
     PLACEHOLDER date & time (ISO 8601 with India offset). Used by the
     countdown and Add to Calendar. Replace with the confirmed Muhurtham. */
  dateISO: '2027-02-14T10:30:00+05:30',
  durationMinutes: 180,
  dateLabel: '[Day], [DD Month YYYY]',
  // Separate parts for the formal invitation's date band
  dateParts: { weekday: '[Day]', day: '[DD]', month: '[Month]', year: '[YYYY]' },
  malayalamDateLabel: '[Malayalam month & date — e.g. Kumbham 2]',

  /* ---------- Blessing & messages ---------- */
  blessing: 'Om Shri Ganeshaya Namah',
  heroTagline: 'Two families, one auspicious beginning',
  invitationMessage:
    'With the blessings of the Almighty and our beloved elders, we joyfully request the honour of your presence and blessings at the marriage of',
  // Shorter lines used by the formal invitation (section 03)
  invitationIntro: 'With the blessings of the Almighty and our beloved elders',
  invitationRequest: 'request the honour of your gracious presence at the wedding of their children',
  closingBlessing: 'Sarve Bhavantu Sukhinah',
  closingBlessingMeaning: 'May all be happy, may all be blessed.',
  thankYouMessage:
    'Your love and blessings mean the world to us. We look forward to celebrating this beautiful beginning with you.',
  signedBy: '[Both families’ names]',
  hashtag: '#[CoupleHashtag]',

  /* ---------- Families (formal invitation) ---------- */
  families: {
    bride: {
      label: 'Daughter of',
      parents: "[Bride's Father] & [Bride's Mother]",
      house: '[Family House Name]',
      place: '[Place, District]',
    },
    groom: {
      label: 'Son of',
      parents: "[Groom's Father] & [Groom's Mother]",
      house: '[Family House Name]',
      place: '[Place, District]',
    },
  },

  /* ---------- Venue ---------- */
  venue: {
    name: '[Wedding Venue Name]',
    hall: '[Auditorium / Temple Hall]',
    addressLines: ['[Street / Locality]', '[Town], [District]', 'Kerala [PIN]'],
    // Used for the embedded map and the Directions link. Replace with the
    // exact venue name + town, or with "lat,lng" coordinates.
    mapQuery: 'Kerala, India',
    notes: [
      { label: 'Parking', value: '[Parking details]' },
      { label: 'Nearest railway station', value: '[Station name, distance]' },
      { label: 'Nearest airport', value: '[Airport name, distance]' },
    ],
  },

  /* ---------- Celebrations (section 06) ---------- */
  events: [
    {
      id: 'mehendi',
      name: 'Mehendi',
      subtitle: 'Henna & flowers',
      date: '[Date]',
      time: '[Time]',
      place: '[Venue]',
      description: '[Short description — e.g. An afternoon of henna, flowers and laughter with family and friends.]',
    },
    {
      id: 'haldi-sangeet',
      name: 'Haldi & Sangeet',
      subtitle: 'Turmeric, music & dance',
      date: '[Date]',
      time: '[Time]',
      place: '[Venue]',
      description: '[Short description — e.g. A joyful haldi ceremony followed by an evening of music and dance.]',
    },
    {
      id: 'muhurtham',
      name: 'Wedding / Muhurtham',
      subtitle: 'The wedding',
      date: '[Date]',
      time: '[Muhurtham time]',
      place: '[Venue]',
      description: '[Short description — e.g. The auspicious Thalikettu, followed by the traditional sadya.]',
      highlight: true,
    },
    {
      id: 'reception',
      name: 'Reception',
      subtitle: 'An evening celebration',
      date: '[Date]',
      time: '[Time]',
      place: '[Venue]',
      description: '[Short description — e.g. An elegant evening to celebrate the newlyweds with friends and loved ones.]',
    },
  ],

  /* ---------- Ceremony details (section 07) ---------- */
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
    deadline: '[RSVP by date]',
    endpoint: '',
    contacts: [
      { name: '[Contact name]', phone: '[+91 XXXXX XXXXX]' },
      { name: '[Contact name]', phone: '[+91 XXXXX XXXXX]' },
    ],
  },
};

export const coupleNames = `${wedding.groom.firstName} & ${wedding.bride.firstName}`;
