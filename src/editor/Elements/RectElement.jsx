import { Rect, Group } from 'react-konva';

export default function RectElement({ element, isSelected, onSelect, onDragEnd, onTransformEnd }) {
  return (
    <Group
      id={element.id}
      x={element.x}
      y={element.y}
      width={element.width}
      height={element.height}
      rotation={element.rotation || 0}
      draggable
      onClick={onSelect}
      onTap={onSelect}
      onDragEnd={onDragEnd}
      onTransformEnd={onTransformEnd}
    >
      <Rect
        width={element.width}
        height={element.height}
        fill={element.fill || '#e2e8f0'}
        stroke={element.stroke === 'none' ? undefined : (element.stroke || '#94a3b8')}
        strokeWidth={element.stroke === 'none' ? 0 : (element.strokeWidth ?? 1)}
        cornerRadius={element.cornerRadius || 0}
      />
    </Group>
  );
}
