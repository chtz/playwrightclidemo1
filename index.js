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

    // Wait for the login form to be present
    await page.waitForSelector('#email');
    await page.waitForSelector('#password');

    // Fill in the login form
    await page.fill('#email', loginname);
    await page.fill('#password', password);

    // Click the login button and wait for navigation or error
    await page.click('button:has-text("Login")');

    // Wait for either navigation (success) or error message (failure)
    // Timeout after 2 seconds
    try {
      await Promise.race([
        page.waitForURL(/\/welcome/, { timeout: 2000 }),
        page.waitForSelector('[role="alert"]:has-text("invalid email or password")', { timeout: 2000 })
      ]);
    } catch (error) {
      // Timeout occurred - neither navigation nor error message appeared
      console.log('login failed (timeout)');
      process.exit(0);
    }

    // Check if login was successful by checking the URL
    if (page.url().includes('/welcome')) {
      // Login successful - extract the first h2 element text
      const h2Text = await page.locator('h2').first().textContent();
      console.log(h2Text);
    } else {
      // Login failed - error message appeared
      console.log('login failed');
    }

  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

main();

