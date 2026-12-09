/**
 * Pure logic utilities for Jayapradeep & Sankarii's Wedding Invitation
 */

export interface EventSchedule {
  id: string;
  title: string;
  tamilTitle: string;
  dateStr: string;
  isoDate: string; // ISO 8601 string
  time: string;
  tamilTime: string;
  venue: string;
  location: string;
  description: string;
  googleMapsUrl: string;
}

export const WEDDING_EVENTS: EventSchedule[] = [
  {
    id: 'reception',
    title: 'Grand Reception',
    tamilTitle: 'திருமண வரவேற்பு',
    dateStr: 'Sunday, February 7, 2027',
    isoDate: '2027-02-07T18:30:00+05:30',
    time: '7:00 PM Onwards',
    tamilTime: 'மாலை 7:00 மணி முதல்',
    venue: 'Vysya Mahal',
    location: 'M56Q+6H5, Military Rd, Ammapet, Salem, Tamil Nadu 636003',
    description: 'An evening of celebration, musical feast, and blessing the newly betrothed couple.',
    googleMapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Vysya+Mahal,+Military+Rd,+Ammapet,+Salem,+Tamil+Nadu+636003'
  },
  {
    id: 'muhurtham',
    title: 'Subha Muhurtham (Wedding Ceremony)',
    tamilTitle: 'சுப முகூர்த்தம்',
    dateStr: 'Monday, February 8, 2027',
    isoDate: '2027-02-08T06:00:00+05:30',
    time: '6:00 AM – 7:15 AM',
    tamilTime: 'காலை 6:00 முதல் 7:15 மணி வரை',
    venue: 'Vysya Mahal',
    location: 'M56Q+6H5, Military Rd, Ammapet, Salem, Tamil Nadu 636003',
    description: 'Auspicious Vedic rituals, Mangalya Dharanam, Saptapadi around the sacred Agni with holy blessings.',
    googleMapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Vysya+Mahal,+Military+Rd,+Ammapet,+Salem,+Tamil+Nadu+636003'
  },
  {
    id: 'engagement',
    title: 'Engagement Ceremony',
    tamilTitle: 'நிச்சயதார்த்தம்',
    dateStr: 'Sunday, February 7, 2027',
    isoDate: '2027-02-07T18:30:00+05:30',
    time: '6:30 PM – 7:00 PM',
    tamilTime: 'மாலை 6:30 முதல் 7:00 மணி வரை',
    venue: 'Vysya Mahal',
    location: 'M56Q+6H5, Military Rd, Ammapet, Salem, Tamil Nadu 636003',
    description: 'A joyful engagement ceremony celebrating the couple and their families before the grand reception.',
    googleMapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Vysya+Mahal,+Military+Rd,+Ammapet,+Salem,+Tamil+Nadu+636003'
  }
];

export interface CountdownResult {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

/**
 * Calculates remaining time until target date
 */
export function calculateCountdown(targetDate: Date | string | number, currentDate: Date = new Date()): CountdownResult {
  const target = typeof targetDate === 'object' ? targetDate.getTime() : new Date(targetDate).getTime();
  const now = currentDate.getTime();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const seconds = Math.floor((diff / 1000) % 60);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  return { days, hours, minutes, seconds, isPast: false };
}

/**
 * Maps scroll fraction (0.0 to 1.0) to video timestamp (0.0 to duration)
 */
export function mapScrollToVideoTime(scrollFraction: number, duration: number): number {
  if (duration <= 0) return 0;
  const clamped = Math.max(0, Math.min(1, scrollFraction));
  // Keep slightly within duration bounds to avoid video freeze at the very end
  const maxSafeTime = Math.max(0, duration - 0.1);
  return Number((clamped * maxSafeTime).toFixed(3));
}

export interface StoryChapter {
  index: number;
  code: string;
  title: string;
  tamilTitle: string;
  subtitle: string;
  startProgress: number;
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    index: 0,
    code: '01',
    title: 'Temple Dawn',
    tamilTitle: 'கோவில் உதயம்',
    subtitle: 'Golden sunrise over the sacred Dravidian gopurams',
    startProgress: 0
  },
  {
    index: 1,
    code: '02',
    title: 'Sacred Threshold',
    tamilTitle: 'மங்கல வாசல்',
    subtitle: 'Stepping across mango-leaf toran and morning kolam',
    startProgress: 0.2
  },
  {
    index: 2,
    code: '03',
    title: 'Chettinad Mandapam',
    tamilTitle: 'திருமண மண்டபம்',
    subtitle: 'Courtyard banyan, ceremonial elephants, and sacred homam',
    startProgress: 0.42
  },
  {
    index: 3,
    code: '04',
    title: 'Mangala Isai',
    tamilTitle: 'மங்கல இசை',
    subtitle: 'Auspicious Nadaswaram and Thavil melodies',
    startProgress: 0.64
  },
  {
    index: 4,
    code: '05',
    title: 'Divine Union',
    tamilTitle: 'திருமண வாழ்த்து',
    subtitle: 'Eternal blessings for S. Jayapradeep & D. Sankarii',
    startProgress: 0.85
  }
];

