# 0001: Classic scripts, no bundler

## Status

Accepted (records existing practice).

Recorded on 2026-11-29. This is the date the record was written, not the date of the decision.

## Context

This ADR records what the code already does. It was written from the code; the original reasons and any alternatives are not recorded.

Evidence:

- `index.html` loads libraries and app code with `<script src>` tags, in a fixed order, some with `defer`. It does not load the app's code as ES modules.
- The run steps in [the README](../../README.md) are to clone the repo and run `start index.html`.
- There is no `package.json` and no app bundling step.

## Decision

Load the app as ordered classic scripts that share globals, with no bundler, so it runs by opening `index.html`.

## Consequences

- Load order matters. A script that uses a global while it loads must run after the script that defines it. Undeferred scripts run during parsing; deferred scripts run afterwards in tag order. See [load order](../wiki/app-shell.md).
- Files share globals, such as `canvas` from `js/core/settings.js` and `stateStack` from `js/layer/image-history-management.js`. There are no imports to show these dependencies, and a later top-level function with the same name replaces an earlier one.
- A new script needs its own tag in `index.html`, in the right place.
- Not everything is bundled locally. Many libraries are kept in `third/`, but some libraries and fonts still come from CDNs, so those need internet access.
- Opening `index.html` uses a `file:` URL, where the service worker is not registered.
- The SVG build (`01_build/SvgBuilder.py`) is a separate step that regenerates data files. It does not bundle the app.
