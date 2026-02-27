// PDF to Images using PDF.js
// Renders each page of a PDF to a canvas and exports as data URL
// Dependencies: pdf.js from CDN

const pdfjsLib = require('pdfjs-dist/legacy/build/pdf.js');

async function pdfToImages(pdfPath, options = {}) {
  const scale = options.scale || 1.5;
  const images = [];
  
  const pdf = await pdfjsLib.getDocument(pdfPath).promise;
  
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale });
    
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    canvas.height = viewport.height;
    canvas.width = viewport.width;
    
    await page.render({
      canvasContext: context,
      viewport: viewport
    }).promise;
    
    images.push({
      page: i,
      dataUrl: canvas.toDataURL('image/jpeg', 0.85)
    });
  }
  
  return images;
}

// Browser version (CDN-based)
/*
<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
<script>
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
</script>
*/
