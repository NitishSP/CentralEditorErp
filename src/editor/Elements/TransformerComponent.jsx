import { useRef, useEffect } from 'react';
import { Transformer } from 'react-konva';

export default function TransformerComponent({ selectedId, stageRef }) {
  const trRef = useRef(null);

  useEffect(() => {
    if (!selectedId || !stageRef.current || !trRef.current) return;

    const stage = stageRef.current;
    const selectedNode = stage.findOne(`#${selectedId}`);

    if (selectedNode) {
      trRef.current.nodes([selectedNode]);
      trRef.current.getLayer().batchDraw();
    }
  }, [selectedId, stageRef]);

  if (!selectedId) return null;

  return (
    <Transformer
      ref={trRef}
      rotateEnabled={true}
      enabledAnchors={[
        'top-left', 'top-center', 'top-right',
        'middle-left', 'middle-right',
        'bottom-left', 'bottom-center', 'bottom-right',
      ]}
      boundBoxFunc={(oldBox, newBox) => {
        // Minimum size constraint
        if (Math.abs(newBox.width) < 20 || Math.abs(newBox.height) < 20) {
          return oldBox;
        }
        return newBox;
      }}
      borderStroke="#2563eb"
      borderStrokeWidth={1.5}
      anchorFill="#ffffff"
      anchorStroke="#2563eb"
      anchorSize={8}
      anchorCornerRadius={2}
    />
  );
}
