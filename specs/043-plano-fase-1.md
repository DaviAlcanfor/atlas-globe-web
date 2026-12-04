# 043 — Plano de evolução, fase 1 no web: índice do painel, controles por escopo, carregamento por dependência
Status: done (2026-12-02) | Contrato: sem mudança | API: — | Plano: `../docs/plano-evolucao.md` §3.3, §3.4, §6.2 (aprovado pelo dono)

## Por quê
Rolagem longa no painel, controles com escopos misturados num trilho só e uma abertura que esperava tudo (inclusive o glossário)
antes de deixar buscar.

## Requisitos (QUANDO ... ENTÃO ...)
- QUANDO o painel de um país abre ENTÃO o cabeçalho fixo mostra o índice Visão geral, Economia, Sociedade, Política, História;
  clicar rola o painel até a seção, e a entrada da seção sob o cabeçalho fica marcada (`aria-current`) também ao rolar à mão.
  No celular o índice aparece com a folha expandida.
- QUANDO a home abre ENTÃO Notícias, Economia e Glossário ficam no topo, ao lado da busca (abaixo dela com o painel aberto ou em
  telas até 1100 px); as camadas ficam atrás de um botão "Camadas: <camada atual>"; Viagem no tempo tem botão próprio.
- QUANDO há país selecionado ENTÃO Estados e Comércio (e as opções de bandeira dos estados) ficam no cabeçalho do painel; a legenda
  do comércio continua no mapa.
- QUANDO a lista de países da API chega ENTÃO a busca funciona e a tela de carregamento sai, mesmo sem o globo; o globo segue
  carregando com um aviso pequeno. Se o globo falhar, a tela fica (é onde a falha é explicada). "Entrar sem o globo" após 8 s.
- QUANDO o visitante troca de país ENTÃO o painel mostra o skeleton do novo país até a página chegar (antes: sumia).

## Decisões
- Reverte a espera pelo globo da spec 028 (conflito C4 do cruzamento): o plano pede busca antes do globo.
- O índice usa âncoras sempre presentes, para não depender de blocos assíncronos; a ordem segue o painel (Economia vem antes de Sociedade).
- O `data` do globo sai só com a geometria e é recalculado quando a lista da API chega (`countriesReady` evita tratar a lista ainda
  vazia como "sem dados").

## Verificação
typecheck, vitest 100/100, Playwright em 1440, 1024, 760 e 400 px: índice e seção atual, camadas, links do topo sem sobrepor busca,
painel ou título; busca usável antes do globo (mapas atrasados de propósito: busca em 4,4 s, globo em 6,9 s); skeleton na troca BR → JP
sem instante de painel vazio.

## Tarefas
- [x] índice do painel
- [x] controles por escopo
- [x] carregamento por dependência + skeleton na troca
- [x] "Expandir painel" no desktop (plano §3.3, 2026-12-02): modo de leitura de até 1040 px sobre o globo; as legendas do mapa somem enquanto isso
