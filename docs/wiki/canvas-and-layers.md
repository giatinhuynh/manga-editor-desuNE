# Canvas and layers

[Wiki index](index.md)

## What it does

One Fabric.js canvas holds the page being edited. This part sizes and zooms it, reacts to its events, lists its objects in the layer panel, blends layers, and records undo/redo history.

## Main files

- `js/core/settings.js` ([app shell](app-shell.md)): creates `canvas` on the `mangaImageCanvas` element with `renderOnAddRemove` off, so code calls a render method after changes.
- `js/canvas-manager.js`: sizing (`initResizeCanvas`, `resizeCanvas`, `adjustCanvasSize`, `resizeCanvasToObject`), zoom (`zoomIn`, `zoomOut`, `zoomFit`), background color, image file input and `changeView`.
- `js/fabric/fabric-management.js`: most `canvas.on` handlers (selection, history, cropping, grid snap, knife drawing and more). `moveSettings` ties an image's clip path to its panel.
- `js/layer/layer-management.js`: `updateLayerPanel` rebuilds the layer list, nesting objects under the object whose `guids` lists them. Also `removeLayer`.
- `js/layer/layer-button.js`: per-layer buttons, including AI actions, and `AllRun`.
- `js/layer/blend/blend.js`: the blend window; `blendCanvasesWithPixi` uses PixiJS.
- `js/layer/floating-window-management.js`: `makeDraggable` and `isVisibleFloatingWindow`.
- `js/layer/image-history-management.js`: undo/redo.

## How it connects

### Undo/redo

- `stateStack` is an array of JSON strings, one full canvas snapshot each. `currentStateIndex` points at the current one. The code sets no size limit.
- `saveState` drops any redo entries, serializes through `customToJSON`, appends the result and refreshes the layer panel.
- `customToJSON` keeps the `commonProperties` fields. It replaces `data:` and `blob:` image sources, and object-valued `speechBubbleGrid` fields, with SHA-256 keys into `imageMap`. `restoreImage` puts them back.
- `undo` and `redo` reload a snapshot, restore the canvas GUID, and rebuild links with `reSetSpeechBubbleText` and `resetEventHandlers`. `lastRedo` loads the newest snapshot, which project loading uses.
- Canvas events save automatically through `saveStateByListener`. Code that makes several changes calls `changeDoNotSaveHistory`, then `changeDoSaveHistory`, and `saveStateByManual` when it wants one entry. An object's `saveHistory` flag also controls this (`isSaveObject`).
- `allRemove` clears the canvas, then empties `stateStack` and `imageMap`. `initImageHistory` calls it.

### Other parts

[Panels](panels-and-templates.md) and [drawing tools](drawing-tools.md) add objects to `canvas`. [Projects and storage](projects-and-storage.md) writes `stateStack` and `imageMap` into project files. Layer buttons call [AI generation](ai-generation.md). A new custom object property that must survive undo and project loading has to be listed in `commonProperties`, unless Fabric.js already serializes it.

## Known quirks

- `resizableContainer` in `js/canvas-manager.js` starts as `0` and is only set to the container element by an `input` event on `bg-color`. `zoomIn` and `zoomFit` call `getBoundingClientRect` on it, as does `zoomOut` when the scale is above 0.1, so they fail until that event has fired. `loadSettingsLocalStrage` in `js/project-management.js` fires it when saved settings exist.
- In `js/layer/image-history-management.js`, `undo` restores each object's `selectable` value after loading; `redo` and `lastRedo` do not.
- Also there, `allRemove` calls `saveStateByManual` and then empties `stateStack`, so the entry it just saved is discarded and "All Remove" cannot be undone.

The zoom-out shortcut quirk is on the [app shell](app-shell.md) page.
