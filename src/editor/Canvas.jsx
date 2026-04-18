import { useRef, useEffect, useCallback, useState } from 'react';
import { Stage, Layer, Rect, Line } from 'react-konva';
import useEditorStore from '../store/useEditorStore';
import TextElement from './Elements/TextElement';
import ImageElement from './Elements/ImageElement';
import RectElement from './Elements/RectElement';
import LineElement from './Elements/LineElement';
import TableElement from './Elements/TableElement';
import TransformerComponent from './Elements/TransformerComponent';
import { Button } from '@/components/ui/button';
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';

const GRID_SIZE = 20;
const ZOOM_STEP = 0.1;
const ZOOM_MIN = 0.25;
const ZOOM_MAX = 3;

export default function Canvas() {
  const stageRef = useRef(null);
  const { elements, selectedId, selectElement, deselectAll, canvasSize, updateElement } = useEditorStore();
  const [zoom, setZoom] = useState(1);

  const changeZoom = useCallback((delta) => {
    setZoom(prev => Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.round((prev + delta) * 10) / 10)));
  }, []);

  const resetZoom = useCallback(() => setZoom(1), []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      const { deleteElement, undo, redo } = useEditorStore.getState();

      if (e.key === 'Delete' || e.key === 'Backspace') {
        // Don't delete if user is typing in an input
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
        if (selectedId) {
          deleteElement(selectedId);
        }
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          redo();
        } else {
          undo();
        }
      }
      // Ctrl+= zoom in, Ctrl+- zoom out, Ctrl+0 reset
      if (e.metaKey || e.ctrlKey) {
        if (e.key === '=' || e.key === '+') { e.preventDefault(); changeZoom(ZOOM_STEP); }
        if (e.key === '-') { e.preventDefault(); changeZoom(-ZOOM_STEP); }
        if (e.key === '0') { e.preventDefault(); resetZoom(); }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedId, changeZoom, resetZoom]);

  // Ctrl+wheel zoom
  const handleWheel = useCallback((e) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      changeZoom(e.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP);
    }
  }, [changeZoom]);

  const handleStageClick = useCallback((e) => {
    // Click on empty area → deselect
    if (e.target === e.target.getStage() || e.target.name() === 'grid-line') {
      deselectAll();
    }
  }, [deselectAll]);

  const handleDragEnd = useCallback((id, e) => {
    updateElement(id, {
      x: Math.round(e.target.x()),
      y: Math.round(e.target.y()),
    });
  }, [updateElement]);

  const handleTransformEnd = useCallback((id, e) => {
    const node = e.target;
    const scaleX = node.scaleX();
    const scaleY = node.scaleY();

    // Reset scale and apply to width/height
    node.scaleX(1);
    node.scaleY(1);

    updateElement(id, {
      x: Math.round(node.x()),
      y: Math.round(node.y()),
      width: Math.round(Math.max(20, node.width() * scaleX)),
      height: Math.round(Math.max(20, node.height() * scaleY)),
      rotation: Math.round(node.rotation()),
    });
  }, [updateElement]);

  // Render grid lines
  const gridLines = [];
  for (let i = 0; i <= canvasSize.width; i += GRID_SIZE) {
    gridLines.push(
      <Line
        key={`v-${i}`}
        name="grid-line"
        points={[i, 0, i, canvasSize.height]}
        stroke="#e2e8f0"
        strokeWidth={0.5}
        listening={false}
      />
    );
  }
  for (let i = 0; i <= canvasSize.height; i += GRID_SIZE) {
    gridLines.push(
      <Line
        key={`h-${i}`}
        name="grid-line"
        points={[0, i, canvasSize.width, i]}
        stroke="#e2e8f0"
        strokeWidth={0.5}
        listening={false}
      />
    );
  }

  const renderElement = (el) => {
    const commonProps = {
      key: el.id,
      element: el,
      isSelected: el.id === selectedId,
      onSelect: () => selectElement(el.id),
      onDragEnd: (e) => handleDragEnd(el.id, e),
      onTransformEnd: (e) => handleTransformEnd(el.id, e),
    };

    switch (el.type) {
      case 'text':
        return <TextElement {...commonProps} />;
      case 'image':
        return <ImageElement {...commonProps} />;
      case 'rect':
        return <RectElement {...commonProps} />;
      case 'line':
        return <LineElement {...commonProps} />;
      case 'table':
        return <TableElement {...commonProps} />;
      default:
        return null;
    }
  };

  const scaledWidth = Math.round(canvasSize.width * zoom);
  const scaledHeight = Math.round(canvasSize.height * zoom);

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Zoom controls bar */}
      <div className="flex items-center gap-1.5 px-4 py-1.5 border-b border-border bg-muted/30 shrink-0">
        <Button size="icon-sm" variant="ghost" onClick={() => changeZoom(-ZOOM_STEP)} disabled={zoom <= ZOOM_MIN} title="Zoom out (Ctrl+-)">
          <ZoomOut className="w-3.5 h-3.5" />
        </Button>
        <button
          className="text-xs font-mono text-muted-foreground w-12 text-center hover:text-foreground transition-colors"
          onClick={resetZoom}
          title="Reset zoom (Ctrl+0)"
        >
          {Math.round(zoom * 100)}%
        </button>
        <Button size="icon-sm" variant="ghost" onClick={() => changeZoom(ZOOM_STEP)} disabled={zoom >= ZOOM_MAX} title="Zoom in (Ctrl+=)">
          <ZoomIn className="w-3.5 h-3.5" />
        </Button>
        <Button size="icon-sm" variant="ghost" onClick={resetZoom} title="Reset to 100%">
          <Maximize2 className="w-3.5 h-3.5" />
        </Button>
        <span className="text-xs text-muted-foreground/60 ml-2">Ctrl+scroll to zoom</span>
      </div>

      {/* Canvas scroll area */}
      <div
        className="flex-1 overflow-auto bg-muted/50 flex items-start justify-center p-8"
        onWheel={handleWheel}
      >
        <div
          className="shadow-lg ring-1 ring-border rounded-sm origin-top-left shrink-0"
          style={{
            width: scaledWidth,
            height: scaledHeight,
          }}
        >
          <Stage
            ref={stageRef}
            width={canvasSize.width}
            height={canvasSize.height}
            scaleX={zoom}
            scaleY={zoom}
            onClick={handleStageClick}
            onTap={handleStageClick}
            style={{ background: '#ffffff', cursor: 'default', display: 'block' }}
          >
            <Layer>
              {/* Background */}
              <Rect
                x={0}
                y={0}
                width={canvasSize.width}
                height={canvasSize.height}
                fill="#ffffff"
                listening={false}
              />
              {/* Grid */}
              {gridLines}
            </Layer>
            <Layer>
              {elements.map(renderElement)}
              {selectedId && (
                <TransformerComponent
                  selectedId={selectedId}
                  stageRef={stageRef}
                />
              )}
            </Layer>
          </Stage>
        </div>
      </div>
    </div>
  );
}

