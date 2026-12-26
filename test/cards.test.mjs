import assert from "node:assert/strict";
import { test } from "node:test";
import { makeHass } from "./hass.mjs";
import { fakeNode, load } from "./load.mjs";

const json = (v) => JSON.parse(JSON.stringify(v));
const settle = async () => {
  for (let i = 0; i < 8; i++) await new Promise((r) => setTimeout(r, 0));
};

// A card in a scene of the mock home, once its data have come. Every selector of its shadow root is answered with a
// node that records its listeners.
const make = async (tag, scene, options) => {
  const { hass, config, now } = makeHass(scene, options);
  const env = load({ now });
  const card = new env.cards[tag]();
  card.attachShadow();
  const nodes = {};
  // No <ha-card> yet at each draw: the whole card is written, for the tests to read.
  card.shadowRoot.querySelector = (s) => (s === "ha-card" ? null : (nodes[s] ||= fakeNode()));
  card.setConfig({ type: `custom:${tag}`, ...config });
  card.hass = hass;
  await settle();
  return { env, card, hass, nodes, html: () => card.shadowRoot.innerHTML.replace(/<style>[\s\S]*?<\/style>/, "") };
};

const wi = load();

test("both cards are registered, with their editors and a picker entry", () => {
  for (const tag of ["wine-cellar-card", "wine-cellar-mini-card"]) {
    assert.ok(wi.customElements.get(tag), tag);
    assert.ok(wi.customElements.get(`${tag}-editor`), `${tag}-editor`);
  }
  assert.deepEqual(json(wi.window.customCards.map((c) => c.type)), ["wine-cellar-card", "wine-cellar-mini-card"]);
});

test("years, colours and places in the usual writings", () => {
  assert.deepEqual([2019, "2019", "2019-12-31", 1001, 9999, "", null].map(wi.wiYear), [2019, 2019, 2019, null, null, null, null]);
  for (const [text, color] of [["Red", "red"], ["Vin rouge", "red"], ["Rødvin", "red"], ["Weißwein", "white"], ["Rosé", "rose"], ["Rosso", "red"], ["Champagne", "sparkling"], ["White - Sweet/Dessert", "sweet"], ["", "other"]]) assert.equal(wi.wiColor(text), color, text);
  assert.deepEqual(json(["B3", "b-03", "2/3", "Shelf", "", "0/1"].map(wi.wiSlot)), [{ row: 1, col: 2 }, { row: 1, col: 2 }, { row: 1, col: 2 }, null, null, null]);
  assert.equal(wi.wiSlotName({ row: 1, col: 2 }), "B3");
});

test("the list of bottles is found in an attribute or an answer, however deep", () => {
  assert.deepEqual(json(wi.wiList({ friendly_name: "Wine", tags: ["a"], data: { "sensor.x": { bottles: [{ wine: "A" }] } } })), [{ wine: "A" }]);
  assert.equal(wi.wiList({ a: 1 }), null);
});

test("a bottle's fields, by their usual names or by the config", () => {
  const b = wi.wiBottle({ Wine: "Chinon", Vintage: "2017", Quantity: "3", BeginConsume: 2020, EndConsume: 2026, Color: "Red", Location: "Rack 1 B3", iWine: 12 }, 0);
  assert.deepEqual([b.name, b.vintage, b.n, b.from, b.to, b.color, b.rack, b.place, b.key], ["Chinon", 2017, 3, 2020, 2026, "red", "Rack 1", "B3", "12"]);
  assert.equal(wi.wiBottle({ libelle: "Sancerre" }, 4, { name: "libelle" }).name, "Sancerre");
  assert.deepEqual(json(wi.wiBottles([{ name: "A", quantity: 0 }, { name: "" }, { name: "B" }]).map((x) => x.name)), ["B"], "none left, no name");
});

test("when to drink, and in which order", () => {
  const w = (name, from, to) => ({ name, vintage: null, n: 1, from, to });
  assert.deepEqual([w("a", 2020, 2025), w("b", 2020, 2026), w("c", 2020, 2030), w("d", 2028, 2030), w("e", null, null)].map((b) => wi.wiState(b, 2026)), ["past", "last", "ready", "keep", "unknown"]);
  const list = wi.wiWines([w("late", 2020, 2030), w("soon", 2020, 2027), w("last", 2020, 2026), w("soon", 2020, 2027)], 2026);
  assert.deepEqual(json(list.map((x) => [x.name, x.n])), [["last", 1], ["soon", 2], ["late", 1]]);
});

