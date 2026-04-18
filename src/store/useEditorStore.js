import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';

const useEditorStore = create((set, get) => ({
  // Elements on the canvas
  elements: [],
  
  // Currently selected element ID
  selectedId: null,
  
  // Template metadata
  templateName: 'Untitled Template',
  templateType: 'id-card', // id-card, report-card, invoice, certificate, gate-pass
  canvasSize: { width: 800, height: 600 },
  
  // History for undo/redo
  history: [],
  historyIndex: -1,
  
  // Dynamic data for preview
  sampleData: {},

  // ---- Element Actions ----
  
  addElement: (element) => set((state) => {
    const newElement = {
      id: uuidv4(),
      x: 100,
      y: 100,
      rotation: 0,
      ...element,
    };
    const newElements = [...state.elements, newElement];
    return {
      elements: newElements,
      selectedId: newElement.id,
      history: [...state.history.slice(0, state.historyIndex + 1), newElements],
      historyIndex: state.historyIndex + 1,
    };
  }),

  updateElement: (id, updates) => set((state) => {
    const newElements = state.elements.map((el) =>
      el.id === id ? { ...el, ...updates } : el
    );
    return {
      elements: newElements,
      history: [...state.history.slice(0, state.historyIndex + 1), newElements],
      historyIndex: state.historyIndex + 1,
    };
  }),

  deleteElement: (id) => set((state) => {
    const newElements = state.elements.filter((el) => el.id !== id);
    return {
      elements: newElements,
      selectedId: state.selectedId === id ? null : state.selectedId,
      history: [...state.history.slice(0, state.historyIndex + 1), newElements],
      historyIndex: state.historyIndex + 1,
    };
  }),

  selectElement: (id) => set({ selectedId: id }),
  
  deselectAll: () => set({ selectedId: null }),

  // ---- History Actions ----
  
  undo: () => set((state) => {
    if (state.historyIndex <= 0) return state;
    const newIndex = state.historyIndex - 1;
    return {
      elements: state.history[newIndex],
      historyIndex: newIndex,
      selectedId: null,
    };
  }),

  redo: () => set((state) => {
    if (state.historyIndex >= state.history.length - 1) return state;
    const newIndex = state.historyIndex + 1;
    return {
      elements: state.history[newIndex],
      historyIndex: newIndex,
      selectedId: null,
    };
  }),

  // ---- Template Actions ----
  
  setTemplateName: (name) => set({ templateName: name }),
  setTemplateType: (type) => set({ templateType: type }),
  setCanvasSize: (size) => set({ canvasSize: size }),

  saveTemplate: () => {
    const state = get();
    return {
      name: state.templateName,
      type: state.templateType,
      canvasSize: state.canvasSize,
      elements: state.elements,
    };
  },

  loadTemplate: (template) => set({
    templateName: template.name || 'Untitled Template',
    templateType: template.type || 'id-card',
    canvasSize: template.canvasSize || { width: 800, height: 600 },
    elements: template.elements || [],
    selectedId: null,
    history: [template.elements || []],
    historyIndex: 0,
  }),

  clearCanvas: () => set({
    elements: [],
    selectedId: null,
    history: [[]],
    historyIndex: 0,
  }),

  // ---- Dynamic Data ----
  
  setSampleData: (data) => set({ sampleData: data }),

  // ---- Computed ----
  
  getSelectedElement: () => {
    const state = get();
    return state.elements.find((el) => el.id === state.selectedId) || null;
  },
}));

export default useEditorStore;
