import { describe, expect, it } from 'vitest';
import { tradeArcLines, tradeMarks } from './tradeArcs';

const names: Record<string, string> = { CN: 'China', US: 'Estados Unidos', AR: 'Argentina' };

describe('tradeArcLines (spec 040)', () => {
  it('names the line, picks the arrow by direction and ranks by combined value', () => {
    const l = tradeArcLines(
      [{ iso2: 'CN', value_usd: 90e9 }, { iso2: 'US', value_usd: 40e9 }],
      [{ iso2: 'US', value_usd: 45e9 }, { iso2: 'AR', value_usd: 5e9 }],
      'Brasil', (i) => names[i], 2);
    expect(l.map((x) => x.iso)).toEqual(['CN', 'US']);
    expect(l[0]).toMatchObject({ iso: 'CN', label: 'Brasil → China', detail: 'exporta US$ 90 bi' });
    expect(l[1]!.label).toBe('Brasil ⇄ Estados Unidos');
    expect(l[1]!.detail).toBe('exporta US$ 40 bi · importa US$ 45 bi');
  });
  it('falls back to the iso code and marks import-only', () => {
    expect(tradeArcLines([], [{ iso2: 'ZZ', value_usd: 2e6 }], 'Brasil', () => undefined)[0]!.label).toBe('Brasil ← ZZ');
  });
});

describe('tradeMarks (spec 049)', () => {
  const lines = tradeArcLines(
    [{ iso2: 'CN', value_usd: 90e9, share: 0.2 }, { iso2: 'US', value_usd: 40e9, share: 0.1 }],
    [{ iso2: 'US', value_usd: 45e9, share: 0.15 }], 'Brasil', (i) => names[i]);
  it('builds the card from the values and shares the client already has', () => {
    const [cn, us] = tradeMarks(lines, 'Brasil');
    expect(cn).toEqual({ iso: 'CN', title: 'Brasil ⇄ China', exp: 'Exporta US$ 90 bi · 20,0% das exportações', imp: undefined, aria: 'China: Brasil exporta US$ 90 bi' });
    expect(us!.imp).toBe('Importa US$ 45 bi · 15,0% das importações');
    expect(us!.aria).toBe('Estados Unidos: Brasil exporta US$ 40 bi e importa US$ 45 bi');
  });
  it('leaves the share out when the API gave none', () => {
    const m = tradeMarks(tradeArcLines([{ iso2: 'CN', value_usd: 9e9 }], [], 'Brasil', (i) => names[i]), 'Brasil');
    expect(m[0]!.exp).toBe('Exporta US$ 9 bi');
  });
});
