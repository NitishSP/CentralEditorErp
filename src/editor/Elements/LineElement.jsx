import { Line, Group, Rect } from 'react-konva';

export default function LineElement({ element, isSelected, onSelect, onDragEnd, onTransformEnd }) {
  return (
    <Group
      id={element.id}
      x={element.x}
      y={element.y}
      width={element.width}
      height={Math.max(element.height || 4, 4)}
      rotation={element.rotation || 0}
      draggable
      onClick={onSelect}
      onTap={onSelect}
      onDragEnd={onDragEnd}
      onTransformEnd={onTransformEnd}
    >
      {/* Hit area for easier selection */}
      <Rect
        width={element.width}
        height={Math.max(element.height || 10, 10)}
        y={-5}
        fill="transparent"
      />
      <Line
        points={[0, 0, element.width, 0]}
        stroke={element.stroke || '#000000'}
        strokeWidth={element.strokeWidth || 2}
      />
    </Group>
  );
}
