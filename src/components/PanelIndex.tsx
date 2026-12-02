// Plano de evolução §3.3: fixed index in the panel header. Each entry scrolls the panel to an anchor that is always rendered
// (even when the async block after it fails), and the entry of the section under the header is marked as current.
import { useEffect, useState, type RefObject } from 'react';

export const PANEL_SECTIONS = [
  ['painel-geral', 'Visão geral'],
  ['painel-economia', 'Economia'],
  ['painel-sociedade', 'Sociedade'],
  ['painel-politica', 'Política'],
  ['painel-historia', 'História'],
] as const;
export type PanelSectionId = (typeof PANEL_SECTIONS)[number][0];

/** Invisible scroll target placed right before a group of sections. */
export function PanelAnchor({ id }: { id: PanelSectionId }) {
  return <span id={id} className="panel-anchor" />;
}

/** Distance from the panel's scroll top to the element, minus the sticky header that covers it. */
function offsetUnderHeader(panel: HTMLElement, el: HTMLElement): number {
  const header = panel.querySelector<HTMLElement>('.panel__head');
  return el.getBoundingClientRect().top - panel.getBoundingClientRect().top - (header?.offsetHeight ?? 0);
}

/** Scrolls the panel so the anchor sits right under the sticky header. */
export function scrollPanelTo(panel: HTMLElement, id: PanelSectionId) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  panel.scrollTo({ top: panel.scrollTop + offsetUnderHeader(panel, el), behavior: reduce ? 'auto' : 'smooth' });
}

export function PanelIndex({ panel }: { panel: RefObject<HTMLElement | null> }) {
  const [current, setCurrent] = useState<PanelSectionId>('painel-geral');

  useEffect(() => {
    const root = panel.current;
    if (!root) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      // The current section is the last anchor already scrolled up to (or past) the bottom of the header.
      let last: PanelSectionId = 'painel-geral';
      for (const [id] of PANEL_SECTIONS) {
        const el = document.getElementById(id);
        if (el && offsetUnderHeader(root, el) <= 8) last = id;
      }
      setCurrent(last);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    root.addEventListener('scroll', onScroll, { passive: true });
    return () => { root.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, [panel]);

  const go = (id: PanelSectionId) => {
    if (!panel.current) return;
    scrollPanelTo(panel.current, id);
    setCurrent(id);
  };

  return (
    <nav className="pindex" aria-label="Seções do painel">
      {PANEL_SECTIONS.map(([id, label]) => (
        <button key={id} type="button" className="pindex__btn" aria-current={current === id ? 'true' : undefined} onClick={() => go(id)}>
          {label}
        </button>
      ))}
    </nav>
  );
}
