// ── Cellar ───────────────────────────────────────────────────────────────────
// The bottles read from an inventory (an entity's attribute, an action's answer or the card's own list), when to
// drink them and where they lie: shared by the full and the mini card, and read by the tests.

// The names an inventory may give each field, the most precise first (compared in lower case, without separators).
export const WI_FIELDS = {
  id: ["id", "bottleid", "barcode", "winebarcode", "iwine", "uuid"],
  name: ["wine", "winename", "name", "title", "label"],
  vintage: ["vintage", "year"],
  quantity: ["quantity", "qty", "count", "bottles", "stock", "amount"],
  from: ["beginconsume", "drinkfrom", "drinkafter", "drinkingwindowstart", "windowstart", "maturityfrom", "from"],
  to: ["endconsume", "drinkuntil", "drinkby", "drinkbefore", "drinkingwindowend", "windowend", "maturityto", "until", "to"],
  color: ["color", "colour", "type", "category", "winetype"],
  region: ["appellation", "region", "subregion", "country"],
  rack: ["rack", "rackname", "cabinet", "location", "storage", "cellar", "zone"],
  place: ["bin", "slot", "position", "place", "spot"],
};

const wiKey = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, "");
const wiText = (v) => (v == null || typeof v === "object" ? "" : String(v).trim());

// A year out of a year, a date or a text; null for none (CellarTracker writes 1001 and 9999 for « none »).
export const wiYear = (v) => {
  const y = Number(/\d{4}/.exec(wiText(v))?.[0]);
  return y >= 1800 && y <= 2200 ? y : null;
};

// red, white, rose, sparkling, sweet or other, whatever the language the inventory is written in.
export const wiColor = (v) => {
  const s = wiText(v).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (/spark|champ|cremant|mousseux|petill|bull|schaum|sekt|spum|cava|prosecco/.test(s)) return "sparkling";
  if (/sweet|dessert|liquoreux|moelleux|fortif|port\b|suss|dolce/.test(s)) return "sweet";
  if (/ros[ea]/.test(s)) return "rose";
  if (/red|rouge|rot|tinto|rosso|rood|rod\b|r\u00f8d|crven|crn|cerven/.test(s)) return "red";
  if (/white|blanc|weiss|wei\u00df|bianco|branco|wit\b|bel[aeo]/.test(s)) return "white";
  return "other";
};

// « B3 », « b-03 » or « 2/7 » (row / column): the row (0 = A) and the column (0 = 1); null for anything else.
export const wiSlot = (v) => {
  const s = wiText(v).toUpperCase();
  const m = /^([A-Z])\s*[-./ ]?\s*(\d{1,2})$/.exec(s);
  if (m && Number(m[2])) return { row: m[1].charCodeAt(0) - 65, col: Number(m[2]) - 1 };
  const n = /^(\d{1,2})\s*[-./x ]\s*(\d{1,2})$/i.exec(s);
  if (n && Number(n[1]) && Number(n[1]) <= 26 && Number(n[2])) return { row: Number(n[1]) - 1, col: Number(n[2]) - 1 };
  return null;
};

export const wiSlotName = ({ row, col }) => `${String.fromCharCode(65 + row)}${col + 1}`;

// The first list of objects in an answer or an attribute, however deep (an action answers by entity).
export const wiList = (v, depth = 0) => {
  if (Array.isArray(v)) return v.some((x) => x && typeof x === "object" && !Array.isArray(x)) ? v.filter((x) => x && typeof x === "object") : null;
  if (!v || typeof v !== "object" || depth > 4) return null;
  for (const x of Object.values(v)) {
    const hit = wiList(x, depth + 1);
    if (hit) return hit;
  }
  return null;
};

