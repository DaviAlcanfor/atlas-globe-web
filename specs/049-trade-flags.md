# 049 — Bandeiras e resumo no comércio
Status: in progress | Contrato: sem mudança (usa v1.18) | API: nenhuma

## Por quê
Dono (2026-12-04): "só ligar os países com linha, sem mostrar a bandeira dos outros países, não ajuda muito; seria legal também, em cima do país, ter o resumo do que eles têm de relação". Aprovada pelo dono no mesmo pedido.

## Requisitos
- QUANDO o Comércio está ligado ENTÃO cada parceiro com linha mostra sua bandeira (flagcdn, a mesma da legenda) no ponto onde a linha chega; é um botão focável; `aria-label` "China: Brasil exporta US$ X e importa US$ Y". Lado oculto do globo escondido; movimento respeita reduced-motion.
- QUANDO o visitante passa o mouse, foca ou toca na bandeira (ou passa o mouse na linha da legenda) ENTÃO um cartão acima dela mostra "Brasil ⇄ China", "Exporta US$ X · Y% das exportações", "Importa US$ Z · W% das importações" (valores e partes que o cliente já tem em top_destinations/top_origins). Clicar abre o detalhe do parceiro (spec 046) na legenda; só esse parceiro busca dado, e o principal produto de cada sentido (rótulo verbatim da API) aparece então no cartão.
- A legenda mostra a bandeira pequena ao lado de cada linha; hover/foco em um destaca o outro.
- Sem bandeira (código fora de ISO 3166-1 alpha-2) = o código; sem valor/parte = a linha some do cartão. Nada inventado.
- Celular: marcadores menores; um toque mostra o cartão, o seguinte abre o detalhe; toque fora fecha.

## Contract delta consumido
Nenhum.

## Design
Marcadores são htmlElements do globo (mesmo canal dos marcadores de microestado e capitais), criados uma vez por conjunto de parceiros; hover e produto principal só mexem em classe/texto (sem re-digerir a camada). Cartão em DOM dentro do marcador, `pointer-events: none`.

## Tarefas
- [x] tradeMarks (puro) + teste
- [x] marcadores + cartão no Globe; estado hot/open no Shell
- [x] bandeira + destaque na legenda
- [x] prints antes/depois + probe de frame-rate

## Decisões
- Sem artigo nos textos ("das exportações", "Brasil exporta"): não há artigo confiável para todo nome de país.
- Parceiro que é microestado: a bandeira fica sobre o losango existente (sem deslocamento).
