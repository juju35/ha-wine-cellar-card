/**
 * wine-cellar-card / wine-cellar-mini-card: a wine cellar, illustrated. The bottles to open first, where they lie on
 * the plan of their rack, and the cellar's climate.
 * https://github.com/juju35/ha-wine-cellar-card
 */

// An inventory read through an action is asked for again every 30 minutes.
const WI_REFRESH = 30 * 60 * 1000;
// The wines listed in each group before « show all ».
const WI_LIST = 4;
const WI_COLORS = { red: "#7a1f35", white: "#c9ae45", rose: "#d9847c", sparkling: "#d8c98a", sweet: "#b98a2e", other: "#6b7a70" };
const WI_STATE_TONE = { past: "red", last: "amber", ready: "green", keep: "grey", unknown: "grey" };
// The rings of the rack's plan, drawn on dark wood in both themes.
const WI_RING = { past: "#ff7a6b", last: "#ffb03a", ready: "#58c98a", keep: "#28402f", unknown: "#28402f" };

// ── Header ───────────────────────────────────────────────────────────────────
// A vaulted cellar: a rack, a bottle and its glass, three barrels under the lamp. Too warm, the stone reddens and a
// thermometer takes the bottle's place.
const wiScene = (hot, night, uid) => {
  const sky = hot ? (night ? ["#3a2320", "#241817"] : ["#f6dcc8", "#eac3a6"]) : night ? ["#2b2421", "#1d1917"] : ["#efe3d2", "#dcc9b0"];
  const joint = night ? "#3d332e" : hot ? "#d9a98a" : "#cdb798";
  const arch = night ? "#120f0e" : hot ? "#cf9a78" : "#c4a986";
  const rows = [0, 15, 30, 45, 60, 75];
  // The stones run on under the title, up to a wide card's left edge.
  const stones = rows.map((y, r) => `<path d="M-900 ${y}H380${Array.from({ length: 38 }, (_, i) => `M${380 - (r % 2) * 17 - i * 34} ${y}v15`).join("")}"/>`).join("");
  const caps = ["#6b1f34", "#7f2a40", "#8f3a3a", "#c9b45a", "#6b1f34", "#3f6b45"];
  const empty = new Set([2, 8, 15]);
  const rack = Array.from({ length: 16 }, (_, i) => {
    const x = (234.8 + (i % 4) * 12.1).toFixed(1);
    const y = (40.6 + Math.floor(i / 4) * 12.1).toFixed(1);
    const hole = `<circle cx="${x}" cy="${y}" r="5" fill="${night ? "#1c120c" : "#4d2f1a"}"/>`;
    return empty.has(i) ? hole : `${hole}<circle cx="${x}" cy="${y}" r="4.1" fill="#1d3527"/><circle cx="${x}" cy="${y}" r="2.3" fill="${caps[(Math.floor(i / 4) * 3 + (i % 4)) % 6]}"/>`;
  }).join("");
  const [wood, stave, hoop] = night ? ["#6d4428", "#53331e", "#2f3036"] : ["#b97b48", "#97602f", "#5b5f68"];
  const barrel = (x, y) =>
    `<circle cx="${x}" cy="${y}" r="14" fill="${hoop}"/><circle cx="${x}" cy="${y}" r="11.8" fill="${wood}"/><path d="M${x - 8} ${y - 8}v16M${x - 4} ${y - 10.6}v21M${x} ${y - 11.4}v23M${x + 4} ${y - 10.6}v21M${x + 8} ${y - 8}v16" stroke="${stave}"/><path d="M${x - 11.6} ${y}h23.2" stroke="${stave}" stroke-width="3"/><circle cx="${x}" cy="${y + 7.7}" r="2" fill="${hoop}"/><rect x="${x - 0.8}" y="${y + 7.7}" width="1.6" height="5" fill="#c9a24b"/>`;
  const front = hot
    ? '<rect x="286" y="40" width="10" height="34" rx="5" fill="#fff" stroke="#8f3a2a"/><rect x="289.5" y="46" width="3" height="20" fill="#d23b2a"/><circle cx="291" cy="68" r="4" fill="#d23b2a"/>'
    : '<path d="M288 84V66Q288 63 290 61V53H294V61Q296 63 296 66V84Z" fill="#1f3a2a"/><rect x="288" y="69" width="8" height="8" fill="#f2e6c9"/><rect x="290" y="52" width="4" height="5" fill="#8c2238"/><path d="M298.5 70H305.5Q306.500 77 302 78V83H304.500V84H299.500V83H302V78Q297.500 77 298.500 70Z" fill="#fff" opacity=".75"/><path d="M298.400 73H305.700Q305.500 77.500 302 77.700Q298.500 77.500 298.400 73Z" fill="#8c2238"/>';
  const svg = `<defs><radialGradient id="${uid}l"><stop offset="0" stop-color="#ffc864" stop-opacity="${night ? 0.75 : 0.6}"/><stop offset="1" stop-color="#ffc864" stop-opacity="0"/></radialGradient></defs>
    <g stroke="${joint}" stroke-width=".7" opacity=".5" fill="none">${stones}</g>
    <path d="M221 84V44Q221 8 300 8Q379 8 379 44V84" fill="${night ? "#15110f" : "#b7966e"}" opacity=".45"/><path d="M216 84V44Q216 3 300 3Q384 3 384 44V84" fill="none" stroke="${arch}" stroke-width="7"/>
    <circle cx="300" cy="26" r="52" fill="url(#${uid}l)"/><rect x="228" y="34" width="50" height="50" rx="1.5" fill="${night ? "#4a2f1e" : "#8a5a34"}"/>${rack}${barrel(326, 70)}${barrel(355, 70)}${barrel(340.5, 45)}
    <path d="M300 8V17" stroke="#2f3036" stroke-width="1.2"/><path d="M294 22Q300 13 306 22Z" fill="#2f3036"/><circle cx="300" cy="24" r="3.2" fill="#ffe3a0"/>${front}`;
  return { svg, sky, ground: night ? ["#3a312b", "#2a231f"] : ["#a58a6b", "#8a7053"] };
};

