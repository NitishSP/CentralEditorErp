import { CANVAS_PRESETS } from './templateSchema';

const STORAGE_KEY = 'school-doc-builder-templates';

// Save template to localStorage
export const saveTemplateToStorage = (template) => {
  const templates = getAllTemplates();
  const existingIndex = templates.findIndex((t) => t.name === template.name);
  
  const templateWithMeta = {
    ...template,
    updatedAt: new Date().toISOString(),
    createdAt: template.createdAt || new Date().toISOString(),
  };

  if (existingIndex >= 0) {
    templates[existingIndex] = templateWithMeta;
  } else {
    templates.push(templateWithMeta);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(templates));
  return templateWithMeta;
};

// Get all saved templates
export const getAllTemplates = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

// Get a single template by name
export const getTemplateByName = (name) => {
  const templates = getAllTemplates();
  return templates.find((t) => t.name === name) || null;
};

// Delete a template by name
export const deleteTemplate = (name) => {
  const templates = getAllTemplates().filter((t) => t.name !== name);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(templates));
};

// Export template as JSON file download
export const exportTemplateAsJSON = (template) => {
  const json = JSON.stringify(template, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${template.name || 'template'}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

// Import template from JSON file
export const importTemplateFromJSON = () => {
  return new Promise((resolve, reject) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return reject(new Error('No file selected'));
      
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const template = JSON.parse(event.target.result);
          resolve(template);
        } catch {
          reject(new Error('Invalid JSON file'));
        }
      };
      reader.readAsText(file);
    };
    input.click();
  });
};

