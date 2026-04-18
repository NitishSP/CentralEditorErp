
import { useState, useRef } from 'react';
import useEditorStore from '../store/useEditorStore';
import HtmlRenderer from '../renderer/HtmlRenderer';
import { exportToPDF, exportToPrint } from '../export/pdfService';
import { getSampleDataForType } from '../templates/templateService';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Eye, FileDown, Printer, Upload } from 'lucide-react';

export default function PreviewPanel({ onClose }) {
  const { elements, canvasSize, templateName, templateType, sampleData, setSampleData } = useEditorStore();
  const renderRef = useRef(null);
  const [isExporting, setIsExporting] = useState(false);

  const template = {
    name: templateName,
    type: templateType,
    canvasSize,
    elements,
  };

  // Use sample data if no data has been set
  const data = Object.keys(sampleData).length > 0
    ? sampleData
    : getSampleDataForType(templateType);

  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      await exportToPDF(template, data, {
        filename: `${templateName || 'document'}.pdf`,
      });
    } catch (err) {
      alert('PDF export failed: ' + err.message);
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrint = () => {
    exportToPrint(template, data);
  };

  const handleLoadSampleData = () => {
    const sample = getSampleDataForType(templateType);
    setSampleData(sample);
  };

  // Calculate scale to fit preview
  const maxWidth = 700;
  const scale = Math.min(1, maxWidth / canvasSize.width);

  return (
    <Dialog open onOpenChange={open => { if (!open) onClose(); }}>
      <DialogContent className="max-w-5xl w-full max-h-[95vh] flex flex-col p-0">
        <DialogHeader className="px-6 pt-6">
          <DialogTitle>Document Preview</DialogTitle>
          <DialogDescription>{templateName} — {templateType}</DialogDescription>
        </DialogHeader>
        <div className="flex items-center gap-2 px-6 pb-4 pt-2">
          <Button variant="outline" onClick={handleLoadSampleData}><Upload className="w-4 h-4 mr-1" />Load Sample Data</Button>
          <Button variant="outline" onClick={handlePrint}><Printer className="w-4 h-4 mr-1" />Print</Button>
          <Button onClick={handleExportPDF} disabled={isExporting}>
            {isExporting ? 'Exporting...' : <><FileDown className="w-4 h-4 mr-1" />Export PDF</>}
          </Button>
          <Button variant="ghost" onClick={onClose}><Eye className="w-4 h-4" /></Button>
        </div>
        <div className="flex-1 overflow-auto p-8 bg-muted/50 flex justify-center">
          <div
            style={{
              width: canvasSize.width * scale,
              height: canvasSize.height * scale,
              boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
            }}
          >
            <HtmlRenderer
              ref={renderRef}
              template={template}
              data={data}
              scale={scale}
            />
          </div>
        </div>
        <div className="px-6 py-3 border-t border-border bg-muted/30">
          <details>
            <summary className="text-xs font-medium text-muted-foreground cursor-pointer">
              View Data Object
            </summary>
            <pre className="mt-2 text-xs text-foreground/70 bg-card p-3 rounded border border-border max-h-40 overflow-auto font-mono">
              {JSON.stringify(data, null, 2)}
            </pre>
          </details>
        </div>
      </DialogContent>
    </Dialog>
  );
}
