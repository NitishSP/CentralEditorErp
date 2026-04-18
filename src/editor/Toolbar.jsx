
import useEditorStore from '../store/useEditorStore';
import {
  createTextElement,
  createRectElement,
  createImageElement,
  createLineElement,
  createTableElement,
  CANVAS_PRESETS,
} from '../templates/templateSchema';
import {
  saveTemplateToStorage,
  exportTemplateAsJSON,
  importTemplateFromJSON,
  getAllTemplates,
  getSampleTemplates,
} from '../templates/templateService';
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import {
  Type,
  Square,
  Image as LucideImage,
  Minus,
  Table,
  Undo2,
  Redo2,
  Trash2,
  FolderOpen,
  Save,
  Upload,
  FileDown,
} from 'lucide-react';

export default function Toolbar() {
  const {
    addElement,
    undo,
    redo,
    saveTemplate,
    loadTemplate,
    clearCanvas,
    templateName,
    setTemplateName,
    templateType,
    setTemplateType,
    setCanvasSize,
    history,
    historyIndex,
  } = useEditorStore();
  
  const [showSaveMenu, setShowSaveMenu] = useState(false);
  const [showLoadMenu, setShowLoadMenu] = useState(false);

  const handleSave = () => {
    const template = saveTemplate();
    saveTemplateToStorage(template);
    setShowSaveMenu(false);
    alert('Template saved!');
  };

  const handleExportJSON = () => {
    const template = saveTemplate();
    exportTemplateAsJSON(template);
  };

  const handleImportJSON = async () => {
    try {
      const template = await importTemplateFromJSON();
      loadTemplate(template);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleLoadTemplate = (template) => {
    loadTemplate(template);
    setShowLoadMenu(false);
  };

  const handleTypeChange = (type) => {
    setTemplateType(type);
    const preset = CANVAS_PRESETS[type];
    if (preset) {
      setCanvasSize({ width: preset.width, height: preset.height });
    }
  };

  const handleImageUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        addElement(createImageElement({ src: event.target.result }));
      };
      reader.readAsDataURL(file);
    };
    input.click();
  };

  const savedTemplates = getAllTemplates();
  const sampleTemplates = getSampleTemplates();

  return (
    <div className="border-b border-border bg-muted/40 px-3 py-1.5 flex items-center gap-1.5 flex-wrap shrink-0">
      {/* Template name */}
      <Input
        value={templateName}
        onChange={e => setTemplateName(e.target.value)}
        className="w-44 h-8 text-sm font-medium"
        placeholder="Template name"
      />

      {/* Document type selector */}
      <Select value={templateType} onValueChange={handleTypeChange}>
        <SelectTrigger className="w-40 h-8 text-xs">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {Object.entries(CANVAS_PRESETS).map(([key, val]) => (
            <SelectItem key={key} value={key}>{val.label}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="w-px h-5 bg-border mx-1" />

      {/* Add elements */}
      <Button size="sm" variant="ghost" onClick={() => addElement(createTextElement())} title="Add Text"><Type className="w-3.5 h-3.5 mr-1" />Text</Button>
      <Button size="sm" variant="ghost" onClick={() => addElement(createRectElement())} title="Add Rectangle"><Square className="w-3.5 h-3.5 mr-1" />Rect</Button>
      <Button size="sm" variant="ghost" onClick={handleImageUpload} title="Add Image"><LucideImage className="w-3.5 h-3.5 mr-1" />Image</Button>
      <Button size="sm" variant="ghost" onClick={() => addElement(createLineElement())} title="Add Line"><Minus className="w-3.5 h-3.5 mr-1" />Line</Button>
      <Button size="sm" variant="ghost" onClick={() => addElement(createTableElement())} title="Add Table"><Table className="w-3.5 h-3.5 mr-1" />Table</Button>

      <div className="w-px h-5 bg-border mx-1" />

      {/* Undo/Redo */}
      <Button size="icon-sm" variant="ghost" onClick={undo} disabled={historyIndex <= 0} title="Undo (Ctrl+Z)"><Undo2 className="w-4 h-4" /></Button>
      <Button size="icon-sm" variant="ghost" onClick={redo} disabled={historyIndex >= history.length - 1} title="Redo (Ctrl+Shift+Z)"><Redo2 className="w-4 h-4" /></Button>

      <div className="flex-1" />

      {/* File operations */}
      <DropdownMenu open={showLoadMenu} onOpenChange={setShowLoadMenu}>
        <DropdownMenuTrigger asChild>
          <Button size="sm" variant="ghost"><FolderOpen className="w-3.5 h-3.5 mr-1" />Load</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-64 max-h-80 overflow-auto">
          <DropdownMenuLabel>Sample Templates</DropdownMenuLabel>
          {sampleTemplates.map((t) => (
            <DropdownMenuItem key={t.name} onClick={() => handleLoadTemplate(t)}>
              <FileDown className="w-4 h-4 mr-2 text-muted-foreground" /> {t.name}
            </DropdownMenuItem>
          ))}
          {savedTemplates.length > 0 && <>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Saved Templates</DropdownMenuLabel>
            {savedTemplates.map((t) => (
              <DropdownMenuItem key={t.name} onClick={() => handleLoadTemplate(t)}>
                <Save className="w-4 h-4 mr-2 text-muted-foreground" /> {t.name}
              </DropdownMenuItem>
            ))}
          </>}
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => { handleImportJSON(); setShowLoadMenu(false); }}>
            <Upload className="w-4 h-4 mr-2 text-muted-foreground" /> Import from JSON
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu open={showSaveMenu} onOpenChange={setShowSaveMenu}>
        <DropdownMenuTrigger asChild>
          <Button size="sm" variant="outline"><Save className="w-3.5 h-3.5 mr-1" />Save</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-52">
          <DropdownMenuItem onClick={handleSave}><Save className="w-4 h-4 mr-2" />Save to browser</DropdownMenuItem>
          <DropdownMenuItem onClick={() => { handleExportJSON(); setShowSaveMenu(false); }}><FileDown className="w-4 h-4 mr-2" />Export as JSON</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Button size="icon-sm" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => { if (confirm('Clear entire canvas?')) clearCanvas(); }} title="Clear canvas"><Trash2 className="w-3.5 h-3.5" /></Button>
    </div>
  );
}
