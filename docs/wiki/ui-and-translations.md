# UI and translations

[Wiki index](index.md)

## What it does

Shared interface pieces (menus, toasts, loading overlay, image controls, tooltips and intro), UI translation with i18next, and the image prompt helper.

## Main files

- `js/ui/canvas-object-menu.js`: the menu for the selected canvas object.
- `js/ui/toast.js` and `js/ui/overlay-progress.js`: `createToast`, `createToastError` and `OP_showLoading`.
- `js/ui/controle/`: object controls (`updateControls`), GLFX filter controls, FPS and coordinate display. `js/ui/glfx-ui.js` builds the GLFX interface.
- `js/ui/util/`: show, hide and selection helpers, Tagify helpers, and `js/ui/util/mode-change.js` (tool mode globals, cursors and theme). `initializeMode` applies dark mode. The toggle's list item in `index.html` is hidden, and the light mode branch of `toggleMode` is commented out; the reason is not recorded.
- `js/ui/prompt-manager.js`: the window for editing prompts.
- `js/ui/custom-html-component.js`: custom slider behavior.
- `js/ui/ai/auto-prompt-ui.js`: prompt panels such as `showT2IPrompts` ([AI generation](ai-generation.md)).
- `js/ui/font/user-font-manager.js`: the user font window, `fmUserFontManager` ([fonts](app-shell.md)).
- `js/ui/third/`: despite the folder name, `js/ui/third/i18next.js` holds the app's translation strings and setup. `js/ui/third/intro.js` and `js/ui/third/tippy.js` set up the tour and tooltips. `js/ui/third/base-translation/` has one base string file per language.
- `js/ui/imagePromptHelper/`: the prompt helper. `js/ui/imagePromptHelper/hc-image-prompt-helper.js` is its HTML, `js/ui/imagePromptHelper/prompt-helper.js` its floating window, and `js/ui/imagePromptHelper/image-prompt-helper.js` its data and tag logic.
- `json_js/`: scripts loaded on demand by the prompt helper. `json_js/00_base.js` and `json_js/00_prompt_*_base.js` hold tag data for SDXL and Pony; `json_js/01_trans_*.js` hold the helper's UI strings.

`js/ui/bottom-bar.js` belongs to [projects and storage](projects-and-storage.md).

## How it connects

- `js/ui/third/i18next.js` merges the `base_*` objects with the date-keyed blocks in `resources` (`mergeResources`); later dates override. It starts with the saved `language`, or `en`.
- `updateContent` fills elements that have `data-i18n` or `data-i18n-label`. Code calls `getText(key)`, which returns the key when there is no translation.
- `changeLanguage` is called from the language menu in `index.html`. The menu offers `en`, `ja`, `ko`, `zh`, `fr`, `ru`, `es`, `pt`, `th` and `de`.
- `createImagePromptHelperFlotingWindow` (the code's spelling) calls `initI18next(savedLanguage)`, which initializes the same global `i18next` object with a loader for `json_js/01_trans_*.js` and `en` as fallback. The helper's own language dropdown has English and Japanese options and is hidden.
- The helper's [stored settings and custom sets](projects-and-storage.md) are in localStorage. Its images are in `03_images/imgPromptHelper/`.

## Known quirks

- German is offered in `index.html`, but `json_js/01_trans_de.js` is a missing file. `loadJsResource` in `js/ui/imagePromptHelper/image-prompt-helper.js` builds that name from the language it is asked to load.
- The **Multilingual Support** item under "Features" in `README.md` omits Thai and German, but the language menu in `index.html` offers both.
