import { useState, type ComponentType, type ReactNode } from 'react';
import Link from 'next/link';
import { Binoculars } from '@phosphor-icons/react/dist/csr/Binoculars';
import { CaretUp } from '@phosphor-icons/react/dist/csr/CaretUp';
import { Flag } from '@phosphor-icons/react/dist/csr/Flag';
import { Scales } from '@phosphor-icons/react/dist/csr/Scales';
import { Stack } from '@phosphor-icons/react/dist/csr/Stack';
import { Trophy } from '@phosphor-icons/react/dist/csr/Trophy';
import { Hint } from './Hint';
import { FlagName } from './Block';
import { PartnerDetail } from './Trade';
import type { TradeArcLine } from '../lib/tradeArcs';
import { regimeGroups } from '../lib/regimes';
import { STREETVIEW, STREETVIEW_SOURCE } from '../lib/streetview';
import type { LayerId } from '../types';

// spec 028: one vertical rail at the bottom left, each button with its icon and its name.
// plano §3.4: the map layers sit behind one "Camadas" button that names the current layer; time travel keeps its own button;
// the site pages moved to the top (Shell) and "Estados"/"Comércio" to the country panel. On phones the menu also lists the pages.
type IconType = ComponentType<{ size?: number; weight?: 'light'; 'aria-hidden'?: boolean }>;

interface Props {
  layer: LayerId;
  onChange: (l: LayerId) => void;
  regimes: Map<string, string>;
  flagsLoading?: boolean; // the flag layer's atlas is still downloading
  trade?: { iso2: string; self: string; lines: TradeArcLine[]; hot: string | null; onHot: (iso: string | null) => void; open: string | null; onOpen: (iso: string | null) => void }; // spec 029 phase 3: legend of the trade arcs, while they are on (toggled in the panel)
  ranking?: ReactNode; // spec 027: the ranking layer's controls, shown while that layer is on
  time: ReactNode; // the time travel button
  pages: ReactNode; // links to the site pages: listed in the menu on phones only (desktop has them at the top)
}

const LAYERS: { id: LayerId; label: string; icon: IconType }[] = [
  { id: 'content', label: 'Padrão', icon: Stack },
  { id: 'regime', label: 'Regime político', icon: Scales },
  { id: 'flags', label: 'Bandeiras', icon: Flag },
  { id: 'geoguessr', label: 'GeoGuessr', icon: Binoculars },
  { id: 'ranking', label: 'Ranking', icon: Trophy },
];

// spec 040: the (i) beside the trade legend title. Fixed text.
const COMERCIO_INFO = 'Liga o país selecionado aos 10 parceiros que mais compram ou vendem para ele (mercadorias, fonte BACI/CEPII). A lista ao lado diz quem é quem e quanto; a seta mostra o sentido: → exporta, ← importa, ⇄ os dois.';

const svCount = (l: string) => Object.values(STREETVIEW).filter((v) => v === l).length;

/** One button of the rail, icon + name (icons alone were hard to guess): a toggle (`onClick` + `pressed`) or a link (`href`). */
export function RailButton({ label, icon: Ico, pressed, onClick, href }: { label: string; icon: IconType; pressed?: boolean; onClick?: () => void; href?: string }) {
  const body = <><Ico size={16} weight="light" aria-hidden />{label}</>;
  const btn = href
    ? <Link className="rail__btn" href={href}>{body}</Link>
    : <button type="button" className="rail__btn" aria-pressed={pressed} onClick={onClick}>{body}</button>;
  return btn;
}

export function LayerToggle({ layer, onChange, regimes, flagsLoading, trade, ranking, time, pages }: Props) {
  const groups = regimeGroups(regimes);
  const [open, setOpen] = useState(false);
  const current = LAYERS.find((l) => l.id === layer)!;
  return (
    <div className="layer-toggle" data-open={open} onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false); }}>
      <div className="layer-toggle__stack">
        {/* any pick inside closes the menu */}
        <nav id="rail" className="rail" aria-label="Camadas do mapa" onClick={(e) => (e.target as Element).closest('button:not(.hint), a') && setOpen(false)}>
          <div className="rail__group" role="group" aria-label="Camada do mapa">
            {LAYERS.map((l) => (
              <RailButton key={l.id} label={l.label} icon={l.icon} pressed={layer === l.id} onClick={() => onChange(l.id)} />
            ))}
          </div>
          <div className="rail__group rail__group--phone">{time}{pages}</div>
        </nav>
        <button type="button" className="layer-toggle__menu" aria-expanded={open} aria-controls="rail" onClick={() => setOpen((o) => !o)}>
          <current.icon size={16} weight="light" aria-hidden />
          <span>Camadas<span className="layer-toggle__current">: {current.label}</span></span>
          <CaretUp className="layer-toggle__caret" size={12} weight="light" aria-hidden />
        </button>
        <div className="rail__group layer-toggle__time">{time}</div>
      </div>
      <div className="layer-toggle__aside">
        {layer === 'flags' && flagsLoading && (
          <p className="legend" role="status"><span className="spinner" aria-hidden="true" /> Carregando bandeiras…</p>
        )}
        {layer === 'geoguessr' && (
          <ul className="legend">
            <li><i style={{ background: 'var(--c-ice)' }} />Street View público<span className="legend__n">{svCount('full')}</span></li>
            <li><i style={{ background: 'var(--c-ice-mid)' }} />Cobertura restrita<span className="legend__n">{svCount('partial')}</span></li>
            <li><i className="legend__none" />sem cobertura oficial</li>
            <li className="legend__warn">
              Fonte: <a href={STREETVIEW_SOURCE.url} target="_blank" rel="noreferrer noopener">{STREETVIEW_SOURCE.title}</a> · {STREETVIEW_SOURCE.license} · consultado em {STREETVIEW_SOURCE.retrieved}
            </li>
          </ul>
        )}
        {layer === 'ranking' && ranking}
        {trade && (
          <section className="legend legend--trade" aria-label="Linhas de comércio no globo">
            <h2 className="legend__h">Comércio de {trade.self} <Hint k="Comércio" text={COMERCIO_INFO} /></h2>
            <ul>
              {trade.lines.map((l) => (
                <li key={l.iso} className={trade.hot === l.iso ? 'is-hot' : undefined} onMouseEnter={() => trade.onHot(l.iso)} onMouseLeave={() => trade.onHot(null)}
                  onFocus={() => trade.onHot(l.iso)} onBlur={() => trade.onHot(null)}>
                  <button type="button" className="legend__line" aria-expanded={trade.open === l.iso} onClick={() => trade.onOpen(trade.open === l.iso ? null : l.iso)}>
                    <FlagName iso={l.iso} name={l.label} /><span className="legend__n">{l.detail}</span>
                  </button>
                  {trade.open === l.iso && <PartnerDetail iso2={trade.iso2} partner={l.iso} self={trade.self} />}
                </li>
              ))}
            </ul>
          </section>
        )}
        {layer === 'regime' && (
          <ul className="legend">
            {groups.length === 0 && <li>Sem dados de regime</li>}
            {groups.map((g) => (
              <li key={g.label} title={g.members.length > 1 ? g.members.join(', ') : undefined}>
                <i style={{ background: g.color }} />{g.label}<span className="legend__n">{g.count}</span>
              </li>
            ))}
            <li><i className="legend__none" />sem dados</li>
            {/* TODO: remove once the API sources its regime text (today it comes from an unverified legacy seed) */}
            {groups.length > 0 && <li className="legend__warn">Texto de regime não verificado (seed legado).</li>}
          </ul>
        )}
      </div>
    </div>
  );
}
