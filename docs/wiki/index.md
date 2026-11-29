# Wiki

These pages describe the code as it is. Where it looks wrong, the page records a known quirk.

## Pages

- [App shell](app-shell.md): startup, script order, shared globals, core code, server and static folders.
- [Canvas and layers](canvas-and-layers.md): the Fabric.js canvas, canvas events, the layer panel and undo/redo.
- [Panels and templates](panels-and-templates.md): panel shapes, cutting, page templates and the SVG build.
- [Drawing tools](drawing-tools.md): text, speech bubbles, pens, tones, effects and rough.
- [AI generation](ai-generation.md): API mode, AI roles, task queues, WebUI, ComfyUI and auto prompt.
- [Projects and storage](projects-and-storage.md): project files, pages and what the browser keeps.
- [UI and translations](ui-and-translations.md): shared UI, translations and the prompt helper.

## Folder map

Each folder or file has one owning page. A more specific row overrides the row for its parent folder.

| Path | Owning page |
| --- | --- |
| `.sdlc/` | [App shell](app-shell.md) |
| `01_build/` | [Panels and templates](panels-and-templates.md) |
| `02_images_svg/` | [Panels and templates](panels-and-templates.md) |
| `03_images/` | [App shell](app-shell.md) |
| `comufyUI/` | [AI generation](ai-generation.md) |
| `css/` | [App shell](app-shell.md) |
| `docs/` | This index, for the wiki. `docs/adr/` has the [decision records](../adr/README.md) |
| `font/` | [App shell](app-shell.md) |
| `html/` | [App shell](app-shell.md) |
| `js/` | Split by the rows below |
| `js/ai/` | [AI generation](ai-generation.md) |
| `js/core/` | [App shell](app-shell.md) |
| `js/core/compression/` | [Projects and storage](projects-and-storage.md) |
| `js/db/` | [Projects and storage](projects-and-storage.md) |
| `js/fabric/` | [Canvas and layers](canvas-and-layers.md) |
| `js/layer/` | [Canvas and layers](canvas-and-layers.md) |
| `js/panel/` | [Panels and templates](panels-and-templates.md) |
| `js/sidebar/` | [Drawing tools](drawing-tools.md), including `js/sidebar/sidebar.js` and `js/sidebar/sidebar-ui.js` |
| `js/sidebar/panel/` | [Panels and templates](panels-and-templates.md) |
| `js/svg/` | [Panels and templates](panels-and-templates.md) |
| `js/ui/` | [UI and translations](ui-and-translations.md), including `js/ui/ai/` and `js/ui/font/` |
| `js/ui/bottom-bar.js` | [Projects and storage](projects-and-storage.md) |
| `js/canvas-manager.js` | [Canvas and layers](canvas-and-layers.md) |
| `js/project-management.js` | [Projects and storage](projects-and-storage.md) |
| `js/shortcut.js` | [App shell](app-shell.md) |
| `json_js/` | [UI and translations](ui-and-translations.md) |
| `scripts/` | [App shell](app-shell.md) |
| `third/` | [App shell](app-shell.md) |

`test/` (experiments) and `99_doc/` (notes) have no page of their own.