// One bottle (or several of the same place) out of a row; `fields` of the config names a field by hand.
export const wiBottle = (row, i, fields = {}) => {
  const byKey = new Map(Object.entries(row).map(([k, v]) => [wiKey(k), v]));
  const get = (f) => {
    if (fields?.[f]) return row[fields[f]] ?? byKey.get(wiKey(fields[f]));
    for (const k of WI_FIELDS[f]) if (wiText(byKey.get(k))) return byKey.get(k);
    return null;
  };
  const qty = get("quantity");
  const n = qty == null ? 1 : Number(qty);
  const place = wiText(get("place"));
  const rack = wiText(get("rack"));
  // « Rack 1 B3 » in a single field: the rack and the slot.
  const joined = place ? null : /^(.*\S)\s*[-·,/ ]\s*([A-Za-z]\s?\d{1,2})$/.exec(rack);
  return {
    key: wiText(get("id")) || String(i),
    row,
    name: wiText(get("name")),
    vintage: wiYear(get("vintage")),
    n: Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 1,
    from: wiYear(get("from")),
    to: wiYear(get("to")),
    color: wiColor(get("color")),
    region: wiText(get("region")),
    rack: joined ? joined[1] : rack,
    place: joined ? joined[2].toUpperCase() : place,
    slot: wiSlot(joined ? joined[2] : place),
  };
};

export const wiBottles = (rows, fields) => (rows || []).map((r, i) => wiBottle(r, i, fields)).filter((b) => b.name && b.n > 0);

// past (its window is over), last (its last year), ready, keep (too young) or unknown (no window).
export const wiState = (b, year) => {
  if (b.from == null && b.to == null) return "unknown";
  if (b.to != null && b.to < year) return "past";
  if (b.from != null && b.from > year) return "keep";
  return b.to === year ? "last" : "ready";
};

// The wines: the bottles of the same name and vintage together, the ones to open first at the top (window over or
// ending, then the nearest end).
export const wiWines = (bottles, year) => {
  const out = new Map();
  for (const b of bottles) {
    const id = `${b.name}|${b.vintage}`;
    const w = out.get(id);
    if (!w) out.set(id, { ...b, id, state: wiState(b, year), at: [b] });
    else {
      w.n += b.n;
      w.at.push(b);
    }
  }
  const rank = { past: 0, last: 1, ready: 2, keep: 3, unknown: 4 };
  return [...out.values()].sort((a, b) => rank[a.state] - rank[b.state] || (a.to ?? 9999) - (b.to ?? 9999) || a.name.localeCompare(b.name));
};

// The racks: each place name that has bottles in slots, as large as its furthest slot (or as `racks` of the config
// says: `{ name, rows, columns }`), its slots by « row,col ».
export const wiRacks = (bottles, config) => {
  const own = (Array.isArray(config.racks) ? config.racks : []).filter((r) => r && typeof r === "object");
  const racks = new Map(own.map((r) => [String(r.name ?? ""), { name: String(r.name ?? ""), rows: Number(r.rows) || 0, cols: Number(r.columns) || 0, slots: {} }]));
  for (const b of bottles) {
    if (!b.slot) continue;
    if (!racks.has(b.rack)) racks.set(b.rack, { name: b.rack, rows: 0, cols: 0, slots: {} });
    const r = racks.get(b.rack);
    r.rows = Math.max(r.rows, b.slot.row + 1);
    r.cols = Math.max(r.cols, b.slot.col + 1);
    (r.slots[`${b.slot.row},${b.slot.col}`] ||= []).push(b);
  }
  return [...racks.values()].filter((r) => r.rows && r.cols).sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
};

// The cellar's climate: each reading and whether it is within its limits.
export const wiClimate = (hass, config) => {
  const of = (id) => (id ? hass.states[id] : null);
  const num = (v, d) => (v == null || v === "" || !Number.isFinite(Number(v)) ? d : Number(v));
  const t = of(config.temperature);
  const f = t?.attributes?.unit_of_measurement === "°F";
  const temp = scNum(t);
  const hum = scNum(of(config.humidity));
  const door = of(config.door);
  const max = num(config.temperature_max, f ? 61 : 16);
  const min = num(config.temperature_min, f ? 46 : 8);
  return {
    temp,
    unit: t?.attributes?.unit_of_measurement || "°C",
    max,
    min,
    hum,
    door: door && ["on", "off"].includes(door.state) ? door.state : null,
    warn: temp != null && temp > max ? "warm" : temp != null && temp < min ? "cold" : hum != null && hum < num(config.humidity_min, 50) ? "dry" : null,
  };
};
