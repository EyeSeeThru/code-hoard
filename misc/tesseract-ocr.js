// Browser-based OCR using Tesseract.js
// Extracts text from images in the browser
// Dependencies: tesseract.js from CDN

async function ocrImage(imageSource) {
  const worker = await Tesseract.createWorker('eng');
  
  const result = await worker.recognize(imageSource);
  
  await worker.terminate();
  
  return result.data.text;
}

// Process multiple images
async function ocrImages(imageSources) {
  const worker = await Tesseract.createWorker('eng');
  const results = [];
  
  for (const src of imageSources) {
    const result = await worker.recognize(src);
    results.push({
      source: src,
      text: result.data.text,
      confidence: result.data.confidence
    });
  }
  
  await worker.terminate();
  return results;
}

// CLI version (Node.js)
/*
const Tesseract = require('tesseract.js');
const fs = require('fs');

async function main() {
  const imagePath = process.argv[2];
  const result = await Tesseract.recognize(imagePath, 'eng');
  console.log(result.data.text);
}

main();
*/
