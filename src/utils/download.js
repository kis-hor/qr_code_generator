import JSZip from 'jszip';
import { saveAs } from 'file-saver';

/*
  downloadCanvasPng:
  - Accepts an HTMLCanvasElement and a filename.
  - Converts the canvas to a Blob and triggers browser download using FileSaver.
  - Browser will place the file in the user's configured Downloads folder (or prompt).
*/
export function downloadCanvasPng(canvas, filename = 'qr.png') {
  if (!canvas || typeof canvas.toBlob !== 'function') {
    console.error('Invalid canvas for download');
    return;
  }
  canvas.toBlob((blob) => {
    if (!blob) {
      console.error('Failed to create blob from canvas');
      return;
    }
    saveAs(blob, filename); // triggers browser download
  }, 'image/png');
}

/*
  downloadAllAsZip:
  - Accepts an array of objects: [{ name: 'product.png', dataUrl: 'data:image/png;base64,...' }, ...]
  - Adds each image to a JSZip instance, generates the zip, and triggers download.
  - All work is client-side; browser saves zip to Downloads (or chosen folder).
*/
export async function downloadAllAsZip(items = [], zipName = 'qrcodes.zip') {
  if (!Array.isArray(items) || items.length === 0) {
    console.warn('No items to zip');
    return;
  }

  const zip = new JSZip();

  // Convert data URLs to binary and add to zip
  items.forEach(({ name, dataUrl }) => {
    // strip header "data:image/png;base64,"
    const base64 = dataUrl.split(',')[1];
    zip.file(name, base64, { base64: true });
  });

  try {
    const content = await zip.generateAsync({ type: 'blob' });
    saveAs(content, zipName); // triggers browser download
  } catch (err) {
    console.error('Failed to create ZIP', err);
  }
}