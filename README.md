# ha-wine-cellar-card

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-wine-cellar-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-wine-cellar-card/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-wine-cellar-card/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-wine-cellar-card/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-wine-cellar-card/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-wine-cellar-card/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-wine-cellar-card)](https://github.com/juju35/ha-wine-cellar-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-wine-cellar-card/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/images/icon.svg" alt="Wine Cellar Card" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-wine-cellar-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

<p align="center">
  <a href="https://www.cellartracker.com"><img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/images/wine_cellar.png" alt="CellarTracker" height="48"></a>&nbsp;&nbsp;
  <a href="https://www.home-assistant.io"><img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/images/home_assistant.png" alt="Home Assistant" height="48"></a>
</p>

An illustrated Lovelace card for a **wine cellar**: the bottles to open first, the ones ready to drink, where each lies on the plan of its rack, and the cellar's temperature and humidity.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-wine-cellar-card&category=plugin)

| Card | Type | What it shows |
|---|---|---|
| [Wine cellar](#screenshots) | `custom:wine-cellar-card` | The bottles in the cellar and how many are ready, the ones to open first (past their best or in their last year), the ones ready now, the climate; a tap on a place opens the plan of the rack; folded: the bottles to keep longer. |
| [Wine cellar mini](#wine-cellar-mini) | `custom:wine-cellar-mini-card` | The header and three figures (ready, last year, temperature), with a zoom to the full card. |

| Bottles to open first | Rack plan |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/screenshots/wine-cellar-ready.png" alt="Bottles to open first" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/screenshots/wine-cellar-rack.png" alt="Rack plan" width="400"> |

## Features

- **What should I open tonight?** The bottles past their best or in their last year first, then the ones ready now, the nearest end first
- **Where is it?** A tap on a bottle's place opens the **plan of its rack**: a circle a slot, ringed in amber (last year), green (at its best) or dark (too young); a tap on a slot shows its bottle
- **Opened**: with `open_action`, a button takes the bottle out of the inventory, after a confirmation
- **The climate**: temperature, humidity and door; too warm, too cold or too dry shows first, in the header and the status
- **Any inventory**: an entity holding the bottles in an attribute, an action that answers with them, or a list in YAML; the usual names of the fields are recognised, `fields` names the others
- **Without drinking dates** the card lists the wines and counts them
- **Illustrated header**: a vaulted cellar with its rack, barrels, a bottle and its glass; the stone reddens and a thermometer appears when it is too warm; night with a dark theme
- **Mini card**: the header and three figures, its zoom button opens the full card in place
- Visual editor for both cards, light and dark themes, 22 languages, no external dependency

## Supported integrations

The card reads the inventory of any integration that gives the list of the bottles, in an attribute or as the answer of an action. Among them:

| | Integration | What the cards show |
|:---:|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/images/wine_cellar.png" alt="CellarTracker" width="16"> | [Wine Cellar](https://github.com/EdLeckert/wine-cellar) (custom, for CellarTracker) | The whole inventory through its action `wine_cellar.get_inventory`: drinking dates, colour, location and bin |
| <img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/images/home_assistant.png" alt="Template" width="16"> | [Template](https://www.home-assistant.io/integrations/template/) and [REST](https://www.home-assistant.io/integrations/rest/) sensors (built in) | An inventory of your own, a list of bottles in an attribute |
| <img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/images/home_assistant.png" alt="Sensors" width="16"> | Any temperature, humidity and door sensor | The climate of the cellar |

## Prerequisites

- Home Assistant 2024.8 or later
- The inventory: an entity with the list of bottles in an attribute, an action that answers with it, or the list in the card's config

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-wine-cellar-card&category=plugin)

Then click **Install** and restart Home Assistant.

Or manually:

1. Open **Settings → Marketplace → Add from link** (top right; this needs a GitHub account connected)
2. Add `https://github.com/juju35/ha-wine-cellar-card` — Type: **Dashboard**
3. Open **Wine Cellar Card** and click **Install**
4. Clear your browser cache and refresh

The Marketplace registers the dashboard resource for you: `/local/community/ha-wine-cellar-card/ha-wine-cellar-card.js`.

### Manual

1. Download `ha-wine-cellar-card.js` and the `ha-wine-cellar-card.i18n.*.js` translation files from the [latest release](https://github.com/juju35/ha-wine-cellar-card/releases/latest)
2. Copy them all to `/config/www/` (without the translation files, the cards show in English)
3. Go to **Settings → Dashboards → Resources** → Add resource:
   - URL: `/local/ha-wine-cellar-card.js`
   - Type: **JavaScript Module**
4. Clear your browser cache and refresh
<!-- ha-marketplace:exclude-end -->

## Configuration

Every option not marked *YAML only* is in the visual editor. In YAML:

```yaml
# An inventory in the attribute of an entity, and the cellar's sensors
type: custom:wine-cellar-card
entity: sensor.wine_inventory
temperature: sensor.cellar_temperature
humidity: sensor.cellar_humidity
door: binary_sensor.cellar_door

# An inventory read through an action
type: custom:wine-cellar-card
entity: sensor.my_wine_inventory
action: wine_cellar.get_inventory

# A few bottles by hand, no integration
type: custom:wine-cellar-card
bottles:
  - name: Chinon
    vintage: 2017
    color: red
    quantity: 4
    drink_from: 2020
    drink_until: 2026
    rack: "1"
    bin: B3

# « Opened » calls your own script with the bottle's fields
type: custom:wine-cellar-card
entity: sensor.wine_inventory
open_action:
  action: script.open_bottle
  data:
    barcode: "{Barcode}"

# Three figures on a phone dashboard
type: custom:wine-cellar-mini-card
entity: sensor.wine_inventory
```

| Option | Type | Default | Description |
|---|---|---|---|
| `entity` | string | | Both: the entity holding the list of bottles, or the one `action` is called on |
| `attribute` | string | the first list found | Both, YAML only: the attribute with the list |
| `action` | string | | Both: an action that answers with the bottles, asked again every 30 minutes and when `entity` changes |
| `action_data` | object | | Both, YAML only: the data sent with `action` |
| `bottles` | list | | Both, YAML only: the bottles by hand; wins over `entity` and `action` |
| `fields` | object | | Both, YAML only: the names of the fields in your inventory ([below](#fields-of-a-bottle)) |
| `racks` | list | from the bottles | Both, YAML only: the size of each rack (`name`, `rows` up to 26, `columns` up to 99) |
| `open_action` | object | | Both, YAML only: what *Opened* calls (`action`, `data`; `{field}` is replaced by the bottle's) |
| `temperature` | string | | Both: the temperature sensor |
| `temperature_max` | number | `16` °C | Both: too warm above it |
| `temperature_min` | number | `8` °C | Both: too cold under it |
| `humidity` | string | | Both: the humidity sensor |
| `humidity_min` | number | `50` % | Both: too dry under it |
| `door` | string | | Both: the door sensor |
| `title` | string | `Wine cellar` | Card title |
| `show_title` | boolean | `true` | Both: show the title |
| `show_subtitle` | boolean | `true` | Both: the line under the title |
| `show_climate` | boolean | `true` | Both: the climate |
| `show_racks` | boolean | `true` | Both: the places and the plan of the racks |
| `navigation_path` | string | | Both: a tap on the header opens this dashboard path |
| `illustration` | boolean | `true` | Both: the illustrated header (`false`: the classic header) |
| `animations` | boolean | `true` | Both: the animations and the transitions: `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them |
| `illustration_theme` | string | `auto` | Both: `auto` (follows the Home Assistant theme: night with a dark theme, day with a light theme), `day` or `night` |
| `zoom` | boolean | `true` | Mini card: the zoom button |
| `language` | string | Home Assistant's | Advanced: one of the [languages](#translations) |

### Fields of a bottle

Whatever the case and the separators (`Drink_Until`, `drinkUntil`…), these names are recognised in an inventory and in `bottles`. For another name, `fields` says which field to read:

```yaml
type: custom:wine-cellar-card
entity: sensor.my_cellar
fields:
  name: libelle
  from: apogee_debut
  to: apogee_fin
```

| Field | Recognised names | Used for |
|---|---|---|
| `name` | `wine`, `wine_name`, `name`, `title`, `label` | The wine (a bottle without a name is left out) |
| `vintage` | `vintage`, `year` | The vintage |
| `quantity` | `quantity`, `qty`, `count`, `bottles`, `stock`, `amount` | How many, 1 when left out |
| `from` | `begin_consume`, `drink_from`, `drink_after`, `window_start`, `maturity_from`, `from`… | The first year to drink it |
| `to` | `end_consume`, `drink_until`, `drink_by`, `drink_before`, `window_end`, `maturity_to`, `until`, `to`… | The last year to drink it |
| `color` | `color`, `colour`, `type`, `category`, `wine_type` | The colour of the bottle |
| `region` | `appellation`, `region`, `subregion`, `country` | The line under the name |
| `rack` | `rack`, `rack_name`, `cabinet`, `location`, `storage`, `cellar`, `zone` | The rack |
| `place` | `bin`, `slot`, `position`, `place`, `spot` | The slot: `B3` (row B, column 3) or `2/3` |
| `id` | `id`, `bottle_id`, `barcode`, `iwine`, `uuid` | Which bottle *Opened* is about |

### Status

| Status | When |
|---|---|
| Too warm, too cold, too dry | A sensor of the cellar is past its limit: shown before the rest |
| To drink | Bottles are at their best, in their last year or past it |
| Nothing ready | Every bottle is to keep longer |
| All good | The inventory has no drinking dates |

## Screenshots

| Bottles to open first | Rack plan | A slot chosen |
|---|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/screenshots/wine-cellar-ready.png" alt="Bottles to open first" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/screenshots/wine-cellar-rack.png" alt="Rack plan" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/screenshots/wine-cellar-slot.png" alt="A slot chosen" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/screenshots/wine-cellar-ready-dark.png" alt="Bottles to open first, dark" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/screenshots/wine-cellar-rack-dark.png" alt="Rack plan, dark" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/screenshots/wine-cellar-slot-dark.png" alt="A slot chosen, dark" width="400"> |

| Too warm | Without drinking dates | Narrow |
|---|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/screenshots/wine-cellar-warm.png" alt="Too warm" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/screenshots/wine-cellar-plain.png" alt="Without drinking dates" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/screenshots/wine-cellar-narrow.png" alt="Narrow" width="300"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/screenshots/wine-cellar-warm-dark.png" alt="Too warm, dark" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/screenshots/wine-cellar-plain-dark.png" alt="Without drinking dates, dark" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/screenshots/wine-cellar-narrow-dark.png" alt="Narrow, dark" width="300"> |

### Wine cellar mini

| Ready | Too warm | Zoomed in |
|---|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/screenshots/wine-cellar-mini-ready.png" alt="Ready" width="320"> | <img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/screenshots/wine-cellar-mini-warm.png" alt="Too warm" width="320"> | <img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/screenshots/wine-cellar-mini-zoom.png" alt="Zoomed in" width="320"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/screenshots/wine-cellar-mini-ready-dark.png" alt="Ready, dark" width="320"> | <img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/screenshots/wine-cellar-mini-warm-dark.png" alt="Too warm, dark" width="320"> | <img src="https://raw.githubusercontent.com/juju35/ha-wine-cellar-card/main/screenshots/wine-cellar-mini-zoom-dark.png" alt="Zoomed in, dark" width="320"> |

## How it works

- **Inventory**: `bottles` of the config, else the answer of `action`, else the first list of objects in an attribute of `entity`. One row is a bottle, or several with a quantity
- **Fields**: found by name whatever the case and separators, for example `Wine`, `Vintage`, `Color`, `Appellation`, `BeginConsume`, `EndConsume`, `Location`, `Bin`; `fields` names the others
- **When to drink**: past its best once the last year is over, last year during it, at its best from the first year on, too young before
- **Racks**: a place like `B3` (row B, column 3) or `2/3` puts the bottle on the plan of its rack; the rack is as large as its furthest bottle, or as `racks` says. Other places are shown as text
- **Climate**: 8 to 16 °C and at least 50 % by default, to change with the limits of the card
- **Opened**: calls `open_action` with the fields of the bottle, then reads the inventory again. Without it, the card only reads

## Development

```bash
npm install
npm run build        # stamps the version of package.json into dist/ha-wine-cellar-card.js
npm run check        # builds and checks the bundle (run in CI)
npm test             # unit tests
npm run screenshots  # renders the cards with a mock home into screenshots/
```

The source is split into ES modules under `src/shared/` (entry `src/shared/index.js`) and the card in `src/wine-cellar-card.js`; `npm run build` assembles them (`scripts/bundle.mjs`) into the single file the Marketplace serves.

`dist/` is not committed: `npm run build` creates it locally, CI builds it on every push, and the release workflow attaches the built files to the release, which is where the Marketplace installs them from. The screenshots are rendered by the **Screenshots** workflow on each pull request and committed to its branch by the screenshots bot.

### Releasing

1. Bump `version` in `package.json` and run `npm install` so that `package-lock.json` follows
2. Add a `## <version> - <date>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-wine-cellar-card/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`): it builds the card, creates the tag and the GitHub release with the changelog sections as notes, and attaches `ha-wine-cellar-card.js` and its translation files

## Translations

The card's texts follow the language of Home Assistant. Currently supported:

| Language | Code |
|---|---|
| Français | `fr` |
| English | `en` |
| Deutsch | `de` |
| Español | `es` |
| Српски | `sr` |
| Srpski (latinica) | `sr-Latn` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (Portugal) | `pt` |
| Polski | `pl` |
| Română | `ro` |
| Dansk | `da` |
| Svenska | `sv` |
| Български | `bg` |
| Русский | `ru` |
| Українська | `uk` |
| Magyar | `hu` |
| Slovenčina | `sk` |
| Čeština | `cs` |
| Slovenščina | `sl` |
| Latviešu | `lv` |
| Ελληνικά | `el` |

Contributions for additional languages are welcome!

## License

[MIT](https://github.com/juju35/ha-wine-cellar-card/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
