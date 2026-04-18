// Template JSON Schema definition
// Every element on the canvas follows this schema

/*
  Element Schema:
  {
    id: string,          // Unique identifier (UUID)
    type: "text" | "image" | "rect" | "line" | "table",
    x: number,           // X position on canvas
    y: number,           // Y position on canvas
    width: number,       // Element width
    height: number,      // Element height
    rotation: number,    // Rotation in degrees
    
    // Text-specific
    text: string,        // Display text
    fontSize: number,    // Font size in px
    fontFamily: string,  // Font family name
    fontStyle: string,   // "normal" | "bold" | "italic" | "bold italic"
    fill: string,        // Text color (hex)
    align: string,       // "left" | "center" | "right"
    
    // Dynamic data binding
    field: string,       // Dynamic field key (e.g. "student_name")
    
    // Image-specific
    src: string,         // Image source URL or base64
    
    // Rectangle-specific
    fill: string,        // Fill color
    stroke: string,      // Border color
    strokeWidth: number, // Border width
    cornerRadius: number,// Border radius
    
    // Table-specific (for report cards)
    columns: Array<{ key: string, header: string, width: number }>,
    field: string,       // Data field containing array of rows
  }
*/

// Default element factories
export const createTextElement = (overrides = {}) => ({
  type: 'text',
  x: 100,
  y: 100,
  width: 200,
  height: 40,
  rotation: 0,
  text: 'New Text',
  fontSize: 20,
  fontFamily: 'Arial',
  fontStyle: 'normal',
  fill: '#000000',
  align: 'left',
  field: null,
  ...overrides,
});

export const createImageElement = (overrides = {}) => ({
  type: 'image',
  x: 100,
  y: 100,
  width: 150,
  height: 150,
  rotation: 0,
  src: '',
  field: null,
  ...overrides,
});

export const createRectElement = (overrides = {}) => ({
  type: 'rect',
  x: 100,
  y: 100,
  width: 200,
  height: 100,
  rotation: 0,
  fill: '#e2e8f0',
  stroke: '#94a3b8',
  strokeWidth: 1,
  cornerRadius: 0,
  ...overrides,
});

export const createLineElement = (overrides = {}) => ({
  type: 'line',
  x: 100,
  y: 100,
  width: 200,
  height: 0,
  rotation: 0,
  stroke: '#000000',
  strokeWidth: 2,
  ...overrides,
});

export const createTableElement = (overrides = {}) => ({
  type: 'table',
  x: 50,
  y: 100,
  width: 500,
  height: 200,
  rotation: 0,
  columns: [
    { key: 'subject', header: 'Subject', width: 200 },
    { key: 'marks', header: 'Marks', width: 100 },
    { key: 'grade', header: 'Grade', width: 100 },
  ],
  field: 'marks_table',
  fontSize: 14,
  fontFamily: 'Arial',
  fill: '#000000',
  headerBg: '#334155',
  headerColor: '#ffffff',
  borderColor: '#cbd5e1',
  ...overrides,
});

// Template validation
export const validateTemplate = (template) => {
  if (!template || typeof template !== 'object') return false;
  if (!Array.isArray(template.elements)) return false;
  if (!template.canvasSize || !template.canvasSize.width || !template.canvasSize.height) return false;
  return template.elements.every((el) => 
    el.id && el.type && typeof el.x === 'number' && typeof el.y === 'number'
  );
};

// Canvas size presets for different document types
export const CANVAS_PRESETS = {
  'id-card': { width: 638, height: 400, label: 'ID Card (CR80)' },
  'report-card': { width: 794, height: 1123, label: 'Report Card (A4)' },
  'invoice': { width: 794, height: 1123, label: 'Invoice (A4)' },
  'certificate': { width: 1123, height: 794, label: 'Certificate (A4 Landscape)' },
  'gate-pass': { width: 500, height: 300, label: 'Gate Pass' },
};