// A bottle, its capsule and label in the wine's colour.
const wiBottleSvg = (color, h) =>
  `<svg class="bt" viewBox="0 0 16 48" width="${h / 3}" height="${h}" aria-hidden="true"><path d="M1.500 45V20Q1.500 16.500 5 14V4H11V14Q14.500 16.500 14.500 20V45Q14.500 47 12.500 47H3.500Q1.500 47 1.500 45Z" fill="#2c4a38"/><rect x="4.500" y="1.500" width="7" height="8" rx="1" fill="${WI_COLORS[color]}"/><rect x="1.500" y="24" width="13" height="14" fill="#f6ecd4"/><rect x="4" y="27" width="8" height="2" fill="${WI_COLORS[color]}"/><path d="M4 32H12M5 35H11" stroke="#9b8c6c" stroke-width=".9"/></svg>`;

// ── Card ─────────────────────────────────────────────────────────────────────
class WineCellarCard extends ScCard {
  static tag = "wine-cellar-card";
  static icon = "mdi:bottle-wine";
  static i18n = WI_I18N;
  static tones = { ready: "green", ok: "green", last: "amber", warm: "red", cold: "blue", dry: "amber" };
  static refresh = WI_REFRESH;
  static defaults = { illustration: true, animations: true, illustration_theme: "auto", show_subtitle: true, show_climate: true, show_racks: true };

  // A few bottles of its own, for the card picker.
  static getStubConfig() {
    const y = new Date().getFullYear();
    return {
      bottles: [
        { name: "Chinon", vintage: y - 9, quantity: 4, color: "red", drink_until: y, rack: "1", bin: "B2" },
        { name: "Sancerre", vintage: y - 3, quantity: 3, color: "white", drink_from: y - 2, drink_until: y + 1, rack: "1", bin: "A4" },
      ],
    };
  }

  getCardSize() {
    return 7;
  }

  _foldAll() {
    this._rack = null;
    this._sel = null;
    this._ask = null;
    this._all = null;
    super._foldAll();
  }

  _unfolded() {
    return this._rack != null || !!this._all || super._unfolded();
  }

  // The inventory's rows: `bottles` of the config, the answer of `action`, or the first list in an attribute of
  // `entity`.
  _rows() {
    const c = this._config;
    if (Array.isArray(c.bottles)) return c.bottles;
    if (c.action) return this._answer?.rows ?? null;
    const attrs = this._hass.states[c.entity]?.attributes;
    return attrs ? (wiList(c.attribute ? attrs[c.attribute] : attrs) ?? []) : null;
  }

