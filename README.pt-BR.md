<p align="center"><img src="assets/demo.gif" alt="ARA 1849 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1849 logo" width="360"></p>

# ARA 1849 — Planejador de Aluguel de Carro

**A diária é a isca — seguro, combustível e km decidem.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1849/actions/workflows/ci.yml/badge.svg)

## O que faz

Compara ofertas de aluguel para uma viagem: diária, seguro por dia, caução, política de combustível, km incluídos e preço do km extra viram o total real, custo efetivo por dia, alertas de caução e nota de valor (0–100).

- Balcão de chaves com chave etiquetada
- Política cheio-vazio precificada como a armadilha que é
- Caução e km extra expostos sem rodeio
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself

## Interface

![ARA 1849](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. Só biblioteca padrão. (Node 22+ (native type stripping), zero dependencies)

```bash
./bin/ara1849 demo
./bin/ara1849 compare exemplo/offers.json
./bin/ara1849 grafico assets/grafico.svg
./bin/ara1849 serve   # http://127.0.0.1:18490
make check
```

## Demo determinística

```text
ARA 1849 — Car Rental Planner (demo, 2026-12-18)
- CityKey Economy           76.8  €220.00 total · €44.00/day         5 day(s) · base €135 + insurance €55 + extra km €30 · deposit €450 · 750 km included
    ! 150 km beyond the allowance at €0.2/km
- Harbour Cars Compact      75.2  €230.00 total · €46.00/day         5 day(s) · base €160 + insurance €70 + extra km €0 · deposit €600 · 1000 km included
- Serra Rentals SUV         47.6  €380.00 total · €76.00/day         5 day(s) · base €290 + insurance €90 + extra km €0 · deposit €900 · 1500 km included
- Airport Premium           25.6  €495.00 total · €99.00/day         5 day(s) · base €370 + insurance €125 + extra km €0 · deposit €1200 · 9999 km included
    ! deposit over €1000 — check your card limit and excess before the counter
- BudgetWheels Deal         25.4  €430.00 total · €86.00/day         5 day(s) · base €95 + insurance €110 + extra km €180 + fuel trap €45 · deposit €1500 · 500 km included
    ! full-to-empty: budget ~€45 of fuel you will likely donate back
    ! deposit over €1000 — check your card limit and excess before the counter
    ! 400 km beyond the allowance at €0.45/km
    ! insurance costs more than the car itself — compare standalone excess cover
5 rental offers compared · keys worth taking: CityKey Economy
```

## JSON de entrada

```json
{"days","plannedKm","offers":[{"name","dailyRate","insurancePerDay","deposit","fuelPolicy":"same-to-same|full-to-full|full-to-empty","includedKm","extraKmPrice"}]}
```

See `exemplo/offers.json` for a complete fictional example (reference date 2026-12-18).

## API JSON local

- `GET /api/health` → `{"ok":true,"agente":"ara1849","porta":18490}`
- `GET /api/demo` → the deterministic demo as JSON
- `POST /api/compare` (alias `POST /api/analyze`) with the input JSON above → ranked report

## Testes

`make check` roda os testes (cálculos do núcleo, dicionários i18n com chaves idênticas em EN/PT/ES, links dos READMEs, saúde do servidor), regenera o gráfico com diff byte a byte e roda a demo e o exemplo.

## Privacidade

Roda só em `127.0.0.1:18490`. Sem chamadas de rede, sem CDN, sem telemetria; seus números nunca saem da máquina.

## Limites honestos

Comparação sobre ofertas que você digita — sem disponibilidade ao vivo nem reserva. Leia o contrato: franquia, condutor jovem e fronteiras não são modelados aqui.

## Licença

MIT © 2026 allyxzs
