// Plano §2.1: guided explorations. Each one is a question answered in 3-4 steps; a step drives the globe that already exists
// (past: year + entity; present: layer, ranking indicator + country), frames the camera and explains what to look at.
// Present steps never quote numbers: the panel and the ranking show them, with year and source. Curated text with a source per step
// (like lib/explanations.ts); entity ids are the snapshot's `name_en` (Cliopatria). Facts checked against the cited pages
// on 2026-12-02. Move to the API (content/) when the panels or the AI need the same text (plano §2.3, §2.2).

import type { LayerId } from '../types';

export interface ExplorationSource {
  title: string;
  url: string;
}

interface StepBase {
  title: string;
  view: { lat: number; lng: number; altitude: number }; // camera framing; the same framing across steps keeps the comparison
  body: string[]; // paragraphs
  look: string; // what to observe on the map
  sources: ExplorationSource[];
}

/** A step in the past: time travel to a snapshot year, optionally with one entity (`name_en`) open in the panel. */
interface PastStep extends StepBase {
  year: number; // snapshot year shown (must exist in /v1/snapshots)
  entity: string | null;
}

/** A step in the present: a map layer (and ranking indicator), optionally with one country (iso2) open in the panel. */
interface PresentStep extends StepBase {
  year: null;
  layer: LayerId | null;
  rank: string | null; // indicator id of the ranking layer (GET /v1/indicators)
  country: string | null;
}

export type ExplorationStep = PastStep | PresentStep;

export interface Exploration {
  id: string;
  question: string;
  steps: ExplorationStep[];
}

const CENTRAL_EUROPE = { lat: 47, lng: 18, altitude: 1.1 };
const WB = (title: string, id: string): ExplorationSource => ({ title: `Banco Mundial: ${title}`, url: `https://data.worldbank.org/indicator/${id}` });
const WIKI = (title: string, path: string): ExplorationSource => ({ title: `Wikipédia: ${title}`, url: `https://pt.wikipedia.org/wiki/${path}` });

