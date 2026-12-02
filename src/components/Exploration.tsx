// Plano §2.1: "Comece por aqui" on the home and the step-by-step guide of a guided exploration (content in lib/explorations.ts).
import { useState } from 'react';
import { Compass } from '@phosphor-icons/react/dist/csr/Compass';
import { X } from '@phosphor-icons/react/dist/csr/X';
import { EXPLORATIONS, type Exploration } from '../lib/explorations';
import { safeHref } from '../lib/url';

export function StartHere({ onStart }: { onStart: (e: Exploration) => void }) {
  return (
    <section className="start-here" aria-label="Comece por aqui">
      <p className="start-here__label"><Compass size={14} weight="light" aria-hidden="true" /> Comece por aqui</p>
      <ul>
        {EXPLORATIONS.map((e) => (
          <li key={e.id}><button type="button" className="start-here__q" onClick={() => onStart(e)}>{e.question}</button></li>
        ))}
      </ul>
    </section>
  );
}

interface GuideProps {
  exploration: Exploration;
  step: number;
  onStep: (i: number) => void;
  onClose: () => void;
}

export function ExplorationGuide({ exploration, step, onStep, onClose }: GuideProps) {
  const s = exploration.steps[step]!;
  const last = step === exploration.steps.length - 1;
  // Phones with a panel open: the guide shrinks to title + buttons; "Ler a etapa" opens the text (CSS decides when it applies).
  const [reading, setReading] = useState(false);
  return (
    <section className={reading ? 'guide guide--reading bracketed' : 'guide bracketed'} aria-label={`Exploração: ${exploration.question}`}>
      <header className="guide__head">
        <p className="guide__q">{exploration.question}</p>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Sair da exploração"><X size={16} weight="light" aria-hidden="true" /></button>
      </header>
      <p className="guide__step" aria-live="polite">Etapa {step + 1} de {exploration.steps.length}</p>
      <h2 className="guide__title">{s.title}</h2>
      <button type="button" className="guide__read more-btn" aria-expanded={reading} onClick={() => setReading((r) => !r)}>
        {reading ? 'Recolher' : 'Ler a etapa'}
      </button>
      {s.body.map((p) => <p key={p.slice(0, 40)} className="guide__p">{p}</p>)}
      <p className="guide__look">{s.look}</p>
      <p className="guide__src">
        Fontes: {s.sources.map((src, i) => {
          const href = safeHref(src.url);
          return <span key={src.url}>{i > 0 && '; '}{href ? <a href={href} target="_blank" rel="noreferrer noopener">{src.title}</a> : src.title}</span>;
        })}
      </p>
      <div className="guide__nav">
        <button type="button" className="guide__btn" onClick={() => onStep(step - 1)} disabled={step === 0}>Anterior</button>
        {last
          ? <button type="button" className="guide__btn guide__btn--main" onClick={onClose}>Concluir</button>
          : <button type="button" className="guide__btn guide__btn--main" onClick={() => onStep(step + 1)}>Próxima etapa</button>}
      </div>
    </section>
  );
}
