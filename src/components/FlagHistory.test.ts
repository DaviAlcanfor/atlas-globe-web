import { describe, expect, it } from 'vitest';
import { flagPeriod } from './FlagHistory';

const f = (s: number | null, e: number | null, sp = 'exact', ep = 'exact') =>
  ({ start_year: s, end_year: e, start_precision: s === null ? null : sp, end_precision: e === null ? null : ep }) as Parameters<typeof flagPeriod>[0];

describe('flagPeriod', () => {
  it('formats ranges, ongoing and undated', () => {
    expect(flagPeriod(f(1889, 1960))).toBe('1889 - 1960');
    expect(flagPeriod(f(1889, 1889))).toBe('1889');
    expect(flagPeriod(f(1992, null))).toBe('1992 - em uso');
    expect(flagPeriod(f(null, null))).toBe('sem data');
    expect(flagPeriod(f(null, 1889))).toBe('até 1889');
    expect(flagPeriod(f(1600, 1700, 'century', 'century'))).toBe('século XVII - século XVII'.replace('XVII - século XVII', 'XVI - século XVII'));
    expect(flagPeriod(f(-300, -100, 'circa', 'circa'))).toBe('c. 300 a.C. - c. 100 a.C.');
  });
});
