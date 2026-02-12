const puppeteer = require('puppeteer');
const express = require('express');
const path = require('path');

const app = express();
app.use(express.static(path.join(__dirname, 'public')));

const PORT = 3000;

// only keep links for images in gif format
function extractTenorLinks(html) {
  const regex = /https:\\u002F\\u002Fmedia\.tenor\.com[^"]*?\.gif/g;
  const matches = html.match(regex) || [];
  return matches.map(link => link.replace(/\\u002F/g, "/"));
}

// start browser
let browser;
async function initBrowser() {
  browser = await puppeteer.launch({
    headless: "new"
  });
}

// get html
app.get('/api/get', async (req, res) => {
  try {
    // get query
    const query = req.query.q;

    // new page
    const page = await browser.newPage();

    // load page
    await page.goto(`https://tenor.com/en-CA/search/${query}-gifs`, { waitUntil: 'networkidle2' });

    // get html, close page
    const html = await page.content();
    await page.close();

    // extract links and return
    const links = extractTenorLinks(html);
    res.json(links);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// init server
app.listen(PORT, async () => {
  await initBrowser();
  console.log(`Server running on http://localhost:${PORT}`);
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});