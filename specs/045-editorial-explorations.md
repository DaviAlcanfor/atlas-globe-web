# 045 — Explorações guiadas lidas da API
Status: approved | Contrato: v1.17 (CR-019) | API: atlas-api/specs/045-editorial-explorations.md

## Por quê
Hoje o texto das explorações está em `src/lib/explorations.ts` (spec 044). Com a CR-019, ele vem de `GET /v1/explorations/{id}`, com
fonte por seção, e o mesmo texto fica disponível para os painéis e para a IA.

## Requisitos
- QUANDO a API serve as explorações ENTÃO "Comece por aqui" lista `GET /v1/explorations` e o guia lê `GET /v1/explorations/{id}`;
  cada seção mostra as suas fontes. Falha da API = "Comece por aqui" oculto (nunca texto inventado).
- O comportamento do guia (spec 044) não muda.

## Tarefas
- [ ] zod + mocks com o formato da CR-019; `lib/explorations.ts` vira fixture do mock
- [ ] guia com fontes por seção
