# Changelog

## 1.1.0 - 2027-01-01

### Features
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.

## 1.0.3 - 2026-12-27

### Fixes
- With the classic header (`illustration: false`), a page scrolled to its end no longer moves up when the card is drawn again.
- On the mini card, the status pill is placed with the zoom button counted in: it no longer changes place after a drawing.
- When a value changes, the card is updated in place instead of being written again: hover, focus, scroll and animations are kept.

## 1.0.2 - 2026-12-27

### Performance
- The card is no longer written again when an update changes nothing it shows, such as a sensor's last decimals.

## 1.0.1 - 2026-12-26

### Fixes
- The dashboard no longer jumps back up when the card is drawn again.

## 1.0.0 - 2026-12-22

### Features
- **Wine Cellar Card** (`custom:wine-cellar-card`): a wine cellar, illustrated. The bottles to **open first**, the ones ready now, the ones to keep longer, by their drinking dates.
- **The plan of each rack**, opened from the place of a bottle: a circle a slot, ringed by when to drink it.
- **Any inventory**: an entity's attribute, an action that answers with the bottles, or a list in YAML; the usual field names are recognised.
- **Opened**: a confirmed button calling an action of yours (`open_action`).
- **The climate**: temperature, humidity and door, with limits to set.
- **Illustrated header**: a vaulted cellar with its rack and barrels, reddening when it is too warm; night with a dark theme.
- **Wine Cellar Mini Card** (`custom:wine-cellar-mini-card`): the header and three figures, with a zoom to the full card.
- Visual editor for both cards, light and dark themes, 22 languages.
