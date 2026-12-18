import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, demoReport } from "../src/core.ts";
import { AgentError } from "../src/report.ts";
import { chartSVG } from "../src/grafico.ts";

test("demo ranked, scores in range", () => {
  const r = demoReport();
  assert.equal(r.items.length, 5);
  assert.equal(r.best, r.items[0].name);
  for (let i = 0; i < r.items.length; i++) {
    assert.ok(r.items[i].score >= 0 && r.items[i].score <= 100);
    if (i > 0) assert.ok(r.items[i - 1].score >= r.items[i].score);
  }
});
test("true total math", () => {
  // base 30*4=120 + insurance 10*4=40 + extra 200km*0.5=100 + fuel trap 45 = 305
  const r = analyze({ days: 4, plannedKm: 700, offers: [{ name: "T", dailyRate: 30, insurancePerDay: 10, deposit: 500, fuelPolicy: "full-to-empty", includedKm: 500, extraKmPrice: 0.5 }] });
  assert.match(r.items[0].main, /€305\.00 total/);
});
test("invalid policy rejected", () => {
  assert.throws(() => analyze({ days: 2, plannedKm: 100, offers: [{ name: "T", dailyRate: 10, insurancePerDay: 5, deposit: 100, fuelPolicy: "whatever", includedKm: 100, extraKmPrice: 0.2 }] }), AgentError);
  assert.throws(() => analyze({ days: 0, plannedKm: 0, offers: [] }), AgentError);
});
test("chart deterministic with palette", () => {
  assert.equal(chartSVG(), chartSVG());
  assert.ok(chartSVG().includes("#60a5fa"));
});
