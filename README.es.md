<p align="center"><img src="assets/demo.gif" alt="ARA 1849 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1849 logo" width="360"></p>

# ARA 1849 — Planificador de Alquiler de Coches

**La tarifa diaria es el cebo — seguro, combustible y km deciden.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1849/actions/workflows/ci.yml/badge.svg)

## Qué hace

Compara ofertas de alquiler para un viaje: tarifa diaria, seguro por día, depósito, política de combustible, km incluidos y precio del km extra se convierten en el total real, coste efectivo por día, avisos de depósito y nota de valor (0–100).

- Mostrador de llaves con llave etiquetada
- Política lleno-vacío valorada como la trampa que es
- Depósito y km extra expuestos sin rodeos
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself

## Interfaz

![ARA 1849](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar. (Node 22+ (native type stripping), zero dependencies)

```bash
./bin/ara1849 demo
./bin/ara1849 compare exemplo/offers.json
./bin/ara1849 grafico assets/grafico.svg
./bin/ara1849 serve   # http://127.0.0.1:18490
make check
```

## Demo determinista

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

## Pruebas

`make check` ejecuta las pruebas (cálculos del núcleo, diccionarios i18n con claves idénticas en EN/PT/ES, enlaces de los README, salud del servidor), regenera el gráfico con diff byte a byte y ejecuta la demo y el ejemplo.

## Privacidad

Se ejecuta solo en `127.0.0.1:18490`. Sin llamadas de red, sin CDN, sin telemetría; tus números nunca salen de la máquina.

## Límites honestos

Comparación sobre ofertas que escribes — sin disponibilidad en vivo ni reserva. Lee el contrato: franquicia, conductor joven y fronteras no se modelan aquí.

## Licencia

MIT © 2026 allyxzs
