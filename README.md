# @googlemaps/a2ui: GoogleMap pins don't render in 0.1.12

`GoogleMap` draws the map but none of its place pins on `@googlemaps/a2ui` 0.1.12. They render on 0.1.11.

Live: https://nilsingwersen.github.io/a2ui-googlemap-pins-repro/ (no pins) and https://nilsingwersen.github.io/a2ui-googlemap-pins-repro/?fix (pins).

## Run

```sh
npm install
cp .env.example .env   # add a Maps JavaScript API key
npm run dev
```

- `/`: map, no pins.
- `/?fix` (or tick the checkbox on the page): pins A, B and C render. This gives `<a2ui-googlemap>` Lit's default shadow-DOM render root back (see `src/main.js`).
- `npm install @googlemaps/a2ui@0.1.11`, then `/`: pins render.

## Cause

0.1.12 bumps `@a2ui/lit` and `@a2ui/web_core` from 0.9 to 0.17. Since 0.11, `A2uiLitElement` renders into light DOM (`createRenderRoot()` returns `this`), so `GoogleMap`'s `shadowRootOptions` are ignored and its `PLACE_PIN_MARKER_STYLES` get scoped to `a2ui-googlemap .custom-marker-…`. The marker templates aren't drawn under `a2ui-googlemap`, so the pins get no styles.
