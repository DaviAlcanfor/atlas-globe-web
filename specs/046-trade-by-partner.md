# 046 — Comércio com um parceiro
Status: done | Contrato: v1.18 (CR-020) | API: atlas-api/specs/046-trade-by-partner.md

## Requisitos
- QUANDO as linhas de comércio estão ligadas e o visitante escolhe um parceiro na legenda ENTÃO aparece o que vai e o que vem com ele
  (principais produtos nos dois sentidos, valor, ano e fonte BACI).
- QUANDO a CR-020 estiver no ar ENTÃO a exploração "O que o Brasil vende para a China?" é adicionada; o texto não cita números.

## Tarefas
- [x] zod + cliente + mock (404: o mock não inventa números); cada linha da legenda do comércio abre o detalhe do parceiro
- [x] exploração guiada "O que o Brasil vende para a China?" (vem da API; mock regenerado)
