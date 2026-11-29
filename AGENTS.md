# AGENTS.md

Manga Editor Desu! Pro Edition is a browser app for making manga pages. It draws on a Fabric.js canvas and can generate images through ComfyUI, A1111 WebUI or Forge.

There is no `package.json` and no app bundling step. `index.html` loads classic scripts that share globals.

## Run it

- Open `index.html` in a browser. `README.md` gives the Windows form: `start index.html`.
- Or run `python 99_server.py` from the repo root and open http://localhost:8000.

Libraries and fonts loaded from CDNs need internet access, and the service worker is not registered from a `file:` URL (see [app shell](docs/wiki/app-shell.md)). The AI script paths in `index.html` use `comfyui` while the folder on disk is `ComfyUI`, which can fail on case-sensitive hosts (see [AI generation](docs/wiki/ai-generation.md)).

## Regenerate the SVG arrays

Run the three `01_build/SvgBuilder.py` commands from `01_build/`. The commands are on [panels and templates](docs/wiki/panels-and-templates.md).

## Working rules

- Add a new script to `index.html` in the right load order.
- Regenerate the three `js/svg/*.js` files. Do not edit them by hand.
- When a change makes a wiki page or glossary term wrong, update it.

## Where to read next

- [Wiki index](docs/wiki/index.md): which page covers which folder.
- [Decision records](docs/adr/README.md), starting with [ADR 0001: classic scripts, no bundler](docs/adr/0001-classic-scripts-no-bundler.md).
- [Glossary](GLOSSARY.md): the repo's own words.