/**
 * Resolves the active storytelling chapter for a normalized scroll progress [0..1]
 */
export function getStoryChapterForProgress(progress: number): StoryChapter {
  const clamped = Math.max(0, Math.min(1, progress));
  for (let i = STORY_CHAPTERS.length - 1; i >= 0; i--) {
    if (clamped >= STORY_CHAPTERS[i].startProgress) {
      return STORY_CHAPTERS[i];
    }
  }
  return STORY_CHAPTERS[0];
}

/**
 * Determines whether the 9:16 portrait video should fill edge-to-edge ('cover')
 * on portrait screens or use ambient cinema framing ('cinema') on landscape screens
 * so top/bottom storytelling subjects are never cropped.
 */
export function getVideoFrameMode(viewportWidth: number, viewportHeight: number): 'cover' | 'cinema' {
  if (viewportWidth <= 0 || viewportHeight <= 0) return 'cover';
  const aspectRatio = viewportWidth / viewportHeight;
  return aspectRatio < 0.85 ? 'cover' : 'cinema';
}

/**
 * Formats a Google Calendar URL for one-click calendar addition
 */
export function generateGoogleCalendarUrl(event: EventSchedule): string {
  const startDate = new Date(event.isoDate);
  // Default duration: 3 hours
  const endDate = new Date(startDate.getTime() + 3 * 60 * 60 * 1000);

  const formatGCalDate = (d: Date) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Wedding: S. Jayapradeep & D. Sankarii (${event.title})`,
    dates: `${formatGCalDate(startDate)}/${formatGCalDate(endDate)}`,
    details: `${event.description}\n\nCouple: S. Jayapradeep (Groom) & D. Sankarii (Bride)\nVenue: ${event.venue}, ${event.location}`,
    location: `${event.venue}, ${event.location}`
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Generates an iCalendar (.ics) string for downloading event calendar invites
 */
export function generateIcsContent(event: EventSchedule): string {
  const startDate = new Date(event.isoDate);
  const endDate = new Date(startDate.getTime() + 3 * 60 * 60 * 1000);
  const formatIcsDate = (d: Date) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//JayapradeepSankarii//WeddingInvitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${event.id}-jayapradeep-sankarii@wedding.invitation`,
    `DTSTAMP:${formatIcsDate(new Date())}`,
    `DTSTART:${formatIcsDate(startDate)}`,
    `DTEND:${formatIcsDate(endDate)}`,
    `SUMMARY:Wedding: S. Jayapradeep & D. Sankarii (${event.title})`,
    `DESCRIPTION:${event.description.replace(/\n/g, '\\n')}`,
    `LOCATION:${event.venue}, ${event.location}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');
}

/**
 * Validates guest RSVP submission
 */
export interface RsvpData {
  guestName: string;
  attendingEvent: 'both' | 'reception' | 'muhurtham';
  guestCount: number;
  message?: string;
  phoneOrEmail?: string;
}

export function validateRsvp(data: Partial<RsvpData>): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!data.guestName || data.guestName.trim().length < 2) {
    errors.guestName = 'Please enter your name (at least 2 characters)';
  }

  if (!data.attendingEvent || !['both', 'reception', 'muhurtham'].includes(data.attendingEvent)) {
    errors.attendingEvent = 'Please select which ceremony you will attend';
  }

  if (!data.guestCount || data.guestCount < 1 || data.guestCount > 20) {
    errors.guestCount = 'Guest count must be between 1 and 20';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}
