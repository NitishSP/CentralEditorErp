import { Text, Group, Rect } from 'react-konva';

export default function TextElement({ element, isSelected, onSelect, onDragEnd, onTransformEnd }) {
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
      {/* Invisible hit area for easier selection */}
      <Rect
        width={element.width}
        height={element.height}
        fill="transparent"
      />
      <Text
        text={element.text || ''}
        fontSize={element.fontSize || 20}
        fontFamily={element.fontFamily || 'Arial'}
        fontStyle={element.fontStyle || 'normal'}
        fill={element.fill || '#000000'}
        width={element.width}
        height={element.height}
        align={element.align || 'left'}
        verticalAlign="middle"
        wrap="word"
      />
    </Group>
  );
}
