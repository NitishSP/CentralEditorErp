import { useState } from 'react';
import Canvas from './editor/Canvas';
import Toolbar from './editor/Toolbar';
import Sidebar from './editor/Sidebar';
import PreviewPanel from './editor/PreviewPanel';
import TemplateMarketplace from './marketplace/TemplateMarketplace';
import useEditorStore from './store/useEditorStore';
import { Button } from '@/components/ui/button';
import {
  Eye,
  Store,
  PanelRightClose,
  PanelRightOpen,
  FileText,
} from 'lucide-react';

function App() {
  const [showPreview, setShowPreview] = useState(false);
  const [showMarketplace, setShowMarketplace] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { templateName } = useEditorStore();

  const handleImportTemplate = (tpl) => {
    alert(`Imported template: ${tpl.name}`);
    setShowMarketplace(false);
  };

  if (showMarketplace) {
    return (
      <div className="h-screen flex flex-col bg-background text-foreground">
        <header className="h-14 border-b border-border bg-card flex items-center px-4 gap-3 shrink-0">
          <FileText className="w-5 h-5 text-primary" />
          <span className="font-semibold text-sm">Document Builder</span>
          <div className="flex-1" />
          <Button variant="outline" size="sm" onClick={() => setShowMarketplace(false)}>
            Back to Editor
          </Button>
        </header>
        <div className="flex-1 overflow-auto">
          <TemplateMarketplace onImport={handleImportTemplate} />
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-background text-foreground">
      {/* Header */}
      <header className="h-14 border-b border-border bg-card flex items-center px-4 gap-3 shrink-0">
        <FileText className="w-5 h-5 text-primary" />
        <span className="font-semibold text-sm tracking-tight">{templateName || 'Document Builder'}</span>
        <div className="flex-1" />
        <Button variant="outline" size="sm" onClick={() => setShowMarketplace(true)}>
          <Store className="w-4 h-4 mr-1.5" />
          Marketplace
        </Button>
        <Button size="sm" onClick={() => setShowPreview(true)}>
          <Eye className="w-4 h-4 mr-1.5" />
          Preview & Export
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          title={sidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
        >
          {sidebarOpen ? <PanelRightClose className="w-4 h-4" /> : <PanelRightOpen className="w-4 h-4" />}
        </Button>
      </header>

      {/* Toolbar */}
      <Toolbar />

      {/* Main area */}
      <div className="flex-1 flex overflow-hidden">
        <Canvas />
        {sidebarOpen && <Sidebar />}
      </div>

      {/* Preview modal */}
      {showPreview && (
        <PreviewPanel onClose={() => setShowPreview(false)} />
      )}
    </div>
  );
}

export default App;
