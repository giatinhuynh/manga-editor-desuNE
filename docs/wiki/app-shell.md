# App shell

[Wiki index](index.md)

## What it does

`index.html` holds the page markup, some inline scripts, and the tags that load every stylesheet and script. The app's scripts are classic scripts that share globals ([ADR 0001](../adr/0001-classic-scripts-no-bundler.md)).

## Main files

- `index.html`: markup and load order. Its first inline script defines the helpers `$` (get element by id) and `$on`, and shows a startup screen.
- `js/core/settings.js`: creates the global `canvas`, and defines defaults such as `basePrompt` and `commonProperties`.
- `js/core/logger.js`: `SimpleLogger` and the loggers made with it.
- `js/core/util/`: shared helpers. `js/core/util/fabric-util.js` has object type checks, object GUIDs and the canvas GUID.
- `js/core/font/`: the font list and `fontManager` (`js/core/font/font-manager-core.js`), and the `FontSelector` dropdown (`js/core/font/font-dropdown.js`). `FontDetector` filters out listed fonts the browser cannot render. Saved user fonts are covered in [projects and storage](projects-and-storage.md).
- `js/core/svg/`: Google icon search; `addToCanvas` places an icon.
- `js/core/service/worker-register.js` and `service-worker.js`: PWA registration and install button. The `fetch` listener in `service-worker.js` never calls `respondWith`; that code is commented out.
- `js/shortcut.js`: keyboard shortcuts (`hotkeysMap`), arrow-key movement and image paste.
- `manifest.json`: web app manifest, with icons from `03_images/icon/`.
- `99_server.py`: a Python static file server on port 8000. It serves the current working folder, so run it from the repo root. It listens on all network interfaces and sends `Access-Control-Allow-Origin: *`, which allows any origin. It also disables caching.
- `99_server.bat`: see Known quirks.
- `.sdlc/config.yaml`: the board's verify settings. Its one step, `syntax`, runs `node --check` on `service-worker.js` and each JavaScript file under `js/`. It checks syntax only and is not part of the app.
- `scripts/MangaMakerUI.py`: adds the "SP-MangaEditer" tab to a WebUI. The tab shows a notice that extension support has ended and gives the path to `index.html`.
- `third/`: library copies kept in the repo, such as Fabric.js, i18next, localforage and LZ4. `third/GoogleAnalytics/googleAnalytics.js` is the Google Analytics script.
- `css/`: stylesheets, with component styles in `css/core/` and `css/ui/`.
- `html/`: standalone help, manual, shortcut, privacy and terms pages that the app links to.
- `03_images/`: icons, preview images, preset images and prompt helper images.
- `font/`: bundled font files; `css/common.css` declares fonts from it with `@font-face`.

## How it connects

### Load order

Execution order is not simply tag order. A classic script without `defer` runs when the parser reaches it. A script with `defer` runs after parsing, in tag order, before `DOMContentLoaded`. So an undeferred tag near the bottom of `index.html` (for example `js/sidebar/rough/rough_manager.js` or the ComfyUI v2 scripts) runs before the deferred `js/core/settings.js`. Its top-level code cannot use `canvas`.

Among the deferred scripts, `js/core/settings.js` comes early because later scripts attach to `canvas` as they load. In broad tag order the deferred app scripts are: core and UI, panels, AI, layers, sidebar tools, UI controls, `js/fabric/fabric-management.js`, SVG arrays, the bottom bar, auto prompt, then fonts and the service worker scripts.

Globals link the parts. Examples are `canvas`, `basePrompt`, `stateStack` ([canvas and layers](canvas-and-layers.md)), `API_mode` (declared in a [projects and storage](projects-and-storage.md) file) and the functions that `onclick` attributes in `index.html` call by name.

### Service worker

`js/core/service/worker-register.js` registers on window `load` only if `isPWAEligible` passes: `window` exists, the browser supports service workers, the page is a secure context or its host is `localhost` or `127.0.0.1`, the protocol is `https:` (or `http:` on one of those two hosts), and the path starts with `/`. A `file:` URL fails the protocol check.

### Outside requests

- Google Analytics: `index.html` loads `third/GoogleAnalytics/googleAnalytics.js` and configures `gtag`. An inline script sends events for clicks (element id, classes, tag and parent tag, the first 10 characters of text, position and page URL), scrolling, page load and page unload.
- Google Fonts: stylesheet links in `index.html`, an `@import` in `css/ui/share.css`, font URLs in `css/icon.css` and `css/css2.css`, and icon downloads in `js/core/svg/google-icon-helper.js`.
- CDN libraries, from `index.html`: stacktrace-js, Tagify, Masonry, flag-icon-css and jscolor. `js/ui/imagePromptHelper/prompt-helper.js` also loads flag images from a CDN.

AI server requests are covered in [AI generation](ai-generation.md).

## Known quirks

- `js/core/service/worker-register.js` registers `/SP-MangaEditer/service-worker.js`. This is a wrong path for this repo: it has no `SP-MangaEditer` folder, and `service-worker.js` is at the root.
- `index.html` also loads `service-worker.js` as an ordinary page script.
- `99_server.bat` runs `python 01_server.py`. `01_server.py` is a missing file; the server in the repo is `99_server.py`.
- In `js/shortcut.js`, the `hotkeysMap.zoomOut` binding calls `zoomIn`, not `zoomOut`.
- `index.html` links to `html/Minual/custom-text.html`, a missing file.