  // The inventory asked for through its action (with an answer), kept when a later call fails.
  async _fetch(key) {
    const c = this._config;
    const [domain, service] = String(c.action).split(".");
    this._busy = true;
    this._stale = false;
    let rows = null;
    try {
      const msg = { type: "call_service", domain, service, service_data: c.action_data || {}, return_response: true };
      if (c.entity) msg.target = { entity_id: c.entity };
      const res = await this._hass.callWS(msg);
      rows = wiList(res?.response) ?? [];
    } catch {
      // Not loaded yet, or refused: asked again on the timer.
    } finally {
      this._busy = false;
    }
    this._answer = { key, rows: rows ?? (this._answer?.key === key ? this._answer.rows : null), failed: !rows };
    this._redraw();
  }

  _collect() {
    const h = this._hass;
    const c = this._config;
    const year = rcParts(Date.now(), rcZone(h)).y;
    const climate = wiClimate(h, c);
    const base = { climate, rack: this._rack, sel: this._sel, ask: this._ask, all: this._all, year };
    if (!Array.isArray(c.bottles) && c.action && h.callWS) {
      // The inventory's entity changed (a bottle in or out): the action is asked again.
      const key = JSON.stringify([c.action, c.action_data, c.entity, c.entity ? h.states[c.entity]?.last_updated : ""]);
      if (!this._busy && (this._stale || this._answer?.key !== key)) this._fetch(key);
    }
    const rows = this._rows();
    if (!rows) {
      const loading = c.action && !this._answer;
      return { ...base, state: loading ? "loading" : c.entity || c.action ? "offline" : "none", pill: loading || (!c.entity && !c.action) ? "" : this._t("st_offline"), hint: this._t(loading ? "loading" : c.entity || c.action ? "offline" : "none") };
    }
    const inv = rcMemo((this._memo ||= {}), "inv", [rows, c, year], () => {
      const bottles = wiBottles(rows, c.fields);
      const wines = wiWines(bottles, year);
      const count = (...states) => wines.filter((w) => states.includes(w.state)).reduce((a, w) => a + w.n, 0);
      return { wines, racks: wiRacks(bottles, c), total: bottles.reduce((a, b) => a + b.n, 0), last: count("past", "last"), ready: count("past", "last", "ready"), windows: wines.some((w) => w.state !== "unknown") };
    });
    // The climate first: a cellar out of its limits is worth more than a bottle.
    const warn = climate.warn;
    const state = warn ?? (inv.ready ? "ready" : inv.windows ? "keep" : "ok");
    const pill = warn ? this._t(`st_${warn}`) : inv.ready ? this._t("st_ready", { n: this._fmt(inv.ready) }) : this._t(inv.windows ? "st_keep" : "st_ok");
    let sub = this._count(inv.total);
    if (warn === "warm" || warn === "cold") sub = `${this._temp(climate)} · ${this._t(warn === "warm" ? "above" : "under", { v: `${this._fmt(warn === "warm" ? climate.max : climate.min)} ${climate.unit}` })}`;
    else if (warn === "dry") sub = this._t("humidity_at", { v: `${this._fmt(climate.hum)} %` });
    else if (this._rack != null && inv.racks[this._rack]) sub = this._t("rack_of", { i: this._fmt(this._rack + 1), n: this._fmt(inv.racks.length) });
    else if (inv.last) sub = this._t("open_soon", { n: this._fmt(inv.last) });
    return { ...base, ...inv, state, pill, sub };
  }

  _count(n) {
    return this._tn("bottles", n, { n: this._fmt(n) });
  }

  _temp({ temp, unit }) {
    return `${this._fmt(temp, 1)} ${unit}`;
  }

  _scene(m, night, uid) {
    return wiScene(m.state === "warm", night, uid);
  }

  _rackName(r, i) {
    return r.name ? (/^\d+$/.test(r.name) ? this._t("rack", { n: r.name }) : r.name) : this._t("rack", { n: this._fmt(i + 1) });
  }