test("racks: as large as their furthest bottle, or as the config says", () => {
  const b = (rack, bin) => wi.wiBottle({ name: "A", rack, bin }, 0);
  const racks = wi.wiRacks([b("10", "A1"), b("2", "C4"), b("Fridge", "top")], { racks: [{ name: "2", rows: 5, columns: 8 }] });
  assert.deepEqual(json(racks.map((r) => [r.name, r.rows, r.cols])), [["2", 5, 8], ["10", 1, 1]]);
});

test("climate: the limits by default in °C and °F, the worst first", () => {
  const climate = (t, unit, hum, config = {}) => wi.wiClimate({ states: { t: { state: String(t), attributes: { unit_of_measurement: unit } }, h: { state: String(hum), attributes: {} } } }, { temperature: "t", humidity: "h", ...config }).warn;
  assert.deepEqual([climate(12, "°C", 70), climate(18, "°C", 70), climate(55, "°F", 70), climate(65, "°F", 70), climate(5, "°C", 70), climate(12, "°C", 40)], [null, "warm", null, "warm", "cold", "dry"]);
  assert.equal(climate(18, "°C", 70, { temperature_max: 20 }), null);
});

test("full card: what to open first, what is ready, the climate, the racks", async () => {
  const { html } = await make("wine-cellar-card", "ready");
  const h = html();
  assert.match(h, /tone t-green"/);
  assert.match(h, /139/);
  assert.ok(h.indexOf("Muscadet 2021") < h.indexOf("Sancerre 2023"), "the last year first");
  assert.match(h, /Last year · 4 bottles/);
  assert.match(h, /4 racks/);
  assert.match(h, /12\.4/);
  assert.match(h, /To keep longer/);
});

test("too warm: first in the header", async () => {
  const { html } = await make("wine-cellar-card", "warm");
  assert.match(html(), /tone t-red"/);
  assert.match(html(), /18\.6 °C · above 16 °C/);
});

test("the rack's plan, a slot chosen, « Opened » confirmed then sent once with the bottle's fields", async () => {
  const { card, hass, html } = await make("wine-cellar-card", "ready");
  Object.assign(card, { _rack: 0, _sel: "B3" });
  card._redraw();
  assert.match(html(), /class="plan"/);
  assert.match(html(), /Muscadet 2021/);
  assert.match(html(), /data-ask="b0"/);
  card._ask = "b0";
  card._redraw();
  assert.match(html(), /data-open="b0"/);
  const sent = card._openBottle("b0");
  assert.doesNotMatch(html(), /data-open=/, "no second tap");
  await sent;
  assert.deepEqual(json(hass.calls), [["wine_cellar", "drink", { barcode: "b0" }]]);
  card._foldAll();
  assert.doesNotMatch(html(), /class="plan"/);
});

test("without drinking dates: the wines and their count", async () => {
  const { html } = await make("wine-cellar-card", "plain");
  assert.match(html(), /tone t-green"/);
  assert.match(html(), /All good/);
  assert.doesNotMatch(html(), /Open these first/);
});

test("an inventory read through an action, kept when a later call fails", async () => {
  const asked = [];
  let ok = true;
  const callWS = async (msg) => {
    asked.push(msg);
    if (!ok) throw new Error("not loaded");
    return { response: { "sensor.cellar": { wines: [{ Wine: "Bandol", Vintage: 2018 }] } } };
  };
  const { card, html } = await make("wine-cellar-card", "ready", { config: { entity: undefined, action: "wine_cellar.get_inventory", action_data: { a: 1 } }, callWS });
  assert.deepEqual(json(asked), [{ type: "call_service", domain: "wine_cellar", service: "get_inventory", service_data: { a: 1 }, return_response: true }]);
  assert.match(html(), /Bandol 2018/);
  ok = false;
  card._tick();
  await settle();
  assert.equal(asked.length, 2);
  assert.match(html(), /Bandol 2018/);
});

test("nothing set, an entity gone, an empty cellar", async () => {
  assert.match((await make("wine-cellar-card", "ready", { config: { entity: undefined } })).html(), /Set the inventory/);
  assert.match((await make("wine-cellar-card", "ready", { states: {} })).html(), /not available right now/);
  assert.match((await make("wine-cellar-card", "ready", { config: { bottles: [] } })).html(), /The cellar is empty/);
});

test("mini card: three figures; an inventory's text escaped", async () => {
  const { html } = await make("wine-cellar-mini-card", "ready");
  assert.match(html(), /Last year/);
  assert.doesNotMatch(html(), /Muscadet/);
  const full = await make("wine-cellar-card", "ready", { config: { bottles: [{ name: "<img src=x>", bin: "A1", rack: '"><i>' }] } });
  assert.doesNotMatch(full.html(), /<img src=x>|"><i>/);
});
