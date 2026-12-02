// Plano §2.1: guided explorations. Each one is a question answered in 3-4 steps; a step sets the year, the framing and the
// selected entity of the globe that already exists, and explains what to look at. Curated text with a source per step
// (like lib/explanations.ts); entity ids are the snapshot's `name_en` (Cliopatria). Facts checked against the cited pages
// on 2026-12-02. Move to the API (content/) when the panels or the AI need the same text (plano §2.3, §2.2).

export interface ExplorationSource {
  title: string;
  url: string;
}

export interface ExplorationStep {
  title: string;
  year: number; // snapshot year shown (must exist in /v1/snapshots)
  view: { lat: number; lng: number; altitude: number }; // camera framing; the same framing across steps keeps the comparison
  select: string | null; // snapshot entity (`name_en`) opened in the panel, or none
  body: string[]; // paragraphs
  look: string; // what to observe on the map
  sources: ExplorationSource[];
}

export interface Exploration {
  id: string;
  question: string;
  steps: ExplorationStep[];
}

const CENTRAL_EUROPE = { lat: 47, lng: 18, altitude: 1.1 };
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
        select: 'Austria-Hungary',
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
        select: null,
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
        select: null,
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
];
