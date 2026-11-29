# Drawing tools

[Wiki index](index.md)

## What it does

The sidebar tools add text, speech bubbles, pen strokes, tones, image effects and hand-drawn-looking shapes. Panel tools have [their own page](panels-and-templates.md).

## Main files

### Sidebar

- `js/sidebar/sidebar.js`: `toggleVisibility` shows one tool area at a time.
- `js/sidebar/sidebar-ui.js`: builds settings controls (`addSlider`, `addColor` and others) and keeps their values in maps.

### Text (`js/sidebar/text/`)

- `js/sidebar/text/text-effect.js`: horizontal text (`createTextbox`), shadow, bold, neon and alignment.
- `js/sidebar/text/vertical-textbox.js` and `js/sidebar/text/vertical-text.js`: the `VerticalTextbox` class and its button.
- `js/sidebar/text/text-2-manager.js` and `js/sidebar/text/custom/`: SVG styled text, dispatched by `switchText2`.
- Fonts come from `js/core/font/` and the bundled `font/` folder; see [app shell](app-shell.md).

### Speech bubbles (`js/sidebar/speechBubble/`)

- `js/sidebar/speechBubble/speech-bubble-effect.js`: places template bubbles (`loadSpeechBubbleSVGReadOnly`) and styles them. It also builds the panel template thumbnails.
- `js/sidebar/speechBubble/speech-bubble-freehand.js`: custom bubbles by points or freehand (`createSpeechBubble`), using JSTS geometry.
- `js/sidebar/speechBubble/speech-bubble-text.js`: text inside a bubble and its repositioning.

### Pen (`js/sidebar/pen/`)

- `js/sidebar/pen/pen-tools.js`: `switchPencilType` picks the brush.
- `js/sidebar/pen/original-brush.js`: `enhanceBrush`.
- `js/sidebar/pen/fabric/`: brush classes. `index.html` does not load `js/sidebar/pen/fabric/brushes/sample_brash.js` or the files in `js/sidebar/pen/fabric/util/`; the reason is not recorded.

### Tone, effect and rough

- `js/sidebar/tone/tone-manager.js`: `switchMangaTone` selects dot tone (`js/sidebar/tone/tone.js`), noise (`js/sidebar/tone/tone-noise.js`), snow (`js/sidebar/tone/snow-tone.js`), focus lines (`js/sidebar/tone/focusline.js`) or speed lines (`js/sidebar/tone/speedline.js`).
- `js/sidebar/effect/effect-manager.js`: `switchMangaEffect`. Color to black and white is in `js/sidebar/effect/c2bw_tone.js`, and `C2CStart` is in `js/sidebar/effect/c2c.js`. Blend opens the [blend window](canvas-and-layers.md). GLFX filters are in [UI](ui-and-translations.md) files.
- `js/sidebar/rough/rough_manager.js`: `RoughManager` makes a rough version of a supported shape.
- `js/sidebar/rough/rough.js`: the minified library that defines `rough`. `index.html` loads it from here; a CDN tag for it is commented out.

## How it connects

- Tools add or change objects on the global [canvas](canvas-and-layers.md) and use its history controls.
- Pen and knife mode constants and flags are in `js/ui/util/mode-change.js` ([UI](ui-and-translations.md)).
- Template bubbles come from the generated `SpeechBubble` array ([panels](panels-and-templates.md)).
- Labels use `getText` ([translations](ui-and-translations.md)).
- `js/sidebar/rough/rough_manager.js` has no `defer`; see [load order](app-shell.md).

## Known quirks

- `js/sidebar/text/text-2-manager.js` has `water` cases that call functions such as `t2_water_createSvg`. They are defined only in `js/sidebar/text/custom/optimized-water-text.js`, which `index.html` does not load. `index.html` has no `switchText2` button for `water`.
