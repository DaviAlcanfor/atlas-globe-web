# 047 — História da bandeira (web)
Status: in progress | Contrato: v1.19 (CR-021) | API: atlas-api/specs/047-flag-history.md | Plano: PLAN.md B9

## Por quê
O painel mostra só a bandeira atual. B9: a sequência de bandeiras que o país já teve, com período e imagem. Aprovada pelo dono em 2026-12-04.

## Requisitos
- QUANDO o painel do país abre ENTÃO carrega `GET /v1/countries/{iso2}/flags` (como as outras seções do bloco História).
- QUANDO a rota responde 404, vazio, erro, ou o país tem só 1 bandeira ENTÃO a seção fica oculta (a bandeira atual já está no topo). Produção só recebe os dados depois do import do dono.
- Cada cartão: miniatura (`image_url?width=320`, `loading="lazy"`, `object-fit: contain`), rótulo, período, link "Commons" (nova aba, `noopener`) para `commons_page_url`.
- Período como no resto do site (`formatYear`): "1889 - 1960", "c. 1696 - 1858", "século XVI", "a.C." sem ano 0; `end_year` nulo com início = "em uso"; sem datas = "sem data" (nunca inferido).
- Ordem da API (datadas por início, depois sem data). Rodapé: "Imagens: Wikimedia Commons" (licença POR ARQUIVO, na página de cada bandeira) + fonte das datas (`sources`).

## Contract delta consumido
`CountryFlags { items: FlagPeriod[], sources }` (tipos gerados + zod + `contract-check`). Mock: BR e RU em `src/api/mocks/flags.json` (com datas, precisão e um item sem data).

## Design
`src/components/FlagHistory.tsx`, renderizado no topo da seção "História" do painel. Escolha: dentro de História (e não ao lado da bandeira atual) porque o
topo do painel é estreito (bandeira + tags) e a faixa precisa de largura; História já é o bloco "o que o país foi" e a seção ganha o mesmo estado
carregando/vazio/erro (oculto). Faixa horizontal com `scroll-snap`, rolável por toque, setas do teclado (a faixa é focável) e botões ‹ ›;
rolagem suave só sem `prefers-reduced-motion`. Cores só por variáveis da paleta.

## Tarefas
- [x] tipos gerados, zod, `api.flags` (404 = vazio), mock BR/RU
- [x] componente + CSS + teste do formato do período
- [x] prints antes/depois (1440 e 400 px, modo mock)
