# 044 — Plano de evolução, fase 2 no web: primeira exploração guiada, viagem no tempo com estética da época, ano escolhido × ano do mapa
Status: done (2026-12-02) | Contrato: sem mudança | API: — | Plano: `../docs/plano-evolucao.md` §2.1, §3.2, §4.2 (aprovado pelo dono)

## Requisitos (QUANDO ... ENTÃO ...)
- QUANDO a home está no estado inicial (sem país, camada Padrão) ENTÃO aparece "Comece por aqui" com as perguntas das explorações.
- QUANDO o visitante escolhe "Por que o mapa da Europa mudou tanto depois de 1914?" ENTÃO o globo vai para 1914, enquadrado na Europa
  Central, com a Áustria-Hungria aberta; o guia mostra a etapa, o texto, o que observar e as fontes. "Próxima etapa" vai para 1920 no
  mesmo enquadramento; a terceira etapa responde à pergunta. Durante a exploração a câmera não voa ao selecionar (o enquadramento é
  a comparação). "Concluir", o X ou "Voltar ao presente" encerram.
- QUANDO o ano pedido (URL, link, exploração) não tem retrato ENTÃO a barra diz qual ano foi pedido, qual retrato está no mapa e a
  diferença (ex.: `?ano=1916` → retrato de 1915).
- QUANDO o mapa está numa época histórica ENTÃO a barra do tempo usa o papel e a tinta da época (tokens de `eraTokens`), tipografia
  serifada do sistema, régua maior e "Voltar ao presente" ao lado da régua. Contraste AA conferido nas 4 épocas (mínimo 4,8:1).

## Decisões
- Conteúdo da exploração em `src/lib/explorations.ts` (como `lib/explanations.ts`), sem contrato novo. Vai para a API quando os
  painéis ou a IA precisarem do mesmo texto (plano §2.2, §2.3).
- Fatos e datas conferidos nas páginas citadas em 2026-12-02. A citação dos Catorze Pontos é tradução livre do texto do Avalon Project.
- A Cliopatria chama de "Yugoslavia" o Estado de 1920, cujo nome oficial era Reino dos Sérvios, Croatas e Eslovenos: o texto avisa
  (exemplo do plano §4.3, nome da entidade × nome válido naquele ano).
- No desktop o guia vira uma coluna e o globo ocupa o espaço à direita dele.

## Verificação
typecheck, vitest 100/100; Playwright: fluxo das 3 etapas (ano, URL, entidade aberta, tema da época), concluir, voltar ao presente,
`?ano=1916`, celular sem scroll horizontal.

## Limitações
- ~~No celular, o guia e o painel da entidade juntos cobrem quase toda a tela.~~ Resolvido: com painel aberto, o guia mostra só título e
  botões ("Ler a etapa" abre o texto) e o globo começa abaixo dele.
- "O que o Brasil vende para a China?" não foi feita: a API não tem produto por parceiro (só produtos e destinos separados);
  exige ampliar o ETL do BACI e uma CR no contrato.

## Fase 3 (adiantado): perguntas no painel do país (plano §2.1, "páginas de países")
Logo abaixo do "Em resumo": "Com quem o país mais negocia?" (liga as linhas de comércio e vai a Economia; só com dados de comércio),
"Do que vive a economia do país?", "Como a economia mudou nas últimas décadas?" (abre `/economia/{iso2}`, com as séries), "Como vive
o povo?", "Quem governa o país hoje?", "Que acontecimentos marcaram a história do país?". Nenhuma resposta é escrita aqui: cada pergunta
leva aonde o dado já está. As perguntas não usam o nome do país (o artigo muda: "do Brasil", "da França", "de Portugal").
Verificado com Playwright: cada pergunta leva ao título certo; a de comércio liga as linhas; a da economia abre `/economia/br`.

## Fase 3 (adiantado): segunda exploração, "Do que vive uma economia exportadora de petróleo?"
Etapas no presente (ranking por combustíveis nas exportações → Arábia Saudita aberta → conclusão). O guia passou a dirigir também
camada, indicador do ranking e país selecionado; as etapas no presente não citam números (o ranking e o painel mostram, com ano e
fonte). Definições dos indicadores lidas na API do Banco Mundial (`NY.GDP.PETR.RT.ZS`, `TX.VAL.FUEL.ZS.UN`) em 2026-12-02.
Durante uma exploração, legendas e ranking abrem à direita da coluna do guia. Verificado com Playwright (3 etapas, voltar, sair,
e a exploração de 1914 continua igual).
~~Limitação: na etapa 2, guia + ranking + painel deixam pouco globo visível.~~ Resolvido: a etapa 2 usa a camada Padrão (o painel já
mostra os números) e a etapa 3 fecha o painel e volta ao ranking.
