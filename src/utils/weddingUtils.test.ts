import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCountdown,
  mapScrollToVideoTime,
  getStoryChapterForProgress,
  getVideoFrameMode,
  generateGoogleCalendarUrl,
  generateIcsContent,
  validateRsvp,
  WEDDING_EVENTS
} from './weddingUtils.ts';

test('calculateCountdown correctly computes future remaining time', () => {
  const current = new Date('2026-02-02T00:00:00Z');
  const target = new Date('2026-02-08T06:00:00Z');
  const result = calculateCountdown(target, current);

  assert.equal(result.isPast, false);
  assert.equal(result.days, 6);
  assert.equal(result.hours, 6);
  assert.equal(result.minutes, 0);
  assert.equal(result.seconds, 0);
});

test('calculateCountdown handles past dates gracefully', () => {
  const current = new Date('2026-03-01T00:00:00Z');
  const target = new Date('2026-02-08T06:00:00Z');
  const result = calculateCountdown(target, current);

  assert.equal(result.isPast, true);
  assert.equal(result.days, 0);
  assert.equal(result.hours, 0);
});

test('mapScrollToVideoTime correctly interpolates and clamps video timestamps', () => {
  const duration = 10.0;

  assert.equal(mapScrollToVideoTime(0.0, duration), 0.0);
  assert.equal(mapScrollToVideoTime(0.5, duration), 4.95);
  // Clamped bounds
  assert.equal(mapScrollToVideoTime(-0.2, duration), 0.0);
  assert.equal(mapScrollToVideoTime(1.5, duration), 9.9);
});

test('getStoryChapterForProgress maps scroll depth to all five temple chapters', () => {
  assert.equal(getStoryChapterForProgress(-0.1).title, 'Temple Dawn');
  assert.equal(getStoryChapterForProgress(0.0).title, 'Temple Dawn');
  assert.equal(getStoryChapterForProgress(0.25).title, 'Sacred Threshold');
  assert.equal(getStoryChapterForProgress(0.5).title, 'Chettinad Mandapam');
  assert.equal(getStoryChapterForProgress(0.72).title, 'Mangala Isai');
  assert.equal(getStoryChapterForProgress(0.95).title, 'Divine Union');
  assert.equal(getStoryChapterForProgress(1.5).title, 'Divine Union');
});

test('getVideoFrameMode chooses full-bleed cover on portrait mobile and cinema on landscape desktop', () => {
  assert.equal(getVideoFrameMode(390, 844), 'cover');
  assert.equal(getVideoFrameMode(375, 667), 'cover');
  assert.equal(getVideoFrameMode(768, 1024), 'cover');
  assert.equal(getVideoFrameMode(1440, 900), 'cinema');
  assert.equal(getVideoFrameMode(1024, 768), 'cinema');
  assert.equal(getVideoFrameMode(844, 390), 'cinema');
});

test('generateGoogleCalendarUrl creates valid query params', () => {
  const receptionEvent = WEDDING_EVENTS[0];
  assert.equal(receptionEvent.dateStr, 'Sunday, February 7, 2027');
  assert.equal(receptionEvent.time, '7:00 PM Onwards');
  const url = generateGoogleCalendarUrl(receptionEvent);

  assert.match(url, /https:\/\/calendar\.google\.com\/calendar\/render\?/);
  assert.match(url, /text=Wedding/);
  assert.match(url, /Jayapradeep/);
  assert.match(url, /20270207/);
});

test('generateIcsContent creates standard VCALENDAR payload', () => {
  const muhurthamEvent = WEDDING_EVENTS[1];
  assert.equal(muhurthamEvent.dateStr, 'Monday, February 8, 2027');
  assert.equal(muhurthamEvent.time, '6:00 AM – 7:15 AM');
  const ics = generateIcsContent(muhurthamEvent);

  assert.match(ics, /BEGIN:VCALENDAR/);
  assert.match(ics, /SUMMARY:Wedding: S\. Jayapradeep & D\. Sankarii/);
  assert.match(ics, /DTSTART:20270208/);
  assert.match(ics, /END:VCALENDAR/);
});

test('validateRsvp properly enforces validation constraints', () => {
  const invalid = validateRsvp({});
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.guestName);

  const valid = validateRsvp({
    guestName: 'Karthik Raja',
    attendingEvent: 'both',
    guestCount: 2
  });
  assert.equal(valid.isValid, true);
});
