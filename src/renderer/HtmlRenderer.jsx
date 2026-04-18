import { forwardRef } from 'react';

// Resolves dynamic field values from data
function resolveText(text, field, data) {
  if (!data) return text;
  
  // If field is set, use data value directly
  if (field && data[field] !== undefined) {
    return String(data[field]);
  }
  
  // Replace {{field_name}} placeholders in text
  if (text) {
    return text.replace(/\{\{(\w+)\}\}/g, (match, key) => {
      return data[key] !== undefined ? String(data[key]) : match;
    });
  }
  
  return text || '';
}

// Render a single element to HTML
function renderElementToHTML(element, data) {
  const baseStyle = {
    position: 'absolute',
    left: `${element.x}px`,
    top: `${element.y}px`,
    width: `${element.width}px`,
    height: `${element.height}px`,
    transform: element.rotation ? `rotate(${element.rotation}deg)` : undefined,
    transformOrigin: 'top left',
  };

  switch (element.type) {
    case 'text': {
      const resolvedText = resolveText(element.text, element.field, data);
      return (
        <div
          key={element.id}
          style={{
            ...baseStyle,
            fontSize: `${element.fontSize || 20}px`,
            fontFamily: element.fontFamily || 'Arial',
            fontWeight: (element.fontStyle || '').includes('bold') ? 'bold' : 'normal',
            fontStyle: (element.fontStyle || '').includes('italic') ? 'italic' : 'normal',
            color: element.fill || '#000000',
            textAlign: element.align || 'left',
            display: 'flex',
            alignItems: 'center',
            lineHeight: 1.4,
            overflow: 'hidden',
            wordBreak: 'break-word',
          }}
        >
          <span style={{ width: '100%', textAlign: element.align || 'left' }}>
            {resolvedText}
          </span>
        </div>
      );
    }

    case 'image': {
      const src = element.field && data?.[element.field] ? data[element.field] : element.src;
      return (
        <div key={element.id} style={baseStyle}>
          {src ? (
            <img
              src={src}
              alt=""
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          ) : (
            <div
              style={{
                width: '100%',
                height: '100%',
                background: '#f1f5f9',
                border: '1px dashed #cbd5e1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                color: '#94a3b8',
              }}
            >
              No Image
            </div>
          )}
        </div>
      );
    }

    case 'rect':
      return (
        <div
          key={element.id}
          style={{
            ...baseStyle,
            backgroundColor: element.fill || '#e2e8f0',
            border: element.stroke && element.stroke !== 'none'
              ? `${element.strokeWidth || 1}px solid ${element.stroke}`
              : 'none',
            borderRadius: element.cornerRadius ? `${element.cornerRadius}px` : undefined,
          }}
        />
      );

    case 'line':
      return (
        <div
          key={element.id}
          style={{
            ...baseStyle,
            height: `${element.strokeWidth || 2}px`,
            backgroundColor: element.stroke || '#000000',
          }}
        />
      );

    case 'table': {
      const rows = element.field && data?.[element.field] ? data[element.field] : [];
      const columns = element.columns || [];
      
      return (
        <div key={element.id} style={{ ...baseStyle, overflow: 'hidden' }}>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: `${element.fontSize || 14}px`,
              fontFamily: element.fontFamily || 'Arial',
              color: element.fill || '#000000',
            }}
          >
            <thead>
              <tr>
                {columns.map((col, i) => (
                  <th
                    key={i}
                    style={{
                      backgroundColor: element.headerBg || '#334155',
                      color: element.headerColor || '#ffffff',
                      padding: '8px 12px',
                      textAlign: 'left',
                      fontWeight: 'bold',
                      borderBottom: `2px solid ${element.borderColor || '#cbd5e1'}`,
                      width: `${col.width}px`,
                    }}
                  >
                    {col.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.isArray(rows) && rows.map((row, rowIdx) => (
                <tr key={rowIdx}>
                  {columns.map((col, colIdx) => (
                    <td
                      key={colIdx}
                      style={{
                        padding: '6px 12px',
                        borderBottom: `1px solid ${element.borderColor || '#cbd5e1'}`,
                      }}
                    >
                      {row[col.key] || ''}
                    </td>
                  ))}
                </tr>
              ))}
              {(!Array.isArray(rows) || rows.length === 0) && (
                <tr>
                  <td
                    colSpan={columns.length}
                    style={{
                      padding: '12px',
                      textAlign: 'center',
                      color: '#94a3b8',
                      fontStyle: 'italic',
                    }}
                  >
                    No data available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      );
    }

    default:
      return null;
  }
}

// Main HTML Renderer component
const HtmlRenderer = forwardRef(function HtmlRenderer({ template, data, scale = 1 }, ref) {
  if (!template) return null;

  const { canvasSize, elements } = template;

  return (
    <div
      ref={ref}
      id="html-render-output"
      style={{
        position: 'relative',
        width: `${canvasSize.width}px`,
        height: `${canvasSize.height}px`,
        background: '#ffffff',
        overflow: 'hidden',
        transform: scale !== 1 ? `scale(${scale})` : undefined,
        transformOrigin: 'top left',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      {elements.map((el) => renderElementToHTML(el, data))}
    </div>
  );
});

export default HtmlRenderer;

// Generate standalone HTML string for PDF export
export function generateHTMLString(template, data) {
  if (!template) return '';
  
  const { canvasSize, elements } = template;

  const elementHTML = elements.map((el) => {
    switch (el.type) {
      case 'text': {
        const resolvedText = resolveText(el.text, el.field, data);
        return `<div style="
          position: absolute;
          left: ${el.x}px; top: ${el.y}px;
          width: ${el.width}px; height: ${el.height}px;
          font-size: ${el.fontSize || 20}px;
          font-family: ${el.fontFamily || 'Arial'};
          font-weight: ${(el.fontStyle || '').includes('bold') ? 'bold' : 'normal'};
          font-style: ${(el.fontStyle || '').includes('italic') ? 'italic' : 'normal'};
          color: ${el.fill || '#000000'};
          text-align: ${el.align || 'left'};
          display: flex; align-items: center;
          line-height: 1.4; overflow: hidden; word-break: break-word;
          ${el.rotation ? `transform: rotate(${el.rotation}deg); transform-origin: top left;` : ''}
        "><span style="width:100%; text-align:${el.align || 'left'}">${escapeHTML(resolvedText)}</span></div>`;
      }

      case 'image': {
        const src = el.field && data?.[el.field] ? data[el.field] : el.src;
        return `<div style="
          position: absolute;
          left: ${el.x}px; top: ${el.y}px;
          width: ${el.width}px; height: ${el.height}px;
          ${el.rotation ? `transform: rotate(${el.rotation}deg); transform-origin: top left;` : ''}
        ">${src ? `<img src="${escapeAttr(src)}" style="width:100%;height:100%;object-fit:cover" />` : ''}</div>`;
      }

      case 'rect':
        return `<div style="
          position: absolute;
          left: ${el.x}px; top: ${el.y}px;
          width: ${el.width}px; height: ${el.height}px;
          background-color: ${el.fill || '#e2e8f0'};
          ${el.stroke && el.stroke !== 'none' ? `border: ${el.strokeWidth || 1}px solid ${el.stroke};` : ''}
          ${el.cornerRadius ? `border-radius: ${el.cornerRadius}px;` : ''}
          ${el.rotation ? `transform: rotate(${el.rotation}deg); transform-origin: top left;` : ''}
        "></div>`;

      case 'line':
        return `<div style="
          position: absolute;
          left: ${el.x}px; top: ${el.y}px;
          width: ${el.width}px; height: ${el.strokeWidth || 2}px;
          background-color: ${el.stroke || '#000000'};
          ${el.rotation ? `transform: rotate(${el.rotation}deg); transform-origin: top left;` : ''}
        "></div>`;

      case 'table': {
        const rows = el.field && data?.[el.field] ? data[el.field] : [];
        const cols = el.columns || [];
        let tableHTML = `<div style="
          position: absolute;
          left: ${el.x}px; top: ${el.y}px;
          width: ${el.width}px; height: auto;
          overflow: hidden;
          ${el.rotation ? `transform: rotate(${el.rotation}deg); transform-origin: top left;` : ''}
        "><table style="width:100%;border-collapse:collapse;font-size:${el.fontSize || 14}px;font-family:${el.fontFamily || 'Arial'};color:${el.fill || '#000'}">`;
        
        tableHTML += '<thead><tr>';
        cols.forEach((col) => {
          tableHTML += `<th style="background:${el.headerBg || '#334155'};color:${el.headerColor || '#fff'};padding:8px 12px;text-align:left;font-weight:bold;border-bottom:2px solid ${el.borderColor || '#cbd5e1'};width:${col.width}px">${escapeHTML(col.header)}</th>`;
        });
        tableHTML += '</tr></thead><tbody>';
        
        if (Array.isArray(rows)) {
          rows.forEach((row) => {
            tableHTML += '<tr>';
            cols.forEach((col) => {
              tableHTML += `<td style="padding:6px 12px;border-bottom:1px solid ${el.borderColor || '#cbd5e1'}">${escapeHTML(String(row[col.key] || ''))}</td>`;
            });
            tableHTML += '</tr>';
          });
        }
        
        tableHTML += '</tbody></table></div>';
        return tableHTML;
      }

      default:
        return '';
    }
  }).join('\n');

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    @page { size: ${canvasSize.width}px ${canvasSize.height}px; margin: 0; }
    body { margin: 0; padding: 0; }
  </style>
</head>
<body>
  <div style="position:relative;width:${canvasSize.width}px;height:${canvasSize.height}px;background:#ffffff;overflow:hidden;font-family:Arial,sans-serif;">
    ${elementHTML}
  </div>
</body>
</html>`;
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;');
}