export const EXPLORATIONS: Exploration[] = [
  {
    id: 'europa-1914',
    question: 'Por que o mapa da Europa mudou tanto depois de 1914?',
    steps: [
      {
        title: '1914: um império de muitos povos',
        year: 1914,
        view: CENTRAL_EUROPE,
        entity: 'Austria-Hungary',
        body: [
          'Em 1914, boa parte da Europa Central pertencia à Áustria-Hungria, uma monarquia dupla governada a partir de Viena e de Budapeste. ' +
            'Dentro das suas fronteiras viviam alemães, húngaros, tchecos, eslovacos, poloneses, ucranianos, romenos, croatas, sérvios, eslovenos e italianos, entre outros.',
          'Em 28 de junho de 1914, o herdeiro do trono, o arquiduque Francisco Ferdinando, foi assassinado em Sarajevo pelo estudante sérvio-bósnio Gavrilo Princip. ' +
            'O atentado é um dos principais eventos que levaram à Primeira Guerra Mundial.',
        ],
        look: 'Repare no tamanho da Áustria-Hungria e nos vizinhos: Império Alemão, Império Russo, Reino da Itália e Sérvia.',
        sources: [WIKI('Áustria-Hungria', '%C3%81ustria-Hungria'), WIKI('Atentado de Sarajevo', 'Atentado_de_Sarajevo')],
      },
      {
        title: '1920: o mesmo lugar, outro mapa',
        year: 1920,
        view: CENTRAL_EUROPE,
        entity: null,
        body: [
          'A Áustria-Hungria perdeu a guerra e se desfez no fim de 1918. No lugar dela surgiram a Áustria e a Hungria, agora separadas, a Tchecoslováquia e o Estado dos eslavos do sul ' +
            'que o mapa chama de Iugoslávia (em 1920, o nome oficial era Reino dos Sérvios, Croatas e Eslovenos). A Polônia voltou a existir, e a Itália e a Romênia ganharam territórios.',
          'As novas fronteiras foram fixadas em tratados: o de Saint-Germain-en-Laye (10 de setembro de 1919), com a Áustria, e o de Trianon (4 de junho de 1920), com a Hungria.',
        ],
        look: 'O enquadramento é o mesmo da etapa anterior. Clique nos territórios para ver cada Estado novo.',
        sources: [
          WIKI('Dissolução da Áustria-Hungria', 'Dissolu%C3%A7%C3%A3o_da_%C3%81ustria-Hungria'),
          WIKI('Tratado de Saint-Germain-en-Laye', 'Tratado_de_Saint-Germain-en-Laye'),
          WIKI('Tratado de Trianon', 'Tratado_de_Trianon'),
          WIKI('Reino da Iugoslávia', 'Reino_da_Iugosl%C3%A1via'),
        ],
      },
      {
        title: 'Então, por que o mapa mudou?',
        year: 1920,
        view: CENTRAL_EUROPE,
        entity: null,
        body: [
          'Porque os impérios que dominavam a região foram desmontados no fim da guerra. A Áustria-Hungria deixou de existir; ' +
            'o Império Russo caiu na revolução de 1917, e os impérios Alemão e Otomano perderam territórios ou desapareceram nos anos seguintes.',
          'Os vencedores falavam em autodeterminação dos povos: em 8 de janeiro de 1918, o presidente americano Woodrow Wilson pediu, no décimo dos seus Catorze Pontos, ' +
            '"a mais livre oportunidade de desenvolvimento autônomo" (tradução livre) para os povos da Áustria-Hungria. Mas os povos viviam misturados, e os Estados novos também tinham minorias: ' +
            'muitos húngaros e alemães passaram a viver fora da Hungria e da Áustria.',
        ],
        look: 'Volte uma etapa e compare os dois mapas: onde havia uma fronteira externa, agora há várias.',
        sources: [
          WIKI('Catorze Pontos', 'Catorze_Pontos'),
          { title: 'Texto dos Catorze Pontos (Avalon Project, Yale)', url: 'https://avalon.law.yale.edu/20th_century/wilson14.asp' },
          { title: 'Office of the Historian (EUA): The Paris Peace Conference and the Treaty of Versailles', url: 'https://history.state.gov/milestones/1914-1920/paris-peace' },
        ],
      },
    ],
  },
  {
    id: 'economia-petroleo',
    question: 'Do que vive uma economia exportadora de petróleo?',
    steps: [
      {
        title: 'Onde o petróleo domina as exportações',
        year: null,
        layer: 'ranking',
        rank: 'TX.VAL.FUEL.ZS.UN',
        country: null,
        view: { lat: 24, lng: 30, altitude: 2.2 },
        body: [
          'O mapa pinta cada país pela parte dos combustíveis (petróleo, gás, carvão e derivados) nas suas exportações de mercadorias, segundo o Banco Mundial. ' +
            'Quanto mais claro o tom, maior essa parte: nos primeiros da lista, quase tudo o que o país vende ao exterior é combustível.',
        ],
        look: 'Veja a lista dos 10 maiores ao lado do mapa e onde eles ficam no globo.',
        sources: [WB('Fuel exports (% of merchandise exports)', 'TX.VAL.FUEL.ZS.UN')],
      },
      {
        title: 'Um exemplo: a Arábia Saudita',
        year: null,
        layer: 'content', // the panel shows the numbers; the ranking list would cover the country
        rank: 'TX.VAL.FUEL.ZS.UN',
        country: 'SA',
        view: { lat: 24, lng: 42, altitude: 1.6 },
        body: [
          'O painel da Arábia Saudita mostra, no bloco "Do que vive a economia", o peso da renda do petróleo no PIB e a composição das exportações, cada número com o ano e a fonte.',
          'A renda do petróleo, na definição do Banco Mundial, é a diferença entre o valor da produção de petróleo bruto aos preços da região e o custo total de produzi-lo.',
        ],
        look: 'Abra "Do que vive a economia" no painel e compare cada indicador com a régua do mundo.',
        sources: [WB('Oil rents (% of GDP)', 'NY.GDP.PETR.RT.ZS'), WB('Fuel exports (% of merchandise exports)', 'TX.VAL.FUEL.ZS.UN')],
      },
      {
        title: 'Então, do que vive?',
        year: null,
        layer: 'ranking',
        rank: 'TX.VAL.FUEL.ZS.UN',
        country: null,
        view: { lat: 24, lng: 30, altitude: 2.2 },
        body: [
          'De vender combustível ao exterior. Quando quase toda a exportação é petróleo e a renda do petróleo é uma fatia grande do PIB, o dinheiro que entra no país ' +
            'depende do preço que o mundo paga pelo petróleo: a própria renda é calculada a partir desse preço.',
          'Os dois números se completam: o ranking mostra quem depende do petróleo para exportar; o painel mostra quanto essa renda pesa na economia inteira.',
        ],
        look: 'Clique em outro país da lista do ranking e abra "Do que vive a economia" no painel dele para comparar.',
        sources: [WB('Oil rents (% of GDP)', 'NY.GDP.PETR.RT.ZS'), WB('Fuel exports (% of merchandise exports)', 'TX.VAL.FUEL.ZS.UN')],
      },
    ],
  },
];