  _window(w) {
    if (w.from != null && w.to != null) return `${w.from} – ${w.to}`;
    if (w.to != null) return this._t("until", { y: w.to });
    return w.from != null ? this._t("from", { y: w.from }) : "";
  }

  _stateText(w) {
    return w.state === "unknown" ? "" : this._t(`w_${w.state}`);
  }

  // One wine: its bottle, when to drink it and where its first bottle lies (a button to the rack's plan).
  _wine(w, m) {
    const at = w.at.find((b) => b.slot) || w.at[0];
    const rack = at.slot ? m.racks.findIndex((r) => r.name === at.rack) : -1;
    const place = [at.rack && (/^\d+$/.test(at.rack) ? this._t("rack", { n: at.rack }) : at.rack), at.place].filter(Boolean).join(" · ");
    const go =
      rack >= 0 && this._config.show_racks !== false
        ? `<button class="btn" data-go="${rack}" data-sel="${rcEsc(wiSlotName(at.slot))}" data-k="go-${rcEsc(w.id)}" aria-label="${rcEsc(this._t("show_place", { w: w.name, p: place }))}"><ha-icon icon="mdi:map-marker-outline"></ha-icon><span>${rcEsc(m.racks.length > 1 && at.rack ? `${at.rack} · ${wiSlotName(at.slot)}` : wiSlotName(at.slot))}</span></button>`
        : place
          ? `<span class="mut">${rcEsc(place)}</span>`
          : "";
    const line = [this._stateText(w), w.n > 1 && this._count(w.n)].filter(Boolean).join(" · ");
    return `<div class="ct t-${WI_STATE_TONE[w.state]}">${wiBottleSvg(w.color, 42)}<span class="cx"><span class="cn">${rcEsc([w.name, w.vintage].filter(Boolean).join(" "))}</span><span class="cs">${rcEsc(line)}</span><span class="mut">${rcEsc(this._window(w) || w.region)}</span></span>${go}</div>`;
  }

  // A group of wines, the first ones then all of them (« 12 more »).
  _group(m, key, title, right, wines) {
    if (!wines.length) return "";
    const max = m.all === key ? wines.length : WI_LIST;
    const more = wines.length > max ? `<button class="btn more" data-all="${key}" data-k="all-${key}">${rcEsc(this._t("more", { n: this._fmt(wines.length - max) }))}</button>` : "";
    return `${this._sec(title, right)}<div class="list">${wines.slice(0, max).map((w) => this._wine(w, m)).join("")}</div>${more}`;
  }

  _climate(m) {
    const c = m.climate;
    if (this._config.show_climate === false) return "";
    const tiles = [
      c.temp != null && this._stat(this._t("temperature"), this._fmt(c.temp, 1), c.unit, c.warn === "warm" ? "red" : c.warn === "cold" ? "blue" : "green"),
      c.hum != null && this._stat(this._t("humidity"), this._fmt(c.hum), "%", c.warn === "dry" ? "amber" : "green"),
      c.door != null && this._stat(this._t("door"), this._t(c.door === "on" ? "door_open" : "door_shut"), "", c.door === "on" ? "amber" : ""),
    ].filter(Boolean);
    return tiles.length ? `<div class="g3">${tiles.join("")}</div>` : "";
  }

  _body(m) {
    if (m.rack != null && m.racks[m.rack]) return this._plan(m);
    const by = (...s) => m.wines.filter((w) => s.includes(w.state));
    const first = by("past", "last");
    const ready = by("ready");
    const n = (list) => this._count(list.reduce((a, w) => a + w.n, 0));
    const top = `<div class="big"><div><span class="bl">${rcEsc(this._t("in_cellar"))}</span><div class="bv">${rcEsc(this._fmt(m.total))}</div></div>${m.windows ? `<div class="br"><b class="gn t-${m.ready ? "green" : "grey"}">${rcEsc(this._fmt(m.ready))}</b><span class="mut">${rcEsc(this._t("ready_drink"))}</span></div>` : ""}</div>`;
    const empty = m.total ? "" : `<div class="hint">${rcEsc(this._t("empty"))}</div>`;
    const rest = by("keep");
    const unknown = by("unknown");
    const fold = (key, title, list) => (list.length ? this._fold(key, this._t(title), n(list), () => `<div class="list">${list.map((w) => this._wine(w, m)).join("")}</div>`) : "");
    const racks =
      m.racks.length && this._config.show_racks !== false
        ? `<div class="fold"><button class="fh" data-go="0" data-k="racks"><span class="st">${rcEsc(this._t("rack_plan"))}</span><span class="tot">${rcEsc(this._tn("racks", m.racks.length, { n: this._fmt(m.racks.length) }))}</span><ha-icon icon="mdi:chevron-right"></ha-icon></button></div>`
        : "";
    return (
      top +
      empty +
      this._group(m, "first", this._t("open_first"), n(first), first) +
      this._group(m, "ready", this._t("ready_now"), n(ready), ready) +
      (m.windows ? "" : this._group(m, "wines", this._t("wines"), n(unknown), unknown)) +
      this._climate(m) +
      racks +
      fold("keep", "keep_longer", rest) +
      (m.windows ? fold("unknown", "no_window", unknown) : "")
    );
  }

