import useEditorStore from '../store/useEditorStore';
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Trash2, Database, Settings2 } from 'lucide-react';

export default function Sidebar() {
  const { elements, selectedId, updateElement, deleteElement, sampleData, setSampleData, templateType } = useEditorStore();
  const selectedElement = elements.find((el) => el.id === selectedId);

  if (!selectedElement) {
    return (
      <div className="w-72 bg-card border-l border-border overflow-y-auto p-5 shrink-0">
        <div className="flex flex-col items-center justify-center mt-16 text-center">
          <Settings2 className="w-10 h-10 text-muted-foreground/40 mb-3" />
          <p className="text-sm text-muted-foreground">Select an element to edit its properties</p>
        </div>
        <DataPanel sampleData={sampleData} setSampleData={setSampleData} templateType={templateType} />
      </div>
    );
  }

  return (
    <div className="w-72 bg-card border-l border-border overflow-y-auto shrink-0">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            {selectedElement.type} Properties
          </h3>
          <Button size="xs" variant="destructive" onClick={() => deleteElement(selectedId)}><Trash2 className="w-3 h-3 mr-1" />Delete</Button>
        </div>

        {/* Position & Size */}
        <Section title="Position & Size">
          <div className="grid grid-cols-2 gap-2">
            <NumberField label="X" value={selectedElement.x} onChange={(v) => updateElement(selectedId, { x: v })} />
            <NumberField label="Y" value={selectedElement.y} onChange={(v) => updateElement(selectedId, { y: v })} />
            <NumberField label="W" value={selectedElement.width} onChange={(v) => updateElement(selectedId, { width: v })} />
            <NumberField label="H" value={selectedElement.height} onChange={(v) => updateElement(selectedId, { height: v })} />
            <NumberField label="Rotation" value={selectedElement.rotation || 0} onChange={(v) => updateElement(selectedId, { rotation: v })} />
          </div>
        </Section>

        {/* Text properties */}
        {selectedElement.type === 'text' && (
          <Section title="Text">
            <Textarea
              value={selectedElement.text || ''}
              onChange={e => updateElement(selectedId, { text: e.target.value })}
              className="w-full text-sm mb-2 resize-none"
              rows={3}
            />
            <div className="grid grid-cols-2 gap-2">
              <NumberField label="Size" value={selectedElement.fontSize || 20} onChange={v => updateElement(selectedId, { fontSize: v })} />
              <SelectField
                label="Font"
                value={selectedElement.fontFamily || 'Arial'}
                options={['Arial', 'Times New Roman', 'Courier New', 'Georgia', 'Verdana', 'Helvetica']}
                onChange={v => updateElement(selectedId, { fontFamily: v })}
              />
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <SelectField
                label="Style"
                value={selectedElement.fontStyle || 'normal'}
                options={['normal', 'bold', 'italic', 'bold italic']}
                onChange={v => updateElement(selectedId, { fontStyle: v })}
              />
              <SelectField
                label="Align"
                value={selectedElement.align || 'left'}
                options={['left', 'center', 'right']}
                onChange={v => updateElement(selectedId, { align: v })}
              />
            </div>
            <div className="mt-2">
              <ColorField label="Color" value={selectedElement.fill || '#000000'} onChange={(v) => updateElement(selectedId, { fill: v })} />
            </div>
          </Section>
        )}

        {/* Rectangle properties */}
        {selectedElement.type === 'rect' && (
          <Section title="Style">
            <ColorField label="Fill" value={selectedElement.fill || '#e2e8f0'} onChange={(v) => updateElement(selectedId, { fill: v })} />
            <ColorField label="Stroke" value={selectedElement.stroke || '#94a3b8'} onChange={(v) => updateElement(selectedId, { stroke: v })} />
            <NumberField label="Stroke Width" value={selectedElement.strokeWidth ?? 1} onChange={(v) => updateElement(selectedId, { strokeWidth: v })} />
            <NumberField label="Corner Radius" value={selectedElement.cornerRadius || 0} onChange={(v) => updateElement(selectedId, { cornerRadius: v })} />
          </Section>
        )}

        {/* Line properties */}
        {selectedElement.type === 'line' && (
          <Section title="Style">
            <ColorField label="Color" value={selectedElement.stroke || '#000000'} onChange={(v) => updateElement(selectedId, { stroke: v })} />
            <NumberField label="Width" value={selectedElement.strokeWidth || 2} onChange={(v) => updateElement(selectedId, { strokeWidth: v })} />
          </Section>
        )}

        {/* Image properties */}
        {selectedElement.type === 'image' && (
          <Section title="Image">
            <label className="text-xs text-muted-foreground block mb-1">Source URL</label>
            <Input
              value={selectedElement.src || ''}
              onChange={e => updateElement(selectedId, { src: e.target.value })}
              placeholder="Image URL or base64"
              className="w-full text-xs"
            />
            <Button
              size="sm"
              className="mt-2 w-full"
              variant="outline"
              onClick={() => {
                const input = document.createElement('input');
                input.type = 'file';
                input.accept = 'image/*';
                input.onchange = (e) => {
                  const file = e.target.files[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = (ev) => updateElement(selectedId, { src: ev.target.result });
                  reader.readAsDataURL(file);
                };
                input.click();
              }}
            >
              Upload Image
            </Button>
          </Section>
        )}

        {/* Table properties */}
        {selectedElement.type === 'table' && (
          <Section title="Table">
            <label className="text-xs text-muted-foreground block mb-1">Columns (JSON)</label>
            <Textarea
              value={JSON.stringify(selectedElement.columns, null, 2)}
              onChange={e => {
                try {
                  const cols = JSON.parse(e.target.value);
                  updateElement(selectedId, { columns: cols });
                } catch { /* ignore invalid JSON while typing */ }
              }}
              className="w-full text-xs font-mono resize-none"
              rows={6}
            />
            <div className="mt-2">
              <ColorField label="Header BG" value={selectedElement.headerBg || '#334155'} onChange={(v) => updateElement(selectedId, { headerBg: v })} />
              <ColorField label="Header Color" value={selectedElement.headerColor || '#ffffff'} onChange={(v) => updateElement(selectedId, { headerColor: v })} />
              <ColorField label="Border" value={selectedElement.borderColor || '#cbd5e1'} onChange={(v) => updateElement(selectedId, { borderColor: v })} />
            </div>
          </Section>
        )}

        {/* Dynamic field binding */}
        <Section title="Data Binding">
          <label className="text-xs text-muted-foreground block mb-1">Dynamic Field</label>
          <Input
            value={selectedElement.field || ''}
            onChange={e => updateElement(selectedId, { field: e.target.value || null })}
            placeholder="e.g. student_name"
            className="w-full text-xs"
          />
          <p className="text-xs text-muted-foreground/70 mt-1">
            When set, this value will be replaced with actual data during rendering.
          </p>
        </Section>
      </div>

      <DataPanel sampleData={sampleData} setSampleData={setSampleData} templateType={templateType} />
    </div>
  );
}

// Reusable sub-components
function Section({ title, children }) {
  return (
    <div className="mt-4">
      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">{title}</h4>
      {children}
    </div>
  );
}

function NumberField({ label, value, onChange }) {
  return (
    <div>
      <label className="text-xs text-muted-foreground block">{label}</label>
      <Input
        type="number"
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="w-full text-xs"
      />
    </div>
  );
}

function SelectField({ label, value, options, onChange }) {
  return (
    <div>
      <label className="text-xs text-muted-foreground block">{label}</label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-full text-xs h-8">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map(opt => (
            <SelectItem key={opt} value={opt}>{opt}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function ColorField({ label, value, onChange }) {
  return (
    <div className="flex items-center gap-2 mt-1">
      <label className="text-xs text-muted-foreground w-20">{label}</label>
      <input
        type="color"
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-6 h-6 p-0 border border-border rounded cursor-pointer"
      />
      <Input
        value={value}
        onChange={e => onChange(e.target.value)}
        className="flex-1 text-xs font-mono"
      />
    </div>
  );
}

function DataPanel({ sampleData, setSampleData, templateType }) {
  const [dataText, setDataText] = useState(JSON.stringify(sampleData, null, 2));
  const [isEditing, setIsEditing] = useState(false);

  const handleApply = () => {
    try {
      const parsed = JSON.parse(dataText);
      setSampleData(parsed);
      setIsEditing(false);
    } catch {
      alert('Invalid JSON');
    }
  };

  return (
    <div className="p-4 border-t border-border">
      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1.5">
        <Database className="w-3.5 h-3.5" /> Sample Data
      </h4>
      <p className="text-xs text-muted-foreground/70 mb-2">
        JSON data used for preview and PDF generation.
      </p>
      {isEditing ? (
        <>
          <Textarea
            value={dataText}
            onChange={e => setDataText(e.target.value)}
            className="w-full text-xs font-mono resize-none"
            rows={12}
          />
          <div className="flex gap-2 mt-2">
            <Button size="sm" className="flex-1" onClick={handleApply}>Apply</Button>
            <Button size="sm" variant="outline" className="flex-1" onClick={() => setIsEditing(false)}>Cancel</Button>
          </div>
        </>
      ) : (
        <Button
          size="sm"
          variant="outline"
          className="w-full"
          onClick={() => {
            setDataText(JSON.stringify(sampleData, null, 2));
            setIsEditing(true);
          }}
        >
          Edit Sample Data
        </Button>
      )}
    </div>
  );
}
