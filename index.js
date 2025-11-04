#!/usr/bin/env node

const { chromium } = require('playwright');

async function main() {
  // Parse command line arguments
  const args = process.argv.slice(2);
  
  if (args.length < 2) {
    console.error('Usage: playwrightcli <loginname> <password>');
    process.exit(1);
  }

  const loginname = args[0];
  const password = args[1];

  // Launch headless browser
  const browser = await chromium.launch({
    headless: true
  });

  try {
    const context = await browser.newContext();
    const page = await context.newPage();

    // Navigate to the web app
    await page.goto('https://devdroopbox.unliked.in');

    // Wait for the email input to be present
    await page.waitForSelector('#email');

    // Extract the placeholder attribute value
    const placeholder = await page.getAttribute('#email', 'placeholder');

    // Output to stdout
    console.log(placeholder);

  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

main();