  // The rack seen from the front: a circle a slot, ringed in its state's colour; the slot chosen below.
  _plan(m) {
    const r = m.racks[m.rack];
    const S = 42;
    const W = 22 + r.cols * S;
    const H = 20 + r.rows * S;
    let used = 0;
    let slots = "";
    const seen = { past: 0, last: 0, ready: 0, keep: 0, unknown: 0 };
    for (let row = 0; row < r.rows; row++)
      for (let col = 0; col < r.cols; col++) {
        const x = 22 + col * S + S / 2 - 2;
        const y = 18 + row * S + S / 2 - 1;
        const name = wiSlotName({ row, col });
        const list = r.slots[`${row},${col}`];
        const on = m.sel === name;
        const pick = on ? `<rect x="${x - 19.5}" y="${y - 19.5}" width="39" height="39" rx="9" fill="none" stroke="#fff" stroke-width="2.5"/>` : "";
        if (!list) {
          slots += `<circle cx="${x}" cy="${y}" r="16.5" fill="#4d2f1a" opacity=".35"/>${pick}`;
          continue;
        }
        used += 1;
        const b = list[0];
        const state = wiState(b, m.year);
        const n = list.reduce((a, x2) => a + x2.n, 0);
        seen[state] += n;
        const mark = state === "last" || state === "past" ? `<circle cx="${x + 11}" cy="${y - 11}" r="6.5" fill="${WI_RING[state]}"/><text x="${x + 11}" y="${y - 7}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3a2205">!</text>` : "";
        const many = n > 1 ? `<text x="${x}" y="${y + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${n}</text>` : "";
        slots += `<g class="slot" data-slot="${name}" data-k="slot-${name}" role="button" tabindex="0" aria-label="${rcEsc(`${name} · ${[b.name, b.vintage].filter(Boolean).join(" ")}`)}"><circle cx="${x}" cy="${y}" r="16.5" fill="#4d2f1a"/><circle cx="${x}" cy="${y}" r="13.5" fill="#1d3527" stroke="${WI_RING[state]}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="7.5" fill="${WI_COLORS[b.color]}"/>${many}${mark}${pick}</g>`;
      }
    const label = (x, y, t) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${t}</text>`;
    const rowsL = Array.from({ length: r.rows }, (_, i) => label(10, 18 + i * S + S / 2 + 3, String.fromCharCode(65 + i))).join("");
    const colsL = Array.from({ length: r.cols }, (_, i) => label(22 + i * S + S / 2 - 2, 13, i + 1)).join("");
    const tabs = m.racks.length > 1 ? `<div class="acts">${m.racks.map((x, i) => `<button class="btn${i === m.rack ? " on" : ""}" data-go="${i}" data-k="rack-${i}" aria-pressed="${i === m.rack}">${rcEsc(this._rackName(x, i))}</button>`).join("")}</div>` : "";
    const free = r.rows * r.cols - used;
    const legend = [["last", seen.past + seen.last, "w_last"], ["ready", seen.ready, "w_ready"], ["keep", seen.keep, "w_keep"]]
      .filter(([, n]) => n)
      .map(([s, n, k]) => `<span><i style="border-radius:50%;background:${s === "keep" ? "#6b7a70" : WI_RING[s]}"></i>${rcEsc(this._t(k))} ${rcEsc(this._fmt(n))}</span>`)
      .join("");
    return `<div class="acts"><button class="btn" data-back="1" data-k="back"><ha-icon icon="mdi:chevron-left"></ha-icon><span>${rcEsc(this._t("all_bottles"))}</span></button></div>${tabs}
      <div class="plan"><svg viewBox="0 0 ${W} ${H}" role="group" aria-label="${rcEsc(this._rackName(r, m.rack))}"><rect width="${W}" height="${H}" rx="10" fill="#8a5a34"/><rect x="20" y="18" width="${W - 24}" height="${H - 22}" rx="6" fill="#74492a"/>${rowsL}${colsL}${slots}</svg></div>
      <div class="lg">${legend}<span>${rcEsc(this._tn("free", free, { n: this._fmt(free) }))}</span></div>${this._chosen(m, r)}${this._climate(m)}`;
  }

