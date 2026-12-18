import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";

test("health, demo and POST endpoints", async () => {
  const server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address() as { port: number };
  const base = "http://127.0.0.1:" + addr.port;
  try {
    const health = await (await fetch(base + "/api/health")).json() as any;
    assert.equal(health.ok, true);
    assert.equal(health.agente, "ara1849");
    assert.equal(health.porta, 18490);
    const demo = await (await fetch(base + "/api/demo")).json() as any;
    assert.equal(demo.items.length, 5);
    const post = await fetch(base + "/api/compare", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ days: 4, plannedKm: 700, offers: [{ name: "T", dailyRate: 30, insurancePerDay: 10, deposit: 500, fuelPolicy: "full-to-empty", includedKm: 500, extraKmPrice: 0.5 }] }) });
    assert.equal(post.status, 200);
    const bad = await fetch(base + "/api/compare", { method: "POST", body: "{}" });
    assert.equal(bad.status, 400);
  } finally { server.close(); }
});
