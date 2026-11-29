# Glossary

**AI role**
An AI action, such as making an image from text or removing a background, that an API mode may or may not offer.
Source: `js/ai/role/ai-roles.js`
In the code: `AI_ROLES`, `roles`

**API mode**
The kind of image generation server the app is set to talk to: WebUI (A1111 or Forge) or ComfyUI.
Source: `js/project-management.js`, `js/ai/ai-settings.js`
In the code: `API_mode`, `apis`

**bottom bar**
The drawer at the bottom of the screen that holds the pages of a multi-page project.
Source: `js/ui/bottom-bar.js`
In the code: the `btm` prefix, as in `btmProjectsMap`

**canvas GUID**
The identifier of the page on the canvas, which tells it apart from other pages in the bottom bar.
Source: `js/core/util/fabric-util.js`
In the code: `canvasGuid`, `getCanvasGUID`, `setCanvasGUID`

**knife mode**
A mode in which the user draws a line across a panel to split it.
Source: `js/sidebar/panel/knife.js`
In the code: `isKnifeMode`, `changeKnifeMode`

**LZ4 project file**
The downloadable compressed file that saves a project's pages so they can be loaded later.
Source: `js/core/compression/lz4.js`, `js/core/compression/project-compression.js`
In the code: `DESU-Project.lz4`

**object info**
ComfyUI's description of the nodes it has available and the inputs they take.
Source: `js/ai/ComfyUI/v2/comfyui-object-info-repository.js`
In the code: `objectInfo`, `objectInfoRepository`

**panel**
A frame on a manga page that can hold an image.
Source: `js/sidebar/panel/panel-manager.js`
In the code: `isPanel`

**panel template**
A ready-made page layout of panels that the user can pick.
Source: `js/svg/manga-panels-image-landscape.js`, `js/svg/manga-panels-image-vertical.js`
In the code: `MangaPanelsImage_Landscape`, `MangaPanelsImage_Vertical`

**prompt helper**
A window for building an image prompt by picking tags, which can also save custom sets.
Source: `js/ui/imagePromptHelper/image-prompt-helper.js`
In the code: Image Prompt Helper, `imagePromptHelper`, the `iph` prefix

**random cut**
A tool that splits panels at random using chosen cut counts and tilt.
Source: `js/panel/randam-cut.js`
In the code: `randam-cut`, `rundomPanelCut`, `panelRandamCutButton`

**rough**
A hand-drawn-looking style applied to a shape.
Source: `js/sidebar/rough/rough_manager.js`
In the code: `RoughManager`, `roughManager`

**speech bubble**
A balloon for a character's words or thoughts, made from a template or drawn by the user.
Source: `js/sidebar/speechBubble/speech-bubble-effect.js`, `js/sidebar/speechBubble/speech-bubble-freehand.js`
In the code: `SpeechBubble`, `isSpeechBubble`, the `sb` prefix

**state stack**
The ordered history of page snapshots that undo and redo move through.
Source: `js/layer/image-history-management.js`
In the code: `stateStack`

**task queue**
A waiting line that runs a limited number of AI requests at a time, in order.
Source: `js/ai/queue/task-queue.js`, `js/ai/ai-management.js`
In the code: `TaskQueue`, `sdQueue`, `comfyuiQueue`

**tone**
A manga background pattern, such as dots, noise, snow, focus lines or speed lines.
Source: `js/sidebar/tone/tone-manager.js`
In the code: `switchMangaTone`, `MODE_TONE`

**workflow**
A ComfyUI graph of connected nodes that describes how to produce or process an image.
Source: `js/ai/ComfyUI/v2/comfyui-workflow-repository.js`
In the code: `workflowJson`, `comfyuiDefaultWorkflows`