// Built-in sample templates
export const getSampleTemplates = () => [
  {
    name: 'Sample ID Card',
    type: 'id-card',
    canvasSize: CANVAS_PRESETS['id-card'],
    elements: [
      {
        id: 'bg-rect',
        type: 'rect',
        x: 0, y: 0,
        width: 638, height: 400,
        fill: '#1e3a5f', stroke: 'none', strokeWidth: 0, cornerRadius: 12, rotation: 0,
      },
      {
        id: 'header-rect',
        type: 'rect',
        x: 0, y: 0,
        width: 638, height: 80,
        fill: '#0f2744', stroke: 'none', strokeWidth: 0, cornerRadius: 0, rotation: 0,
      },
      {
        id: 'school-name',
        type: 'text',
        x: 20, y: 15,
        width: 598, height: 50,
        text: 'Delhi Public School', fontSize: 28, fontFamily: 'Arial',
        fontStyle: 'bold', fill: '#ffffff', align: 'center', rotation: 0, field: null,
      },
      {
        id: 'photo-placeholder',
        type: 'image',
        x: 30, y: 110,
        width: 130, height: 160,
        src: '', rotation: 0, field: 'photo',
      },
      {
        id: 'student-name-label',
        type: 'text',
        x: 190, y: 110,
        width: 100, height: 25,
        text: 'Name:', fontSize: 14, fontFamily: 'Arial',
        fontStyle: 'bold', fill: '#94a3b8', align: 'left', rotation: 0, field: null,
      },
      {
        id: 'student-name',
        type: 'text',
        x: 300, y: 110,
        width: 300, height: 25,
        text: '{{student_name}}', fontSize: 16, fontFamily: 'Arial',
        fontStyle: 'normal', fill: '#ffffff', align: 'left', rotation: 0, field: 'student_name',
      },
      {
        id: 'class-label',
        type: 'text',
        x: 190, y: 150,
        width: 100, height: 25,
        text: 'Class:', fontSize: 14, fontFamily: 'Arial',
        fontStyle: 'bold', fill: '#94a3b8', align: 'left', rotation: 0, field: null,
      },
      {
        id: 'class-value',
        type: 'text',
        x: 300, y: 150,
        width: 300, height: 25,
        text: '{{class}}', fontSize: 16, fontFamily: 'Arial',
        fontStyle: 'normal', fill: '#ffffff', align: 'left', rotation: 0, field: 'class',
      },
      {
        id: 'roll-label',
        type: 'text',
        x: 190, y: 190,
        width: 100, height: 25,
        text: 'Roll No:', fontSize: 14, fontFamily: 'Arial',
        fontStyle: 'bold', fill: '#94a3b8', align: 'left', rotation: 0, field: null,
      },
      {
        id: 'roll-value',
        type: 'text',
        x: 300, y: 190,
        width: 300, height: 25,
        text: '{{roll_number}}', fontSize: 16, fontFamily: 'Arial',
        fontStyle: 'normal', fill: '#ffffff', align: 'left', rotation: 0, field: 'roll_number',
      },
      {
        id: 'dob-label',
        type: 'text',
        x: 190, y: 230,
        width: 100, height: 25,
        text: 'DOB:', fontSize: 14, fontFamily: 'Arial',
        fontStyle: 'bold', fill: '#94a3b8', align: 'left', rotation: 0, field: null,
      },
      {
        id: 'dob-value',
        type: 'text',
        x: 300, y: 230,
        width: 300, height: 25,
        text: '{{date_of_birth}}', fontSize: 16, fontFamily: 'Arial',
        fontStyle: 'normal', fill: '#ffffff', align: 'left', rotation: 0, field: 'date_of_birth',
      },
      {
        id: 'id-label',
        type: 'text',
        x: 20, y: 340,
        width: 598, height: 40,
        text: 'ID: {{student_id}}', fontSize: 18, fontFamily: 'Arial',
        fontStyle: 'bold', fill: '#fbbf24', align: 'center', rotation: 0, field: 'student_id',
      },
    ],
  },
  {
    name: 'Sample Report Card',
    type: 'report-card',
    canvasSize: CANVAS_PRESETS['report-card'],
    elements: [
      {
        id: 'rc-bg',
        type: 'rect',
        x: 0, y: 0,
        width: 794, height: 1123,
        fill: '#ffffff', stroke: '#e2e8f0', strokeWidth: 2, cornerRadius: 0, rotation: 0,
      },
      {
        id: 'rc-header-bg',
        type: 'rect',
        x: 0, y: 0,
        width: 794, height: 120,
        fill: '#1e40af', stroke: 'none', strokeWidth: 0, cornerRadius: 0, rotation: 0,
      },
      {
        id: 'rc-title',
        type: 'text',
        x: 20, y: 20,
        width: 754, height: 40,
        text: 'ACADEMIC REPORT CARD', fontSize: 30, fontFamily: 'Arial',
        fontStyle: 'bold', fill: '#ffffff', align: 'center', rotation: 0, field: null,
      },
      {
        id: 'rc-school',
        type: 'text',
        x: 20, y: 65,
        width: 754, height: 30,
        text: 'Delhi Public School', fontSize: 20, fontFamily: 'Arial',
        fontStyle: 'normal', fill: '#dbeafe', align: 'center', rotation: 0, field: null,
      },
      {
        id: 'rc-name',
        type: 'text',
        x: 40, y: 150,
        width: 714, height: 30,
        text: 'Student: {{student_name}}', fontSize: 18, fontFamily: 'Arial',
        fontStyle: 'bold', fill: '#1e293b', align: 'left', rotation: 0, field: 'student_name',
      },
      {
        id: 'rc-class',
        type: 'text',
        x: 40, y: 190,
        width: 350, height: 25,
        text: 'Class: {{class}}', fontSize: 16, fontFamily: 'Arial',
        fontStyle: 'normal', fill: '#475569', align: 'left', rotation: 0, field: 'class',
      },
      {
        id: 'rc-session',
        type: 'text',
        x: 400, y: 190,
        width: 354, height: 25,
        text: 'Session: {{session}}', fontSize: 16, fontFamily: 'Arial',
        fontStyle: 'normal', fill: '#475569', align: 'left', rotation: 0, field: 'session',
      },
      {
        id: 'rc-table',
        type: 'table',
        x: 40, y: 250,
        width: 714, height: 300,
        columns: [
          { key: 'subject', header: 'Subject', width: 250 },
          { key: 'marks', header: 'Marks', width: 120 },
          { key: 'total', header: 'Total', width: 120 },
          { key: 'grade', header: 'Grade', width: 120 },
        ],
        field: 'marks_table',
        fontSize: 14, fontFamily: 'Arial', fill: '#1e293b',
        headerBg: '#334155', headerColor: '#ffffff', borderColor: '#cbd5e1', rotation: 0,
      },
      {
        id: 'rc-total',
        type: 'text',
        x: 40, y: 580,
        width: 714, height: 30,
        text: 'Total: {{total_marks}} / {{max_marks}} | Percentage: {{percentage}}%',
        fontSize: 16, fontFamily: 'Arial',
        fontStyle: 'bold', fill: '#1e293b', align: 'right', rotation: 0, field: null,
      },
      {
        id: 'rc-remark',
        type: 'text',
        x: 40, y: 640,
        width: 714, height: 25,
        text: "Teacher's Remark: {{remark}}", fontSize: 14, fontFamily: 'Arial',
        fontStyle: 'italic', fill: '#64748b', align: 'left', rotation: 0, field: 'remark',
      },
    ],
  },
  {
    name: 'Sample Invoice',
    type: 'invoice',
    canvasSize: CANVAS_PRESETS['invoice'],
    elements: [
      {
        id: 'inv-bg',
        type: 'rect',
        x: 0, y: 0,
        width: 794, height: 1123,
        fill: '#ffffff', stroke: '#e2e8f0', strokeWidth: 1, cornerRadius: 0, rotation: 0,
      },
      {
        id: 'inv-accent',
        type: 'rect',
        x: 0, y: 0,
        width: 794, height: 8,
        fill: '#2563eb', stroke: 'none', strokeWidth: 0, cornerRadius: 0, rotation: 0,
      },
      {
        id: 'inv-title',
        type: 'text',
        x: 40, y: 30,
        width: 300, height: 40,
        text: 'INVOICE', fontSize: 36, fontFamily: 'Arial',
        fontStyle: 'bold', fill: '#1e293b', align: 'left', rotation: 0, field: null,
      },
      {
        id: 'inv-school',
        type: 'text',
        x: 40, y: 75,
        width: 300, height: 25,
        text: 'Delhi Public School', fontSize: 16, fontFamily: 'Arial',
        fontStyle: 'normal', fill: '#64748b', align: 'left', rotation: 0, field: null,
      },
      {
        id: 'inv-number',
        type: 'text',
        x: 450, y: 30,
        width: 304, height: 25,
        text: 'Invoice #: {{invoice_number}}', fontSize: 16, fontFamily: 'Arial',
        fontStyle: 'bold', fill: '#1e293b', align: 'right', rotation: 0, field: 'invoice_number',
      },
      {
        id: 'inv-date',
        type: 'text',
        x: 450, y: 60,
        width: 304, height: 25,
        text: 'Date: {{invoice_date}}', fontSize: 14, fontFamily: 'Arial',
        fontStyle: 'normal', fill: '#64748b', align: 'right', rotation: 0, field: 'invoice_date',
      },
      {
        id: 'inv-line',
        type: 'line',
        x: 40, y: 115,
        width: 714, height: 0,
        stroke: '#e2e8f0', strokeWidth: 2, rotation: 0,
      },
      {
        id: 'inv-student',
        type: 'text',
        x: 40, y: 135,
        width: 714, height: 25,
        text: 'Bill To: {{student_name}} ({{class}})', fontSize: 16, fontFamily: 'Arial',
        fontStyle: 'normal', fill: '#334155', align: 'left', rotation: 0, field: 'student_name',
      },
      {
        id: 'inv-parent',
        type: 'text',
        x: 40, y: 165,
        width: 714, height: 25,
        text: 'Parent: {{parent_name}}', fontSize: 14, fontFamily: 'Arial',
        fontStyle: 'normal', fill: '#64748b', align: 'left', rotation: 0, field: 'parent_name',
      },
      {
        id: 'inv-table',
        type: 'table',
        x: 40, y: 220,
        width: 714, height: 250,
        columns: [
          { key: 'description', header: 'Description', width: 350 },
          { key: 'quantity', header: 'Qty', width: 80 },
          { key: 'rate', header: 'Rate', width: 120 },
          { key: 'amount', header: 'Amount', width: 164 },
        ],
        field: 'fee_items',
        fontSize: 14, fontFamily: 'Arial', fill: '#1e293b',
        headerBg: '#1e293b', headerColor: '#ffffff', borderColor: '#e2e8f0', rotation: 0,
      },
      {
        id: 'inv-total',
        type: 'text',
        x: 40, y: 500,
        width: 714, height: 35,
        text: 'Total: ₹{{total_amount}}', fontSize: 22, fontFamily: 'Arial',
        fontStyle: 'bold', fill: '#1e293b', align: 'right', rotation: 0, field: 'total_amount',
      },
    ],
  },
];

