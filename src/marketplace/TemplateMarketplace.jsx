import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Download, Eye, CreditCard, Award, ClipboardList, X } from 'lucide-react';
import { getSampleTemplates, getSampleDataForType } from '../templates/templateService';
import HtmlRenderer from '../renderer/HtmlRenderer';

// Map marketplace IDs to sample template names (from getSampleTemplates)
const TEMPLATE_NAME_MAP = {
  idcard: 'Sample ID Card',
  certificate: 'Sample Certificate',
  reportcard: 'Sample Report Card',
};

const TEMPLATES = [
  {
    id: 'idcard',
    name: 'ID Card',
    description: 'Standard CR80 ID card template with photo, name, and barcode fields.',
    icon: CreditCard,
    color: 'text-blue-500',
  },
  {
    id: 'certificate',
    name: 'Certificate',
    description: 'Elegant certificate template with borders, signatures, and date fields.',
    icon: Award,
    color: 'text-amber-500',
  },
  {
    id: 'reportcard',
    name: 'Report Card',
    description: 'Academic report card template with grade table and teacher remarks.',
    icon: ClipboardList,
    color: 'text-emerald-500',
  },
];

export default function TemplateMarketplace({ onImport }) {
  const [previewTpl, setPreviewTpl] = useState(null);

  const sampleTemplates = getSampleTemplates();

  const handlePreview = (e, tpl) => {
    e.stopPropagation();
    const match = sampleTemplates.find(
      (s) => s.name === TEMPLATE_NAME_MAP[tpl.id]
    ) || sampleTemplates[0];
    setPreviewTpl({ ...tpl, templateData: match });
  };

  const previewTemplate = previewTpl?.templateData;
  const previewData = previewTemplate
    ? getSampleDataForType(previewTemplate.type)
    : {};
  // Fit within ~700px wide, ~500px tall — whichever constraint is tighter
  const previewScale = previewTemplate
    ? Math.min(1, 700 / previewTemplate.canvasSize.width, 500 / previewTemplate.canvasSize.height)
    : 1;

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Template Marketplace</h1>
        <p className="text-sm text-muted-foreground mt-1">Browse and import pre-built document templates</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {TEMPLATES.map((tpl) => {
          const Icon = tpl.icon;
          return (
            <Card
              key={tpl.id}
              className="transition-shadow hover:shadow-md"
            >
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                    <Icon className={`w-5 h-5 ${tpl.color}`} />
                  </div>
                  <CardTitle className="text-base">{tpl.name}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground mb-4 leading-relaxed">{tpl.description}</p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1" onClick={(e) => handlePreview(e, tpl)}>
                    <Eye className="w-3.5 h-3.5 mr-1" />Preview
                  </Button>
                  <Button size="sm" className="flex-1" onClick={(e) => { e.stopPropagation(); onImport && onImport(tpl); }}>
                    <Download className="w-3.5 h-3.5 mr-1" />Import
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Preview dialog */}
      <Dialog open={!!previewTpl} onOpenChange={(open) => { if (!open) setPreviewTpl(null); }}>
        <DialogContent className="max-w-5xl w-full max-h-[92vh] flex flex-col p-0">
          <DialogHeader className="px-6 pt-5 pb-3 border-b border-border flex-row items-center justify-between">
            <DialogTitle className="text-base">{previewTpl?.name} — Preview</DialogTitle>
          </DialogHeader>
          <div className="flex-1 overflow-auto bg-muted/50 p-8 flex items-start justify-center min-h-0">
            {previewTemplate && (
              <div
                className="shadow-md ring-1 ring-border shrink-0"
                style={{
                  width: previewTemplate.canvasSize.width * previewScale,
                  height: previewTemplate.canvasSize.height * previewScale,
                }}
              >
                <HtmlRenderer
                  template={previewTemplate}
                  data={previewData}
                  scale={previewScale}
                />
              </div>
            )}
          </div>
          <div className="px-6 py-3 border-t border-border flex justify-end gap-2">
            <Button variant="outline" onClick={() => setPreviewTpl(null)}>Close</Button>
            <Button onClick={() => { onImport && onImport(previewTpl); setPreviewTpl(null); }}>
              <Download className="w-4 h-4 mr-1.5" />Import Template
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
