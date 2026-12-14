import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

// Renders the invoice sheet as it actually looks on screen, then lays that image
// onto A4 and spills onto further pages if the job list runs long.
export default async function downloadInvoicePdf(el, filename) {
  if (!el) throw new Error('There is no invoice on screen to save.');

  // The sheet on screen is scaled down to fit a phone, but the PDF must be the
  // real thing, so the capture is pinned to the element's own un-scaled size.
  const canvas = await html2canvas(el, {
    scale: 2,
    backgroundColor: '#ffffff',
    useCORS: true,
    logging: false,
    width: el.scrollWidth,
    height: el.scrollHeight,
    windowWidth: el.scrollWidth,
  });

  const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 10;
  const width = pageWidth - margin * 2;
  const height = (canvas.height * width) / canvas.width;
  const image = canvas.toDataURL('image/jpeg', 0.95);
  const usable = pageHeight - margin * 2;

  let remaining = height;
  let y = margin;
  pdf.addImage(image, 'JPEG', margin, y, width, height);
  remaining -= usable;

  while (remaining > 0) {
    pdf.addPage();
    y = margin - (height - remaining);
    pdf.addImage(image, 'JPEG', margin, y, width, height);
    remaining -= usable;
  }

  pdf.save(filename);
}