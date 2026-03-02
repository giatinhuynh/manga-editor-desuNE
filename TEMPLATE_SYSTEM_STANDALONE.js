/**
 * Standalone Template System
 * 
 * This is a simplified, standalone version of the template system
 * that can be easily integrated into other projects.
 * 
 * Dependencies:
 * - Fabric.js (https://cdnjs.cloudflare.com/ajax/libs/fabric.js/5.3.0/fabric.min.js)
 * - Generated template arrays (from SvgBuilder.py)
 */

class TemplateSystem {
  constructor(options = {}) {
    // Configuration
    this.canvas = options.canvas || null;
    this.containerId = options.containerId || 'template-preview-area';
    this.templates = options.templates || [];
    this.onTemplateLoad = options.onTemplateLoad || null;
    
    // Internal state
    this.container = null;
    this.margin = options.margin || 20;
    
    // Initialize
    this.init();
  }
  
  /**
   * Initialize the template system
   */
  init() {
    if (typeof document !== 'undefined') {
      this.container = document.getElementById(this.containerId);
      if (!this.container) {
        console.warn(`Template container #${this.containerId} not found`);
        return;
      }
      this.renderThumbnails();
    }
  }
  
  /**
   * Render template thumbnails in the container
   */
  renderThumbnails() {
    if (!this.container) return;
    
    this.container.innerHTML = '';
    
    this.templates.forEach((template) => {
      const thumbnail = this.createThumbnail(template);
      this.container.appendChild(thumbnail);
    });
  }
  
  /**
   * Create a thumbnail element for a template
   */
  createThumbnail(template) {
    const img = document.createElement('img');
    img.src = `data:image/svg+xml;utf8,${encodeURIComponent(template.svg)}`;
    img.classList.add('template-thumbnail');
    img.alt = template.name;
    img.title = template.name;
    
    // Add click handler
    img.addEventListener('click', () => {
      this.loadTemplate(template);
    });
    
    return img;
  }
  
  /**
   * Load a template onto the canvas
   */
  loadTemplate(template) {
    if (!this.canvas) {
      console.error('Canvas not initialized');
      return;
    }
    
    // Parse SVG string
    fabric.loadSVGFromString(template.svg, (objects, options) => {
      // Clear existing objects (optional)
      // this.canvas.clear();
      
      // Resize canvas to match template dimensions
      this.resizeCanvas(options.width, options.height);
      
      // Calculate scaling and positioning
      const scale = this.calculateScale(options.width, options.height);
      const offset = this.calculateOffset(options.width, options.height, scale);
      
      // Process each SVG object
      objects.reverse().forEach((obj) => {
        this.processSVGObject(obj, scale, offset);
      });
      
      // Render canvas
      this.canvas.renderAll();
      
      // Callback
      if (this.onTemplateLoad) {
        this.onTemplateLoad(template, objects);
      }
    });
  }
  
  /**
   * Calculate scale to fit template in canvas
   */
  calculateScale(templateWidth, templateHeight) {
    if (!this.canvas) return 1;
    
    const canvasWidth = this.canvas.width - (this.margin * 2);
    const canvasHeight = this.canvas.height - (this.margin * 2);
    
    const scaleX = canvasWidth / templateWidth;
    const scaleY = canvasHeight / templateHeight;
    
    return Math.min(scaleX, scaleY);
  }
  
  /**
   * Calculate offset to center template
   */
  calculateOffset(templateWidth, templateHeight, scale) {
    if (!this.canvas) return { x: 0, y: 0 };
    
    const scaledWidth = templateWidth * scale;
    const scaledHeight = templateHeight * scale;
    
    const offsetX = (this.canvas.width - scaledWidth) / 2;
    const offsetY = (this.canvas.height - scaledHeight) / 2;
    
    return { x: offsetX, y: offsetY };
  }
  
  /**
   * Process and add SVG object to canvas
   */
  processSVGObject(obj, scale, offset) {
    // Set properties
    obj.scaleX = scale;
    obj.scaleY = scale;
    obj.left = (obj.left * scale) + offset.x;
    obj.top = (obj.top * scale) + offset.y;
    
    // Handle path objects (convert to polygons if needed)
    if (obj.type === 'path') {
      this.convertPathToPolygon(obj, scale, offset);
      return;
    }
    
    // Add to canvas
    this.canvas.add(obj);
  }
  
  /**
   * Convert SVG path to Fabric.js Polygon
   */
  convertPathToPolygon(pathObj, scale, offset) {
    // Extract points from path
    const points = this.extractPointsFromPath(pathObj);
    
    if (points.length < 3) return;
    
    // Create polygon
    const polygon = new fabric.Polygon(points, {
      scaleX: scale,
      scaleY: scale,
      left: (pathObj.left * scale) + offset.x,
      top: (pathObj.top * scale) + offset.y,
      stroke: pathObj.stroke || 'black',
      strokeWidth: pathObj.strokeWidth || 2,
      fill: pathObj.fill || 'transparent',
      selectable: true,
      hasControls: true,
    });
    
    this.canvas.add(polygon);
  }
  
  /**
   * Extract points from SVG path
   */
  extractPointsFromPath(pathObj) {
    const points = [];
    
    if (pathObj.path && Array.isArray(pathObj.path)) {
      pathObj.path.forEach((item) => {
        if (Array.isArray(item) && item.length >= 2) {
          const x = item[item.length - 2];
          const y = item[item.length - 1];
          if (typeof x === 'number' && typeof y === 'number') {
            points.push({ x, y });
          }
        }
      });
    }
    
    return points;
  }
  
  /**
   * Resize canvas to match template dimensions
   */
  resizeCanvas(width, height) {
    if (!this.canvas) return;
    
    // Optional: resize canvas element
    // this.canvas.setWidth(width);
    // this.canvas.setHeight(height);
  }
  
  /**
   * Add a new template programmatically
   */
  addTemplate(template) {
    this.templates.push(template);
    if (this.container) {
      const thumbnail = this.createThumbnail(template);
      this.container.appendChild(thumbnail);
    }
  }
  
  /**
   * Remove a template
   */
  removeTemplate(templateName) {
    this.templates = this.templates.filter(t => t.name !== templateName);
    this.renderThumbnails();
  }
  
  /**
   * Update templates array
   */
  setTemplates(templates) {
    this.templates = templates;
    this.renderThumbnails();
  }
}

// Export for use in modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = TemplateSystem;
}

// Example usage:
/*
// 1. Initialize Fabric.js canvas
const canvas = new fabric.Canvas('myCanvas', {
  width: 800,
  height: 600
});

// 2. Create template system
const templateSystem = new TemplateSystem({
  canvas: canvas,
  containerId: 'template-preview-area',
  templates: TemplatesVertical, // Your generated template array
  margin: 20,
  onTemplateLoad: (template, objects) => {
    console.log('Template loaded:', template.name);
    console.log('Objects created:', objects.length);
  }
});

// 3. HTML structure needed:
// <div id="template-preview-area"></div>
// <canvas id="myCanvas"></canvas>
*/

