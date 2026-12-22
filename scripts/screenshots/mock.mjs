// The mock cellar of the screenshots: an inventory entity with its bottles in an attribute, a temperature and a
// humidity sensor and a door. The clock is fixed, so that a capture only changes when the card does.
const st = (entity_id, state, attributes = {}) => ({ entity_id, state, attributes, last_changed: "2026-12-22T08:00:00Z", last_updated: "2026-12-22T08:00:00Z" });

export const SCENE_NAMES = ["ready", "warm", "plain"];

// name, vintage, colour, region, drink from, until, slots of rack 1 (a bottle each), more bottles in racks 2 to 4.
const WINES = [
  ["Muscadet", 2021, "White", "Loire", 2022, 2026, "B3 B4", 0],
  ["Chinon", 2017, "Red", "Loire", 2020, 2026, "D5 D6 D7 D8", 0],
  ["Crozes-Hermitage", 2020, "Red", "Northern Rhône", 2023, 2028, "C2 C3 C8", 5],
  ["Sancerre", 2023, "White", "Loire", 2024, 2027, "A5 A6 B8", 3],
  ["Bandol", 2018, "Red", "Provence", 2025, 2035, "E1 E2 E3 E5", 4],
  ["Tavel", 2025, "Rosé", "Southern Rhône", 2026, 2028, "C4", 2],
  ["Pomerol", 2016, "Red", "Bordeaux", 2028, 2038, "A7 B1 B2 D2 D4", 28],
  ["Sauternes", 2015, "Sweet", "Bordeaux", 2030, 2045, "A1 A2 C1", 12],
  ["Barolo", 2019, "Red", "Piedmont", 2029, 2042, "C7 D1 D3", 32],
  ["Champagne", null, "Sparkling", "Champagne", 2027, 2031, "E6", 24],
];
const slot = (i) => `${"ABCDE"[Math.floor(i / 8) % 5]}${(i % 8) + 1}`;

const bottles = (plain) => {
  const out = [];
  let k = 0;
  for (const [Wine, Vintage, Color, Appellation, BeginConsume, EndConsume, slots, more] of WINES) {
    const window = plain ? {} : { BeginConsume, EndConsume };
    for (const Bin of slots.split(" ")) out.push({ Barcode: `b${out.length}`, Wine, Vintage, Color, Appellation, ...window, ...(plain ? {} : { Location: "1", Bin }) });
    for (let i = 0; i < more; i++, k++) out.push({ Barcode: `b${out.length}`, Wine, Vintage, Color, Appellation, ...window, ...(plain ? {} : { Location: String(2 + (Math.floor(k / 40) % 3)), Bin: slot(k % 40) }) });
  }
  return out;
};

export const pageScript = () => `(() => {
  const N = ${new Date(2026, 11, 22, 10, 0).getTime()};
  const R = Date;
  window.Date = class extends R {
    constructor(...a) { super(...(a.length ? a : [N])); }
    static now() { return N; }
  };
})();`;

export const setup = (s) => {
  const plain = s.scene === "plain";
  return {
    hass: {
      language: "en",
      locale: { language: "en" },
      config: {},
      entities: {},
      states: {
        "sensor.wine_inventory": st("sensor.wine_inventory", "139", { bottles: bottles(plain), friendly_name: "Wine inventory" }),
        "sensor.cellar_temperature": st("sensor.cellar_temperature", s.scene === "warm" ? "18.6" : "12.4", { unit_of_measurement: "°C", device_class: "temperature" }),
        "sensor.cellar_humidity": st("sensor.cellar_humidity", "71", { unit_of_measurement: "%", device_class: "humidity" }),
        "binary_sensor.cellar_door": st("binary_sensor.cellar_door", "off", { device_class: "door" }),
      },
    },
    config: { entity: "sensor.wine_inventory", temperature: "sensor.cellar_temperature", humidity: "sensor.cellar_humidity", door: "binary_sensor.cellar_door", open_action: { action: "wine_cellar.drink", data: { barcode: "{Barcode}" } }, ...s.config },
    open: s.open,
  };
};
