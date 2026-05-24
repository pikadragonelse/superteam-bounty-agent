const puppeteer = require('puppeteer');
const { PuppeteerScreenRecorder } = require('puppeteer-screen-recorder');

(async () => {
  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    headless: 'new',
    defaultViewport: { width: 1280, height: 720 },
  });
  const page = await browser.newPage();
  
  const recorder = new PuppeteerScreenRecorder(page);
  await recorder.start('./demo-video.mp4');
  console.log('Started recording...');

  console.log('Navigating to localhost:3000...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });

  // Wait a moment for page to settle
  await new Promise(r => setTimeout(r, 2000));

  console.log('Typing command...');
  // Find textarea and type
  await page.type('textarea', 'Analyze market sentiment from Ace Data Cloud and execute an automated 0.005 USDC transaction via Synapse Agent Protocol...', { delay: 30 });

  // Wait a moment
  await new Promise(r => setTimeout(r, 1000));

  console.log('Clicking Execute button...');
  // Find the button (it has text 'Execute Autonomous Task')
  const [button] = await page.$x("//button[contains(., 'Execute Autonomous Task')]");
  if (button) {
    await button.click();
  } else {
    console.log('Could not find Execute button');
  }

  console.log('Waiting for execution to finish (15 seconds)...');
  await new Promise(r => setTimeout(r, 15000));

  console.log('Stopping recording...');
  await recorder.stop();
  await browser.close();
  
  console.log('Demo video saved as demo-video.mp4!');
})();
