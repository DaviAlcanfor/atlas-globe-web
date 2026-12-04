import { compact } from './currency';
import { pct } from './profile';

export interface TradeArcLine {
  iso: string; label: string; detail: string;
  name: string; out: number; inn: number; outShare?: number; inShare?: number; // spec 049: raw values behind the line (0 = that direction is absent)
}
interface Flow { iso2: string; value_usd: number; share?: number }

/**
 * Spec 040: the named line behind each trade arc. Same ranking as the arcs (destinations + origins summed by value, top `limit`),
 * so the legend and the globe never disagree. Arrow: "→" only exports, "←" only imports, "⇄" both.
 */
export function tradeArcLines(
  destinations: Flow[], origins: Flow[], selfName: string, nameOf: (iso2: string) => string | undefined, limit = 10,
): TradeArcLine[] {
  const m = new Map<string, { out: number; inn: number; outShare?: number; inShare?: number }>();
  for (const p of destinations) m.set(p.iso2, { out: p.value_usd, inn: 0, outShare: p.share });
  for (const p of origins) m.set(p.iso2, { ...(m.get(p.iso2) ?? { out: 0 }), inn: p.value_usd, inShare: p.share });
  return [...m].sort((a, b) => b[1].out + b[1].inn - (a[1].out + a[1].inn)).slice(0, limit).map(([iso, v]) => {
    const arrow = v.out && v.inn ? '⇄' : v.out ? '→' : '←';
    const parts = [v.out && `exporta US$ ${compact(v.out)}`, v.inn && `importa US$ ${compact(v.inn)}`].filter(Boolean);
    const name = nameOf(iso) ?? iso;
    return { iso, label: `${selfName} ${arrow} ${name}`, detail: parts.join(' · '), name, ...v };
  });
}

/** Spec 049: the summary card over a partner's flag on the globe. Only what the client already has; a missing direction/share is left out. */
export interface TradeMark { iso: string; title: string; exp?: string; imp?: string; aria: string }
export function tradeMarks(lines: TradeArcLine[], self: string): TradeMark[] {
  return lines.map((l) => {
    const side = (verb: string, v: number, share: number | undefined, what: string) =>
      v ? `${verb} US$ ${compact(v)}${share === undefined ? '' : ` · ${pct(share)} das ${what}`}` : undefined;
    const aria = [l.out && `${self} exporta US$ ${compact(l.out)}`, l.inn && `importa US$ ${compact(l.inn)}`].filter(Boolean).join(' e ');
    return {
      iso: l.iso, title: `${self} ⇄ ${l.name}`,
      exp: side('Exporta', l.out, l.outShare, 'exportações'), imp: side('Importa', l.inn, l.inShare, 'importações'),
      aria: aria ? `${l.name}: ${aria}` : l.name,
    };
  });
}