// Sample data for previewing templates
export const getSampleDataForType = (type) => {
  switch (type) {
    case 'id-card':
      return {
        student_name: 'Nitish Singh',
        class: '10th - A',
        roll_number: '42',
        date_of_birth: '15 Jan 2010',
        student_id: 'DPS-2024-0042',
        photo: '',
      };
    case 'report-card':
      return {
        student_name: 'Nitish Singh',
        class: '10th - A',
        session: '2024-25',
        marks_table: [
          { subject: 'Mathematics', marks: '92', total: '100', grade: 'A+' },
          { subject: 'Science', marks: '88', total: '100', grade: 'A' },
          { subject: 'English', marks: '85', total: '100', grade: 'A' },
          { subject: 'Hindi', marks: '78', total: '100', grade: 'B+' },
          { subject: 'Social Studies', marks: '90', total: '100', grade: 'A+' },
        ],
        total_marks: '433',
        max_marks: '500',
        percentage: '86.6',
        remark: 'Excellent performance. Keep it up!',
      };
    case 'invoice':
      return {
        student_name: 'Nitish Singh',
        class: '10th - A',
        parent_name: 'Rajesh Singh',
        invoice_number: 'INV-2024-001',
        invoice_date: '01 Apr 2024',
        fee_items: [
          { description: 'Tuition Fee (Apr 2024)', quantity: '1', rate: '5000', amount: '5000' },
          { description: 'Lab Fee', quantity: '1', rate: '1500', amount: '1500' },
          { description: 'Library Fee', quantity: '1', rate: '500', amount: '500' },
          { description: 'Transport Fee', quantity: '1', rate: '2000', amount: '2000' },
        ],
        total_amount: '9,000',
      };
    case 'certificate':
      return {
        student_name: 'Nitish Singh',
        class: '10th - A',
        achievement: 'First Prize in Science Exhibition',
        date: '15 Mar 2024',
        principal_name: 'Dr. Sharma',
      };
    case 'gate-pass':
      return {
        student_name: 'Nitish Singh',
        class: '10th - A',
        date: '18 Apr 2024',
        time: '2:30 PM',
        reason: 'Medical Appointment',
        approved_by: 'Mrs. Gupta',
      };
    default:
      return {};
  }
};
