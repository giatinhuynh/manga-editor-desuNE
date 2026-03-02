# Template System Extraction Guide

This guide explains how to extract and adapt the panel template system from the manga editor to use in your own project.

## 📋 Components Overview

The template system consists of:
1. **SVG Template Files** - Your layout definitions
2. **Build Script** - Converts SVG files to JavaScript arrays
3. **Template Loader** - Displays thumbnails and handles clicks
4. **SVG Renderer** - Converts SVG to canvas objects

## 📁 Required Files

### 1. Build Script
- `01_build/SvgBuilder.py` - Converts SVG files to JS arrays

### 2. Template Files
- `02_images_svg/MangaPanelsImage/Vertical/` - Vertical templates
- `02_images_svg/MangaPanelsImage/Landscape/` - Landscape templates

### 3. Generated JavaScript Files
- `js/svg/manga-panels-image-vertical.js` - Generated array
- `js/svg/manga-panels-image-landscape.js` - Generated array

### 4. Core Functions
- Template loading logic from `js/sidebar/speechBubble/speech-bubble-effect.js`
- SVG rendering from `js/sidebar/panel/panel-manager.js`

## 🔧 Dependencies

- **Fabric.js** - Required for canvas manipulation and SVG parsing
- **Python 3** - For build script (optional, can be replaced)

## 🚀 Step-by-Step Integration

### Step 1: Copy Required Files

```
your-project/
├── templates/
│   ├── vertical/          # Your vertical SVG templates
│   └── landscape/         # Your landscape SVG templates
├── build/
│   └── svg-builder.py    # Build script
├── js/
│   └── templates.js      # Template loader (we'll create this)
└── index.html
```

### Step 2: Run Build Script

```bash
python build/svg-builder.py templates/vertical js/templates-vertical.js TemplatesVertical
python build/svg-builder.py templates/landscape js/templates-landscape.js TemplatesLandscape
```

### Step 3: Include Dependencies

In your HTML:
```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/fabric.js/5.3.0/fabric.min.js"></script>
<script src="js/templates-vertical.js"></script>
<script src="js/templates-landscape.js"></script>
<script src="js/templates.js"></script>
```

### Step 4: Create Template Loader

See `TEMPLATE_SYSTEM_STANDALONE.js` for a complete standalone implementation.

## 📝 Key Functions to Extract

1. **Template Thumbnail Generation** - Creates preview images
2. **loadSVGPlusReset()** - Loads and renders SVG templates
3. **Template Click Handler** - Applies template to canvas

## 🎨 Customization Points

- **Canvas Setup** - Adapt to your canvas initialization
- **Styling** - Modify CSS classes for thumbnails
- **Rendering** - Adjust how SVG objects are converted
- **Positioning** - Change offset calculations for your layout

## ⚠️ Important Notes

- The system uses Fabric.js for SVG parsing and canvas manipulation
- Templates are stored as SVG strings in JavaScript arrays
- The build script must be run whenever templates are added/modified
- SVG files should follow the format created by Fabric.js

