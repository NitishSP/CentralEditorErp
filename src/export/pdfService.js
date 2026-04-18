import html2pdf from 'html2pdf.js';
import { generateHTMLString } from '../renderer/HtmlRenderer';

// Export as PDF using html2pdf (frontend-only approach)
export async function exportToPDF(template, data, options = {}) {
  const {
    filename = 'document.pdf',
    margin = 0,
    quality = 2,
  } = options;

  // Generate the HTML string
  const htmlString = generateHTMLString(template, data);

  // Create a temporary container
  const container = document.createElement('div');
  container.innerHTML = htmlString;
  container.style.position = 'fixed';
  container.style.left = '-9999px';
  container.style.top = '-9999px';
  document.body.appendChild(container);

  const element = container.querySelector('div');

  const { width, height } = template.canvasSize;

  // Determine orientation and page size
  const isLandscape = width > height;
  const orientation = isLandscape ? 'landscape' : 'portrait';

  try {
    await html2pdf()
      .set({
        margin,
        filename,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
          scale: quality,
          useCORS: true,
          width,
          height,
          windowWidth: width,
          windowHeight: height,
        },
        jsPDF: {
          unit: 'px',
          format: [width, height],
          orientation,
          hotfixes: ['px_scaling'],
        },
      })
      .from(element)
      .save();
  } finally {
    document.body.removeChild(container);
  }
}

// Export as printable HTML (opens in new window)
export function exportToPrint(template, data) {
  const htmlString = generateHTMLString(template, data);
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Popup blocked. Please allow popups for this site.');
    return;
  }
  printWindow.document.write(htmlString);
  printWindow.document.close();
  printWindow.onload = () => {
    printWindow.print();
  };
}
