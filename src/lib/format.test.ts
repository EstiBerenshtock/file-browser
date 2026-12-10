import { describe, expect, it } from 'vitest';
import { fileBadge, formatPercent, formatRelativeDate } from './format';

describe('fileBadge', () => {
  it('returns the extension in upper case', () => {
    expect(fileBadge('report.pdf')).toBe('PDF');
    expect(fileBadge('Photo.JPEG')).toBe('JPEG');
  });

  it('returns "" when the name has no extension', () => {
    expect(fileBadge('README')).toBe('');
    expect(fileBadge('.bashrc')).toBe('');
  });
});

describe('formatPercent', () => {
  it('formats 0.25 as "25%"', () => {
    expect(formatPercent(0.25)).toBe('25%');
  });
});

describe('formatRelativeDate', () => {
  const now = new Date('2026-12-10T12:00:00Z');
  const ago = (ms: number) => new Date(now.getTime() - ms);
  const SEC = 1000;
  const MIN = 60 * SEC;
  const HOUR = 60 * MIN;
  const DAY = 24 * HOUR;

  it('returns "—" for an invalid date', () => {
    expect(formatRelativeDate(new Date('not a date'), now)).toBe('—');
  });

  it('returns "just now" for a date in the future', () => {
    expect(formatRelativeDate(new Date(now.getTime() + 5 * MIN), now)).toBe('just now');
  });

  it('returns "just now" for less than 1 minute ago', () => {
    expect(formatRelativeDate(ago(0), now)).toBe('just now');
    expect(formatRelativeDate(ago(30 * SEC), now)).toBe('just now');
    expect(formatRelativeDate(ago(59 * SEC), now)).toBe('just now');
  });

  it('uses the singular for 1 minute and the plural otherwise', () => {
    expect(formatRelativeDate(ago(MIN), now)).toBe('1 minute ago');
    expect(formatRelativeDate(ago(5 * MIN), now)).toBe('5 minutes ago');
    expect(formatRelativeDate(ago(59 * MIN), now)).toBe('59 minutes ago');
  });

  it('uses the singular for 1 hour and the plural otherwise', () => {
    expect(formatRelativeDate(ago(HOUR), now)).toBe('1 hour ago');
    expect(formatRelativeDate(ago(3 * HOUR), now)).toBe('3 hours ago');
    expect(formatRelativeDate(ago(23 * HOUR), now)).toBe('23 hours ago');
  });

  it('uses the singular for 1 day and the plural otherwise', () => {
    expect(formatRelativeDate(ago(DAY), now)).toBe('1 day ago');
    expect(formatRelativeDate(ago(2 * DAY), now)).toBe('2 days ago');
  });
});
