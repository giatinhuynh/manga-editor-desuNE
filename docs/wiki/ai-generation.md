# AI generation

[Wiki index](index.md)

## What it does

Sends prompts and images to a WebUI (A1111 or Forge) or ComfyUI server that the user points the app at, and puts results on the canvas.

## Main files

- API mode: `apis` and `API_mode` are declared in `js/project-management.js` ([storage](projects-and-storage.md)); the default is `apis.A1111`. `changeExternalAPI` in `js/ai/ai-settings.js` switches it.
- `js/ai/ai-management.js`: dispatches by API mode (`T2I`, `I2I`, `ai_rembg`, `ai_upscale`), runs `apiHeartbeat` and fills model lists. It creates `sdQueue` and `comfyuiQueue`, and has `existsWaitQueue`.
- `js/ai/role/ai-roles.js`: `AI_ROLES`, the per-mode lists in `roles`, and `hasRole`. WebUI mode has Image2Prompt, ADetailer, prompt and seed roles that the ComfyUI list lacks. Only the ComfyUI list has Upscaler. Both have Text2Image, Image2Image and RemoveBG.
- `js/ai/queue/task-queue.js`: `TaskQueue`; both queues run one task at a time. `js/ai/queue/spinner.js` shows progress.
- `js/ai/sdwebui/`: endpoints and request data (`SDWebUIEndpoints`, `baseRequestData`), generation and background removal (`js/ai/sdwebui/sdwebui-single-call-api.js`), and options, model lists, heartbeat and interrogate (`js/ai/sdwebui/sdwebui-multi-call-api.js`).
- `js/ai/ComfyUI/comfyui-management.js`: `ComfyUIEndpoints` and generation. `Comfyui_handle_process_queue` takes the enabled workflow for T2I, I2I, REMBG or Upscaler, checks its node types, fills in values and queues it.
- `js/ai/ComfyUI/util/`: error and node helpers, and `ComfyUIWorkflowBuilder`.
- `js/ai/ComfyUI/v2/`: the v2 workflow editor (`ComfyUIWorkflowEditor`, its tabs and window), its API helpers, and the workflow and object info repositories. Default workflows are in `js/ai/ComfyUI/v2/comfyui_workflow/`.
- `js/ai/prompt/base-event-listener.js`: copies base prompt inputs into `basePrompt`.
- `js/ai/prompt/auto/`: scenario prompt maps; `autoMultiPromptSet` adds prompts to the panels of the bottom bar pages, and `autoMultiGenerate` generates images for them.
- `js/ai/ui/ai-ui-util.js`: shows and hides controls by API mode and model type.
- `comufyUI/`: JSON files and an image (the folder name is spelled this way). A search of `index.html` and `js/` found no reference to the folder; its purpose is not recorded.

## How it connects

- Server addresses are user-set in the `sdWebUIPageUrl` and `comfyUIPageUrl` inputs. `index.html` defaults them to `http://127.0.0.1:7860` and `http://127.0.0.1:8188`. `js/ai/sdwebui/sdwebui-settings.js` and `js/ai/ComfyUI/comfyui-management.js` build request URLs from them. `js/project-management.js` saves and loads them.
- [Layer buttons](canvas-and-layers.md) and the object menu ([UI](ui-and-translations.md)) start actions. Results often go through `putImageInFrame` ([panels](panels-and-templates.md)).
- Workflows, their first-run flags and object info are [kept in the browser](projects-and-storage.md). The editor opens from the `openWorkflowButton` handler in `js/ai/ComfyUI/v2/comfyui-workflow-interact.js`. Default workflows are added once per name.
- Prompt panels are drawn by `js/ui/ai/auto-prompt-ui.js` ([UI](ui-and-translations.md)).
- `js/ai/ComfyUI/v2/comfyui-default-object-info.js` is loaded and defines `defaultObjectInfo`. The only use found is commented out; the reason is not recorded.
- `index.html` links `css/comfyui-workflow-editor.css`. The standalone `js/ai/ComfyUI/v2/comfyui-workflow-editor.html` links the stylesheet beside it.

## Known quirks

- Path casing: `index.html` loads `js/ai/comfyui/...` (wrong casing), while the folder is `js/ai/ComfyUI`. This was checked against the folder names in a checked-out working tree, not with `git ls-files js/ai`. If the tracked casing is `ComfyUI` too, these scripts can fail to load on case-sensitive hosts.
- `existsWaitQueue` in `js/ai/ai-management.js` reads `sdQueue` twice and never reads `comfyuiQueue`. It also returns `undefined`, not `false`, when nothing is waiting.
- `README.md` lists Image2Image for WebUI only, but `js/ai/role/ai-roles.js` also gives the Image2Image role to ComfyUI.
- `baseRequestData` in `js/ai/sdwebui/sdwebui-settings.js` sets `scheduler` twice; the later `"simple"` replaces `basePrompt.text2img_scheduler`.
- `ai_upscale` in `js/ai/ai-management.js` does nothing in WebUI mode (marked TODO).
