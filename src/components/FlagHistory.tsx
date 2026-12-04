// Spec 047 (CR-021, v1.19): "Bandeiras ao longo do tempo", inside the panel's História block.
// Hidden while loading, on any failure and with fewer than 2 flags (the current flag is already in the hero), like the neighbouring sections.
import { useRef } from 'react';
import { api } from '../api';
import type { FlagPeriod } from '../api/types';
import { useAsync } from '../hooks/useAsync';
import { safeHref } from '../lib/url';
import { formatYear } from '../lib/years';

/** "1889 - 1960", "1992 - em uso", "até 1889", "sem data" (null year = no date in Wikidata, never inferred). */
export function flagPeriod(f: Pick<FlagPeriod, 'start_year' | 'start_precision' | 'end_year' | 'end_precision'>): string {
  const a = f.start_year !== null ? formatYear(f.start_year, f.start_precision ?? 'exact') : null;
  const b = f.end_year !== null ? formatYear(f.end_year, f.end_precision ?? 'exact') : null;
  if (a && b) return a === b ? a : `${a} - ${b}`;
  if (a) return `${a} - em uso`;
  return b ? `até ${b}` : 'sem data';
}

// Commons' Special:FilePath serves a PNG thumbnail with ?width=.
const thumb = (u: string) => { const h = safeHref(u); return h ? `${h}${h.includes('?') ? '&' : '?'}width=320` : null; };

export function FlagHistory({ iso2 }: { iso2: string }) {
  const s = useAsync(() => api.flags(iso2), iso2);
  const row = useRef<HTMLUListElement>(null);
  if (s.status !== 'ok' || s.data.items.length < 2) return null;
  const { items, sources } = s.data;
  const scroll = (dir: number) => row.current?.scrollBy({ left: dir * row.current.clientWidth * 0.8 });
  return (
    <div className="flaghist">
      <div className="flaghist__head">
        <p className="sub">Bandeiras ao longo do tempo</p>
        <span className="flaghist__nav">
          <button type="button" onClick={() => scroll(-1)} aria-label="Bandeiras anteriores">‹</button>
          <button type="button" onClick={() => scroll(1)} aria-label="Próximas bandeiras">›</button>
        </span>
      </div>
      <ul className="flaghist__row" ref={row} tabIndex={0} aria-label="Bandeiras ao longo do tempo (role com as setas do teclado)">
        {items.map((f, i) => {
          const img = thumb(f.image_url);
          const page = safeHref(f.commons_page_url);
          return (
            <li key={`${f.image_url}-${i}`} className="flaghist__card">
              <div className="flaghist__img">{img && <img src={img} alt={`Bandeira: ${f.label}`} loading="lazy" />}</div>
              <p className="flaghist__label">{f.label}</p>
              <p className="flaghist__years mono">{flagPeriod(f)}</p>
              {page && <a href={page} target="_blank" rel="noreferrer noopener">Commons</a>}
            </li>
          );
        })}
      </ul>
      <p className="src">
        Imagens: Wikimedia Commons (licença de cada arquivo na página "Commons" de cada bandeira). Datas:{' '}
        {sources.filter((x) => x.id !== 'commons-flags').map((x) => x.title + (x.license ? ` (${x.license})` : '')).join(', ') || 'Wikidata'}.
        Bandeiras sem data no Wikidata ficam ao final, sem período.
      </p>
    </div>
  );
}
