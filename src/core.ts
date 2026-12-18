// core.ts — ARA 1849 Car Rental Planner domain core.
import { AgentError, clamp, finish, num, round2, str } from "./report.ts";
import type { Item, Report } from "./report.ts";
export const chartTitle = "Rental value score";
export const FULL_TO_EMPTY_ESTIMATE = 45; // typical prepaid-tank overcharge, stated openly
const POLICIES = ["same-to-same", "full-to-full", "full-to-empty"];

export function analyze(input: unknown): Report {
  const root = input as { days?: unknown; plannedKm?: unknown; offers?: unknown };
  const days = num(root?.days, "days", "trip");
  const plannedKm = num(root?.plannedKm, "plannedKm", "trip");
  if (days <= 0 || plannedKm < 0) throw new AgentError("days must be > 0 and plannedKm >= 0");
  if (!Array.isArray(root?.offers) || root.offers.length === 0) throw new AgentError("at least one offer is required in {offers:[...]}");
  const items: Item[] = root.offers.map((raw) => {
    const o = raw as Record<string, unknown>;
    const name = str(o.name, "name", "offer");
    const dailyRate = num(o.dailyRate, "dailyRate", name);
    const insurancePerDay = num(o.insurancePerDay, "insurancePerDay", name);
    const deposit = num(o.deposit, "deposit", name);
    const includedKm = num(o.includedKm, "includedKm", name);
    const extraKmPrice = num(o.extraKmPrice, "extraKmPrice", name);
    const fuelPolicy = str(o.fuelPolicy, "fuelPolicy", name);
    if (!POLICIES.includes(fuelPolicy)) throw new AgentError(name + ": fuelPolicy must be " + POLICIES.join("|"));
    if (dailyRate < 0 || insurancePerDay < 0 || deposit < 0 || includedKm < 0 || extraKmPrice < 0)
      throw new AgentError(name + ": money/km values must be >= 0");
    const base = dailyRate * days;
    const insurance = insurancePerDay * days;
    const extraKm = Math.max(0, plannedKm - includedKm);
    const extraCost = extraKm * extraKmPrice;
    const fuelTrap = fuelPolicy === "full-to-empty" ? FULL_TO_EMPTY_ESTIMATE : 0;
    const total = base + insurance + extraCost + fuelTrap;
    const score = 112 - total * 0.16 - Math.max(0, deposit - 600) * 0.012 - (fuelTrap ? 7 : 0);
    const notes: string[] = [];
    if (fuelTrap) notes.push("full-to-empty: budget ~€" + FULL_TO_EMPTY_ESTIMATE + " of fuel you will likely donate back");
    if (deposit > 1000) notes.push("deposit over €1000 — check your card limit and excess before the counter");
    if (extraKm > 0) notes.push(extraKm + " km beyond the allowance at €" + extraKmPrice + "/km");
    if (insurance > base) notes.push("insurance costs more than the car itself — compare standalone excess cover");
    return {
      name, tag: fuelPolicy, score,
      main: "€" + round2(total).toFixed(2) + " total · €" + round2(total / days).toFixed(2) + "/day",
      detail: days + " day(s) · base €" + round2(base) + " + insurance €" + round2(insurance) +
        " + extra km €" + round2(extraCost) + (fuelTrap ? " + fuel trap €" + fuelTrap : "") +
        " · deposit €" + deposit + " · " + includedKm + " km included",
      notes,
    };
  });
  return finish(items, (c, best) => c + " rental offers compared · keys worth taking: " + best);
}
export const DEMO = { days: 5, plannedKm: 900, offers: [
  { name: "Harbour Cars Compact", dailyRate: 32, insurancePerDay: 14, deposit: 600, fuelPolicy: "same-to-same", includedKm: 1000, extraKmPrice: 0.25 },
  { name: "BudgetWheels Deal", dailyRate: 19, insurancePerDay: 22, deposit: 1500, fuelPolicy: "full-to-empty", includedKm: 500, extraKmPrice: 0.45 },
  { name: "Serra Rentals SUV", dailyRate: 58, insurancePerDay: 18, deposit: 900, fuelPolicy: "full-to-full", includedKm: 1500, extraKmPrice: 0.30 },
  { name: "CityKey Economy", dailyRate: 27, insurancePerDay: 11, deposit: 450, fuelPolicy: "same-to-same", includedKm: 750, extraKmPrice: 0.20 },
  { name: "Airport Premium", dailyRate: 74, insurancePerDay: 25, deposit: 1200, fuelPolicy: "full-to-full", includedKm: 9999, extraKmPrice: 0.50 },
] };
export function demoReport(): Report { return analyze(DEMO); }
