// Renders the wine cellar cards with a mock home and saves the README screenshots.
// Usage: npm install && npm run build && node scripts/screenshots/wine-cellar.mjs
// Renders wine-cellar-ready, wine-cellar-warm, wine-cellar-plain, wine-cellar-rack, wine-cellar-slot,
// wine-cellar-narrow, wine-cellar-mini-ready, wine-cellar-mini-warm and wine-cellar-mini-zoom, each with its -dark twin.
import { pair, shoot } from "./harness.mjs";
import { pageScript, setup } from "./mock.mjs";

const rack = '[data-go="0"].fh';
await shoot({
  prefix: "wine-cellar",
  tag: "wine-cellar-card",
  shots: [
    ...["ready", "warm", "plain"].flatMap((scene) => pair(scene, { scene })),
    ...pair("rack", { scene: "ready", open: rack }),
    ...pair("slot", { scene: "ready", open: "[data-sel=B3]" }),
    ...pair("narrow", { scene: "ready", width: 300 }),
  ],
  setup,
  ws: pageScript(),
});
await shoot({
  prefix: "wine-cellar-mini",
  tag: "wine-cellar-mini-card",
  shots: [...pair("ready", { scene: "ready" }), ...pair("warm", { scene: "warm" }), ...pair("zoom", { scene: "ready", open: ".zoom" })],
  setup,
  ws: pageScript(),
});