  // The slot chosen: its bottle in full and, with `open_action`, the button that takes it out of the inventory.
  _chosen(m, r) {
    const slot = m.sel && wiSlot(m.sel);
    const list = slot && r.slots[`${slot.row},${slot.col}`];
    if (!list) return `<div class="hint">${rcEsc(this._t("pick_slot"))}</div>`;
    const cards = list.map((b) => {
      const state = wiState(b, m.year);
      const asked = m.ask === b.key;
      const act = this._config.open_action
        ? `<span class="acts">${asked ? `<button class="btn on" data-open="${rcEsc(b.key)}" data-k="open">${rcEsc(this._t("confirm"))}</button><button class="btn" data-cancel="1" data-k="cancel">${rcEsc(this._t("cancel"))}</button>` : `<button class="btn" data-ask="${rcEsc(b.key)}" data-k="open">${rcEsc(this._t("opened"))}</button>`}</span>`
        : "";
      const line = [b.color !== "other" && this._t(`c_${b.color}`), b.region, b.n > 1 && this._count(b.n)].filter(Boolean).join(" · ");
      const win = this._window(b);
      return `<div class="ct t-${WI_STATE_TONE[state]} chosen">${wiBottleSvg(b.color, 66)}<span class="cx"><span class="cn">${rcEsc([b.name, b.vintage].filter(Boolean).join(" "))}</span><span class="mut">${rcEsc(line)}</span><span class="cs">${rcEsc([this._stateText({ state }), win].filter(Boolean).join(" · "))}</span>${act}</span></div>`;
    });
    return `${this._sec(this._t("selected"), m.sel)}<div class="list">${cards.join("")}</div>`;
  }

  // « Opened », confirmed: the inventory's own action, `{…}` in its data filled in from the bottle's row.
  async _openBottle(key) {
    const c = this._config;
    const b = (this._items?.racks || []).flatMap((r) => Object.values(r.slots).flat()).find((x) => x.key === key);
    const [domain, service] = String(c.open_action?.action || "").split(".");
    // Drawn at once without its button: a second tap would take a second bottle out.
    this._ask = null;
    this._redraw();
    if (b && domain && service) {
      const fill = (v) => (typeof v === "string" ? v.replace(/\{(\w+)\}/g, (all, k) => b.row[k] ?? { id: b.key, name: b.name, vintage: b.vintage, rack: b.rack, place: b.place }[k] ?? all) : v);
      await rcCall(this._hass, domain, service, Object.fromEntries(Object.entries(c.open_action.data || {}).map(([k, v]) => [k, fill(v)])));
      this._stale = true;
    }
    this._redraw();
  }

  _bindAfter(root) {
    const on = (sel, fn) => {
      for (const el of root.querySelectorAll(sel) || []) rcOn(el, "click", () => fn(el.dataset));
    };
    const set = (values) => {
      Object.assign(this, values);
      this._redraw();
    };
    on("[data-go]", (d) => set({ _rack: Number(d.go), _sel: d.sel ?? null, _ask: null }));
    on("[data-back]", () => set({ _rack: null, _sel: null, _ask: null }));
    on("[data-all]", (d) => set({ _all: d.all }));
    on("[data-slot]", (d) => set({ _sel: d.slot, _ask: null }));
    on("[data-ask]", (d) => set({ _ask: d.ask }));
    on("[data-cancel]", () => set({ _ask: null }));
    on("[data-open]", (d) => this._openBottle(d.open));
    for (const el of root.querySelectorAll("[data-slot]") || [])
      rcOn(el, "keydown", (ev) => {
        if (ev.key !== "Enter" && ev.key !== " ") return;
        ev.preventDefault();
        set({ _sel: el.dataset.slot, _ask: null });
      });
  }

