const fs = require('fs');
const path = require('path');
const http = require('http');

// All site routes to pre-render
const routes = [
  '/',
  '/research-home',
  '/thesis-home',
  '/conference-home',
  '/conference-list',
  '/plan-scientific-page',
  '/workshop',
  '/products',
  '/services',
  '/achievements',
  '/upcoming-conference',
  '/thesis-career-page',
  '/conference-proceding',
  '/conference-papers',
  '/conference-award',
  '/webinar',
  '/past-conference',
  '/sponsor',
  '/conference-list',
  '/faq',
  '/conference-gallery',
  '/thesis-tools'
];

function serveStatic(buildDir, port) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let filePath = path.join(buildDir, req.url === '/' ? 'index.html' : req.url);

      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        const potentialHtml = path.join(filePath, 'index.html');
        if (fs.existsSync(potentialHtml)) {
          filePath = potentialHtml;
        } else {
          filePath = path.join(buildDir, 'index.html');
        }
      }

      const ext = path.extname(filePath);
      const contentTypes = {
        '.html': 'text/html',
        '.js': 'application/javascript',
        '.css': 'text/css',
        '.json': 'application/json',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.jpeg': 'image/jpeg',
        '.ico': 'image/x-icon',
        '.svg': 'image/svg+xml'
      };

      const contentType = contentTypes[ext] || 'application/octet-stream';

      fs.readFile(filePath, (err, content) => {
        if (err) {
          res.writeHead(500);
          res.end('Server Error');
        } else {
          res.writeHead(200, { 'Content-Type': contentType });
          res.end(content, 'utf-8');
        }
      });
    });

    server.listen(port, () => {
      console.log(`Prerender server running on http://localhost:${port}`);
      resolve(server);
    });
  });
}

async function prerender() {
  let puppeteer;
  try {
    puppeteer = require('puppeteer');
  } catch (err) {
    console.error('Puppeteer not found. Please install puppeteer or run npm install.');
    process.exit(1);
  }

  const buildDir = path.resolve(__dirname, '../build');

  if (!fs.existsSync(buildDir)) {
    console.error('Build directory does not exist. Run "npm run build" first.');
    process.exit(1);
  }

  const PORT = 45678;
  const server = await serveStatic(buildDir, PORT);

  console.log('Launching headless browser for Static Site Generation (SSG)...');
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  for (const route of routes) {
    console.log(`Pre-rendering route: ${route}`);
    const page = await browser.newPage();

    try {
      await page.goto(`http://localhost:${PORT}${route}`, {
        waitUntil: 'networkidle0',
        timeout: 30000
      });

      // Wait a brief moment for react-helmet-async head tags to update
      await page.evaluate(() => new Promise((resolve) => setTimeout(resolve, 500)));

      // De-duplicate <head>: react-helmet-async appends its own tags (marked
      // data-rh="true") without removing the static fallback tags from
      // index.html. Left as-is the prerendered HTML ships two <title> tags,
      // two rel="canonical" links, duplicate og:/twitter: meta, etc. Drop the
      // static copy whenever Helmet emitted a managed equivalent.
      await page.evaluate(() => {
        const head = document.head;
        const keyOf = (el) => {
          if (!el.tagName) return null;
          const tag = el.tagName.toLowerCase();
          if (tag === 'title') return 'title';
          if (tag === 'link' && el.getAttribute('rel')) return `link:${el.getAttribute('rel')}`;
          if (tag === 'meta') {
            if (el.getAttribute('name')) return `meta:name:${el.getAttribute('name')}`;
            if (el.getAttribute('property')) return `meta:property:${el.getAttribute('property')}`;
          }
          if (tag === 'script' && el.getAttribute('type') === 'application/ld+json') return 'script:ld+json';
          return null;
        };
        const managed = new Set(
          [...head.querySelectorAll('[data-rh="true"]')].map(keyOf).filter(Boolean)
        );
        [...head.children].forEach((el) => {
          if (el.getAttribute && el.getAttribute('data-rh') === 'true') return;
          const k = keyOf(el);
          if (k && managed.has(k)) head.removeChild(el);
        });

        // Clean up dynamic widgets before saving static HTML snapshot so live domain initializes widget.js cleanly
        document.querySelectorAll('.sk-ww-google-reviews').forEach((el) => {
          el.innerHTML = '';
        });
        document.querySelectorAll('script[src*="sociablekit"]').forEach((el) => {
          el.remove();
        });
      });

      const html = await page.content();

      const routePath = route === '/' ? '' : route;
      const outputDir = path.join(buildDir, routePath);

      if (route !== '/' && !fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }

      const outputFile = route === '/' ? path.join(buildDir, 'index.html') : path.join(outputDir, 'index.html');
      fs.writeFileSync(outputFile, html, 'utf-8');
      console.log(`Saved pre-rendered HTML to ${outputFile}`);
    } catch (routeErr) {
      console.error(`Failed to pre-render ${route}:`, routeErr.message);
    } finally {
      await page.close();
    }
  }

  await browser.close();
  server.close();
  console.log('SSG / Pre-rendering completed successfully!');
}

prerender().catch((err) => {
  console.error('Error during prerendering:', err);
  process.exit(1);
});
