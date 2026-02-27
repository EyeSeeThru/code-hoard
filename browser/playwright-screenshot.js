// Browser screenshot utility using Playwright
// Usage: npx playwright screenshot <url> output.png

const { chromium } = require('playwright');

async function screenshot(url, outputPath, options = {}) {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  await page.goto(url, { waitUntil: 'networkidle' });
  
  await page.screenshot({ 
    path: outputPath, 
    fullPage: options.fullPage || false 
  });
  
  await browser.close();
  console.log(`Screenshot saved to ${outputPath}`);
}

// Export for use as module
module.exports = { screenshot };

// CLI usage
if (require.main === module) {
  const url = process.argv[2];
  const output = process.argv[3] || 'screenshot.png';
  screenshot(url, output).catch(console.error);
}