  _miniBody(m) {
    const c = m.climate;
    const temp = c.temp != null ? this._stat(this._t("temperature"), this._fmt(c.temp, 1), c.unit, c.warn === "warm" ? "red" : c.warn === "cold" ? "blue" : "green") : "";
    const reds = m.wines.filter((w) => w.color === "red").reduce((a, w) => a + w.n, 0);
    const two = m.windows
      ? this._stat(this._t("ready"), this._fmt(m.ready), "", "green") + this._stat(this._t("w_last"), this._fmt(m.last), "", m.last ? "amber" : "")
      : this._stat(this._t("in_cellar"), this._fmt(m.total)) + (reds ? this._stat(this._t("c_red"), this._fmt(reds)) : "");
    return `<div class="mbody"><div class="g3">${two}${temp}</div></div>`;
  }

  static styles = `${ScCard.styles}
    .bt { flex: none; margin: 0 4px; }
    .btn.on { border-color: var(--primary-color); color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color)); font-weight: 600; }
    .ct > .btn { flex: none; }
    .more { margin-top: 8px; }
    .chosen { align-items: flex-start; }
    .chosen .acts { margin-top: 8px; }
    .plan { margin-top: 12px; overflow-x: auto; }
    .plan svg { display: block; width: 100%; max-width: 460px; min-width: 240px; height: auto; margin: 0 auto; }
    .slot { cursor: pointer; }
    .slot:focus-visible { outline: 2px solid #fff; outline-offset: -2px; border-radius: 9px; }
  `;
}

// ── Editor ───────────────────────────────────────────────────────────────────
const wiSchema = (booleans) => (lang) => [
  { name: "entity", selector: { entity: { domain: "sensor" } } },
  { name: "action", selector: { text: {} } },
  { name: "temperature", selector: { entity: { domain: "sensor", device_class: "temperature" } } },
  { name: "temperature_max", selector: { number: { step: 0.5, mode: "box" } } },
  { name: "temperature_min", selector: { number: { step: 0.5, mode: "box" } } },
  { name: "humidity", selector: { entity: { domain: "sensor", device_class: "humidity" } } },
  { name: "humidity_min", selector: { number: { min: 0, max: 100, step: 1, mode: "box", unit_of_measurement: "%" } } },
  { name: "door", selector: { entity: { domain: "binary_sensor" } } },
  { name: "title", selector: { text: {} } },
  { name: "navigation_path", selector: { navigation: {} } },
  ...rcBooleans("show_title", "show_subtitle", "illustration", "animations", "show_climate", "show_racks", ...booleans),
  {
    name: "illustration_theme",
    selector: { select: { mode: "dropdown", options: ["auto", "day", "night"].map((value) => ({ value, label: rcT(WI_I18N, lang, `ed_theme_${value}`) })) } },
  },
  ...rcAdvanced(WI_I18N, lang, "language"),
];

const WI_HELPERS = ["entity", "action", "temperature_max", "temperature_min", "humidity_min", "zoom", "language"];

rcRegister(WineCellarCard, rcEditor({ card: WineCellarCard, helpers: WI_HELPERS, schema: wiSchema([]) }), "Wine Cellar Card", "A wine cellar: the bottles to open first, where they lie on their rack's plan and the cellar's climate");

// ── Mini card ────────────────────────────────────────────────────────────────
// The header and three figures; the zoom button opens the full card in place.
class WineCellarMiniCard extends rcMini(WineCellarCard, "wine-cellar-mini-card", "") {
  getCardSize() {
    return this._zoomed ? super.getCardSize() : 3;
  }
}

rcRegister(WineCellarMiniCard, rcEditor({ card: WineCellarMiniCard, helpers: WI_HELPERS, schema: wiSchema(["zoom"]) }), "Wine Cellar Mini Card", "The bottles ready to drink, the ones in their last year and the cellar's temperature, with a zoom to the full card");
