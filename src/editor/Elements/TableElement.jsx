import { Group, Rect, Text, Line } from 'react-konva';

// Table element rendered on canvas as a visual placeholder
// Actual table rendering happens in the HTML renderer
export default function TableElement({ element, isSelected, onSelect, onDragEnd, onTransformEnd }) {
  const { columns = [], fontSize = 14, headerBg = '#334155', headerColor = '#ffffff', borderColor = '#cbd5e1' } = element;
  const headerHeight = 35;
  const rowHeight = 30;
  const visibleRows = 3; // Show a few sample rows on canvas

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
      {/* Table border */}
      <Rect
        width={element.width}
        height={element.height}
        fill="#ffffff"
        stroke={borderColor}
        strokeWidth={1}
      />

      {/* Header background */}
      <Rect
        width={element.width}
        height={headerHeight}
        fill={headerBg}
      />

      {/* Column headers */}
      {columns.map((col, i) => {
        const x = columns.slice(0, i).reduce((acc, c) => acc + c.width, 0);
        return (
          <Group key={`header-${i}`}>
            <Text
              x={x + 8}
              y={8}
              width={col.width - 16}
              height={headerHeight - 16}
              text={col.header}
              fontSize={fontSize}
              fontStyle="bold"
              fill={headerColor}
              verticalAlign="middle"
            />
            {/* Column divider */}
            {i > 0 && (
              <Line
                points={[x, 0, x, element.height]}
                stroke={borderColor}
                strokeWidth={0.5}
              />
            )}
          </Group>
        );
      })}

      {/* Sample rows */}
      {Array.from({ length: visibleRows }).map((_, rowIdx) => {
        const y = headerHeight + rowIdx * rowHeight;
        return (
          <Group key={`row-${rowIdx}`}>
            <Line
              points={[0, y, element.width, y]}
              stroke={borderColor}
              strokeWidth={0.5}
            />
            {columns.map((col, colIdx) => {
              const x = columns.slice(0, colIdx).reduce((acc, c) => acc + c.width, 0);
              return (
                <Text
                  key={`cell-${rowIdx}-${colIdx}`}
                  x={x + 8}
                  y={y + 6}
                  width={col.width - 16}
                  height={rowHeight - 12}
                  text={`{{${col.key}}}`}
                  fontSize={fontSize - 1}
                  fill="#94a3b8"
                  verticalAlign="middle"
                />
              );
            })}
          </Group>
        );
      })}

      {/* Table label */}
      <Text
        x={8}
        y={element.height - 22}
        text={`📊 Table: ${element.field || 'data'}`}
        fontSize={11}
        fill="#94a3b8"
        fontStyle="italic"
      />
    </Group>
  );
}
