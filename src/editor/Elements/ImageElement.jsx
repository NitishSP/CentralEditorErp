import { Group, Rect, Image as KonvaImage, Text } from 'react-konva';
import { useEffect, useState } from 'react';

export default function ImageElement({ element, isSelected, onSelect, onDragEnd, onTransformEnd }) {
  const [image, setImage] = useState(null);

  useEffect(() => {
    if (element.src) {
      const img = new window.Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => setImage(img);
      img.src = element.src;
    } else {
      setImage(null);
    }
  }, [element.src]);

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
      {image ? (
        <KonvaImage
          image={image}
          width={element.width}
          height={element.height}
        />
      ) : (
        <>
          <Rect
            width={element.width}
            height={element.height}
            fill="#f1f5f9"
            stroke="#cbd5e1"
            strokeWidth={1}
            dash={[6, 4]}
          />
          <Text
            text={element.field ? `{{${element.field}}}` : 'Image'}
            width={element.width}
            height={element.height}
            align="center"
            verticalAlign="middle"
            fontSize={14}
            fill="#94a3b8"
          />
        </>
      )}
    </Group>
  );
}
