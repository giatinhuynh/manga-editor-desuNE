# Projects and storage

[Wiki index](index.md)

## What it does

Saves and loads project files, holds the pages of a multi-page project, and keeps settings and other data in the browser.

## Main files

- `js/project-management.js`: project save and load buttons, settings save and load (`saveSettingsLocalStrage`, `loadSettingsLocalStrage`; the spelling is the code's), SVG download, and the `apis` and `API_mode` globals.
- `js/core/compression/lz4.js`: `FileCompressor` and `lz4Compressor`. An LZ4 blob is a header length, a JSON list of file names and sizes, then the LZ4-compressed file data.
- `js/core/compression/project-compression.js`: builds and reads one page (`generateProjectFileBufferList`, `loadLz4BlobProjectFile`) and handles loading (`multiLoadLz4`, and for older ZIP files `multiLoadZip` and `processZip`).
- `js/ui/bottom-bar.js`: `btmProjectsMap` maps each canvas GUID to a preview image and an LZ4 blob. It adds, reorders, deletes and opens pages (`btmSaveProjectFile`, `chengeCanvasByGuid`).
- `js/db/user-font-repository.js`: `fmFontRepository`, the store for user fonts.
- `js/db/settings-repository.js`: a `SettingsRepository` class. It is never loaded.

## How it connects

### Project files

A page blob holds `text2img_basePrompt.json`, one `state_NNNNNN.json` per undo state, one `.img` file per `imageMap` entry, `canvas_info.json` and `preview-image.jpeg`. `generateProjectFileBufferList` calls `saveState` first. The project save button saves the current page, merges the blobs in `btmProjectsMap` order with `mergeLz4Blobs`, and downloads `DESU-Project.lz4`.

Loading a `.lz4` file adds its pages to the bottom bar. Opening a page replaces [`stateStack` and `imageMap`](canvas-and-layers.md), then calls `lastRedo`.

`btmProjectsMap` is a variable in memory. The code does not write it to browser storage.

### Kept in the browser

| Store | Key or database / store name | Content | Source |
| --- | --- | --- | --- |
| localStorage | `localSettingsData` | Settings, including API mode, server addresses and base prompts; written by the settings save button | `js/project-management.js` |
| localStorage | `language` | UI language | `js/ui/third/i18next.js` |
| localStorage | `uiSettings` | Prompt helper language and model | `js/ui/imagePromptHelper/prompt-helper.js` |
| localStorage | `CustomSet` | Custom prompt sets | `js/ui/imagePromptHelper/prompt-helper.js`, `js/ui/imagePromptHelper/image-prompt-helper.js` |
| localStorage | `startupIntroShown` | Whether the startup intro was shown | `js/ui/third/intro.js` |
| localStorage | `mode` | Written as `dark-mode`; the reads are commented out | `js/ui/util/mode-change.js` |
| localforage | `fm-fontStorage` / `fm-userFonts` | Local font names, web font URLs and uploaded font data | `js/db/user-font-repository.js` |
| localforage | `workflowStorage` / `userWorkflows` | ComfyUI workflows | `js/ai/ComfyUI/v2/comfyui-workflow-repository.js` |
| localforage | `workflowInitStorage` / `initStatus` | Which default workflows were added | `js/ai/ComfyUI/v2/comfyui-workflow-editor.js` |
| localforage | `objectInfoStorage` / `comfyObjectInfo` | Latest ComfyUI object info | `js/ai/ComfyUI/v2/comfyui-object-info-repository.js` |

[App shell](app-shell.md) covers fonts, [AI generation](ai-generation.md) the ComfyUI data, and [UI](ui-and-translations.md) the prompt helper.

## Known quirks

- `js/db/settings-repository.js` is never loaded: `index.html` has no tag for it, and a search found no other reference.
- In `js/project-management.js`, a ZIP with no nested ZIP goes to `multiLoadZip`. In `js/core/compression/project-compression.js`, that function reads only nested `.zip` entries, so no page is loaded.
- Settings save writes `basePrompt_text2img_scheduler`, but settings load never reads it (`js/project-management.js`).
- In `loadLz4BlobProjectFile` (`js/core/compression/project-compression.js`), both `catch` blocks log `fileName`, which is not defined in that function.
- `btmShowAddPageDialog` in `js/ui/bottom-bar.js` has no caller found in `index.html` or `js/`. Its B5 choices pass the same sizes as the B4 buttons in `js/sidebar/panel/panel-template.js`.
- `loadZip` in `js/core/compression/project-compression.js` has no caller found in `index.html` or `js/`.
