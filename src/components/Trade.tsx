// Spec 029 phase 2: "O que exporta" and "Com quem negocia" (BACI, CEPII). The route is not in the contract yet: any failure
// (404, route missing, network) hides both sections, with no banner.
import Link from 'next/link';
import type { ReactNode } from 'react';
import { api } from '../api';
import type { CountryTrade, PartnerTrade } from '../api/types';
import { useAsync } from '../hooks/useAsync';
import { compact } from '../lib/currency';
import { pct } from '../lib/profile';
import { safeHref } from '../lib/url';
import { countryPath } from '../state';
import { FlagName } from './Block';
import { Section } from './Section';

// One request per country per page load, shared by the panel and the globe arcs (Shell). Failures are cached too: no retry storm on a 404.
const cache = new Map<string, Promise<CountryTrade>>();
export const loadTrade = (iso2: string) => { let p = cache.get(iso2); if (!p) cache.set(iso2, (p = api.trade(iso2))); return p; };

// spec 049: the partner detail is fetched only when one is opened (legend line or globe flag); the globe card reuses the same promise.
const partnerCache = new Map<string, Promise<PartnerTrade>>();
export const loadPartnerTrade = (iso2: string, partner: string) => {
  const k = `${iso2}/${partner}`;
  let p = partnerCache.get(k);
  if (!p) partnerCache.set(k, (p = api.partnerTrade(iso2, partner)));
  return p;
};

const regionNames = new Intl.DisplayNames(['pt-BR'], { type: 'region' });
const nameOf = (iso: string) => { try { return regionNames.of(iso) ?? iso; } catch { return iso; } };

/** Rows of label + share, each with a bar scaled to the list's largest share. */
export function ShareList({ items }: { items: { key: string; label: ReactNode; share: number; value: number }[] }) {
  const max = Math.max(...items.map((i) => i.share), 1e-9);
  return (
    <ul className="shares">
      {items.map((i) => (
        <li key={i.key}>
          <span className="shares__label">{i.label}</span>
          <span className="shares__value">{pct(i.share)} <small>US$ {compact(i.value)}</small></span>
          <i className="shares__bar" style={{ width: `${(i.share / max) * 100}%` }} aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}

export const partners = (xs: CountryTrade['top_destinations']) => xs.map((p) => ({
  key: p.iso2, share: p.share, value: p.value_usd,
  label: <Link href={countryPath(p.iso2)} scroll={false} className="shares__link"><FlagName iso={p.iso2} name={nameOf(p.iso2)} /></Link>,
}));

export function Foot({ t }: { t: Pick<CountryTrade, 'sources'> & { year: number | null } }) {
  return (
    <p className="src">
      {t.year} · {t.sources.length ? t.sources.map((s, n) => {
        const href = safeHref(s.url);
        return <span key={s.id}>{n > 0 && '; '}{href ? <a href={href} target="_blank" rel="noreferrer noopener">{s.title}</a> : s.title}{s.license && ` (${s.license})`}</span>;
      }) : 'fonte: sem dados'}
    </p>
  );
}

/**
 * Spec 046 (v1.18): what goes to one partner and what comes from it, top products each way (labels VERBATIM, as the MDIC licence
 * requires), with the BACI attribution. 404 = the partner is outside the country's top partners, said as such.
 */
export function PartnerDetail({ iso2, partner, self }: { iso2: string; partner: string; self: string }) {
  const s = useAsync(() => loadPartnerTrade(iso2, partner), `${iso2}/${partner}`);
  if (s.status === 'error') return <p className="partner__msg">Sem o detalhe por produto para este parceiro.</p>;
  if (s.status !== 'ok') return <p className="partner__msg" role="status">Carregando o que vai e vem…</p>;
  const t = s.data;
  const name = nameOf(partner);
  const side = (title: string, total: number | null, items: typeof t.top_exports) => total !== null && (
    <>
      <h3 className="partner__h">{title} · US$ {compact(total)}</h3>
      <ShareList items={items.slice(0, 5).map((p) => ({ key: p.hs, label: p.label, share: p.share, value: p.value_usd }))} />
    </>
  );
  return (
    <div className="partner" aria-live="polite">
      {side(`${self} vende para ${name}`, t.exports_usd, t.top_exports)}
      {side(`${self} compra de ${name}`, t.imports_usd, t.top_imports)}
      <Foot t={t} />
    </div>
  );
}

/** `fold` (panel): both blocks start closed; the economy page shows them open. */
export function TradeSection({ iso2, fold }: { iso2: string; fold?: boolean }) {
  const s = useAsync(() => loadTrade(iso2), iso2);
  if (s.status !== 'ok') return null;
  const t = s.data;
  return (
    <>
      {t.top_exports.length > 0 && (
        <Section title="O que exporta" fold={fold}>
          <p className="note">Exportou US$ {compact(t.exports_usd)} e importou US$ {compact(t.imports_usd)} em mercadorias em {t.year}. Principais produtos (fatia das exportações):</p>
          <ShareList items={t.top_exports.map((x) => ({ key: x.hs, label: <>{x.label} <small className="mono">SH {x.hs}</small></>, share: x.share, value: x.value_usd }))} />
          <Foot t={t} />
        </Section>
      )}
      {(t.top_destinations.length > 0 || t.top_origins.length > 0) && (
        <Section title="Com quem negocia" fold={fold}>
          {t.top_destinations.length > 0 && <><h4 className="subhead">Para onde vende (fatia das exportações)</h4><ShareList items={partners(t.top_destinations)} /></>}
          {t.top_origins.length > 0 && <><h4 className="subhead">De onde compra (fatia das importações)</h4><ShareList items={partners(t.top_origins)} /></>}
          <Foot t={t} />
        </Section>
      )}
    </>
  );
}
