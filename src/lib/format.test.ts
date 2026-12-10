import { describe, expect, it } from 'vitest';
import { formatPercent } from './format';

describe('formatPercent', () => {
  it('formats 0.25 as "25%"', () => {
    expect(formatPercent(0.25)).toBe('25%');
  });
});
