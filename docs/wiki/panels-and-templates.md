# Panels and templates

[Wiki index](index.md)

## What it does

A panel is a frame on the page. This part creates panels from page sizes, shapes and SVG templates, cuts them by hand or at random, places images in them, and draws the snap grid.

## Main files

- `js/sidebar/panel/panel-template.js`: page size buttons, `loadBookSize`, `addSquareBySize`, `addShape` and the shape buttons.
- `js/sidebar/panel/panel-manager.js`: image placement (`putImageInFrame`, `findTargetFrame`), template loading (`loadSVGPlusReset`), panel style changes and point editing (`Edit`).
- `js/sidebar/panel/knife.js`: knife mode (`changeKnifeMode`), `splitPolygon` and `blindSplitPanel`. The mouse handlers are in `js/fabric/fabric-management.js`.
- `js/panel/randam-cut.js`: random cut (`rundomPanelCut`) and multi-page creation (`generateMultipage`). The spellings are the code's own.
- `js/panel/grid.js`: `drawGrid`, `removeGrid`, `toggleGrid` and snapping.
- `js/svg/manga-panels-image-landscape.js`, `js/svg/manga-panels-image-vertical.js`, `js/svg/speechbubble.js`: generated arrays `MangaPanelsImage_Landscape`, `MangaPanelsImage_Vertical` and `SpeechBubble`.
- `02_images_svg/`: source SVGs in `02_images_svg/MangaPanelsImage/` and `02_images_svg/SpeechBubble/`, plus cursor and logo images in `02_images_svg/Cursor/` and `02_images_svg/Logo/`.
- `01_build/SvgBuilder.py` and `01_build/01.svg_build.bat`: the SVG build.
- `TEMPLATE_SYSTEM_STANDALONE.js` and `template-system-example.html`: a standalone `TemplateSystem` class and an example page that loads it. `index.html` does not load either one.

[The template system guide](../../TEMPLATE_SYSTEM_GUIDE.md) is about extracting the template system for use in another project. Its paths and commands under "Step-by-Step Integration" describe that other project.

## Regenerate the SVG arrays

The three `js/svg/*.js` files are generated. Do not edit them by hand. Run these from `01_build/`, as listed in `01_build/01.svg_build.bat`:

```
python SvgBuilder.py ../02_images_svg/MangaPanelsImage/Landscape ../js/svg/manga-panels-image-landscape.js MangaPanelsImage_Landscape
python SvgBuilder.py ../02_images_svg/MangaPanelsImage/Vertical ../js/svg/manga-panels-image-vertical.js MangaPanelsImage_Vertical
python SvgBuilder.py ../02_images_svg/SpeechBubble ../js/svg/speechbubble.js SpeechBubble
```

Each command overwrites its output file. It reads the `.svg` files directly in the source folder and uses each file name as the entry name.

## How it connects

- The `window.onload` handler in `js/sidebar/speechBubble/speech-bubble-effect.js` ([drawing tools](drawing-tools.md)) builds the thumbnails for all three arrays. Clicking a panel template calls `loadSVGPlusReset`.
- Before a template or new page size replaces a page, the code saves it to the [bottom bar](projects-and-storage.md) if `stateStack` has more than two entries. `loadBookSize` also does so when `newPage` is true.
- Panels are [canvas](canvas-and-layers.md) objects marked `isPanel`. Template loading and `loadBookSize` reset undo history through `initImageHistory`.
- Random cut picks panels with `getRandomPanel` and splits them with `blindSplitPanel`.
- [AI generation](ai-generation.md) uses panels as targets for generated images.

## Known quirks

- `01_build/SvgBuilder.py` writes entries in unsorted `os.listdir` order, so regenerating on another machine can reorder the array.
- `generateMultipage` in `js/panel/randam-cut.js` tests for `mB4H` twice and never for `mB4V`, although `index.html` offers `mB4V`. Choosing `mB4H` runs both B4 size branches for each requested page; choosing `mB4V` runs no branch, and the function goes straight to saving the current page to the bottom bar.
- `js/sidebar/panel/panel-template.js` declares `addPentagon` twice; the later declaration replaces the earlier one.
