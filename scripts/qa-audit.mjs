#!/usr/bin/env node
/**
 * Headless Chrome CDP QA Auditor for local Next.js showcase.
 * Checks overflow, broken images, console errors, standalone title/favicon/theme-color,
 * dead href="#" links, landmarks, and captures hero + mid-page scrolled screenshots.
 *
 * Usage:
 *   node scripts/qa-audit.mjs [--reduced-motion] / /dentist /gym
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9222 + Math.floor(Math.random() * 500);
const BASE_URL = process.env.QA_BASE_URL || 'http://localhost:3000';
const SCREENSHOT_DIR = path.resolve('.planning/screenshots');

const args = process.argv.slice(2);
const reducedMotion = args.includes('--reduced-motion');
const routes = args.filter((a) => !a.startsWith('--'));
if (routes.length === 0) {
  console.error('Usage: node scripts/qa-audit.mjs [--reduced-motion] /route1 /route2 ...');
  process.exit(1);
}

fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'chrome-qa-'));

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitForDevTools(port, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (res.ok) return await res.json();
    } catch {}
    await sleep(250);
  }
  throw new Error(`Chrome DevTools did not start on port ${port}`);
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.listeners = new Map();
  }
  async connect() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data.toString());
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method && this.listeners.has(msg.method)) {
        for (const fn of this.listeners.get(msg.method)) fn(msg.params);
      }
    });
  }
  on(method, fn) {
    if (!this.listeners.has(method)) this.listeners.set(method, []);
    this.listeners.get(method).push(fn);
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  close() {
    try {
      this.ws.close();
    } catch {}
  }
}

const chrome = spawn(
  CHROME_PATH,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${userDataDir}`,
    'about:blank',
  ],
  { stdio: 'ignore' },
);

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile', width: 390, height: 844 },
];

const results = [];
let hasFailure = false;

try {
  await waitForDevTools(PORT);
  const targets = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
  const pageTarget = targets.find((t) => t.type === 'page');
  if (!pageTarget?.webSocketDebuggerUrl) throw new Error('No page target found');

  const cdp = new CDPClient(pageTarget.webSocketDebuggerUrl);
  await cdp.connect();
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Console.enable');
  await cdp.send('Network.enable');

  if (reducedMotion) {
    await cdp.send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
    });
  }

  let currentErrors = [];
  cdp.on('Runtime.exceptionThrown', (p) => {
    currentErrors.push(p.exceptionDetails?.text || 'Uncaught exception');
  });
  cdp.on('Console.messageAdded', (p) => {
    if (p.message?.level === 'error') currentErrors.push(p.message.text);
  });

  for (const route of routes) {
    const slug = route === '/' ? 'hub' : route.replace(/^\//, '').replace(/\//g, '_');
    const expectedFavicon =
      route === '/'
        ? '/favicons/hub.svg'
        : `/favicons/${route.split('/').filter(Boolean)[0]}.svg`;
    const routeReport = { route, viewports: {}, reducedMotion };

    for (const vp of VIEWPORTS) {
      currentErrors = [];
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.width < 768,
      });

      const loadPromise = new Promise((resolve) => {
        const list = cdp.listeners.get('Page.loadEventFired') || [];
        const timer = setTimeout(() => {
          const idx = list.indexOf(handler);
          if (idx !== -1) list.splice(idx, 1);
          resolve();
        }, 12000);
        const handler = () => {
          clearTimeout(timer);
          const idx = list.indexOf(handler);
          if (idx !== -1) list.splice(idx, 1);
          resolve();
        };
        cdp.on('Page.loadEventFired', handler);
      });

      await cdp.send('Page.navigate', { url: `${BASE_URL}${route}` });
      await loadPromise;
      await sleep(1000);

      const auditEval = await cdp.send('Runtime.evaluate', {
        returnByValue: true,
        expression: `(() => {
          const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
          const scrollW = document.documentElement.scrollWidth;
          const innerW = window.innerWidth;
          const imgs = Array.from(document.querySelectorAll('img'));
          const brokenImgs = imgs.filter(img => img.complete && img.naturalWidth === 0).map(i => i.getAttribute('src'));
          const h1Count = document.querySelectorAll('h1').length;
          const hasHeader = !!document.querySelector('header');
          const hasMain = !!document.querySelector('main');
          const hasFooter = !!document.querySelector('footer');
          const deadHashLinks = document.querySelectorAll('a[href="#"]').length;
          const iconEl = document.querySelector('link[rel="icon"]');
          const faviconHref = iconEl ? iconEl.getAttribute('href') : null;
          const themeMeta = document.querySelector('meta[name="theme-color"]');
          const themeColor = themeMeta ? themeMeta.getAttribute('content') : null;
          const robotsMeta = document.querySelector('meta[name="robots"]');
          const robots = robotsMeta ? robotsMeta.getAttribute('content') || '' : '';
          const reducedMatch = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          return {
            overflow, scrollW, innerW, imgCount: imgs.length, brokenImgs,
            h1Count, hasHeader, hasMain, hasFooter, deadHashLinks,
            faviconHref, themeColor, robots, reducedMatch, title: document.title
          };
        })()`,
      });

      const metrics = auditEval.result?.value || {};
      const shotPath = path.join(SCREENSHOT_DIR, `${slug}-${vp.width}.png`);
      let scrollShotPath;
      if (vp.width === 1440 || vp.width === 390) {
        const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(shotPath, Buffer.from(shot.data, 'base64'));
      }
      if (vp.width === 1440) {
        await cdp.send('Runtime.evaluate', {
          expression: 'window.scrollTo(0, Math.round(window.innerHeight * 1.15));',
        });
        await sleep(650);
        scrollShotPath = path.join(SCREENSHOT_DIR, `${slug}-scroll-1440.png`);
        const scrollShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(scrollShotPath, Buffer.from(scrollShot.data, 'base64'));
      }

      const titleLeaked = route !== '/' && String(metrics.title || '').includes('Website Samples');
      const faviconOk = String(metrics.faviconHref || '').endsWith(expectedFavicon);
      const robotsStr = String(metrics.robots || '').toLowerCase();
      const robotsOk =
        route === '/'
          ? robotsStr.includes('index') && !robotsStr.includes('noindex')
          : robotsStr.includes('noindex');

      const ok =
        !metrics.overflow &&
        (metrics.brokenImgs?.length || 0) === 0 &&
        currentErrors.length === 0 &&
        metrics.h1Count === 1 &&
        metrics.hasMain &&
        metrics.deadHashLinks === 0 &&
        !titleLeaked &&
        faviconOk &&
        robotsOk;

      if (!ok) hasFailure = true;

      routeReport.viewports[vp.name] = {
        ...metrics,
        titleLeaked,
        faviconOk,
        robotsOk,
        consoleErrors: currentErrors,
        ok,
        screenshot: vp.width === 1440 || vp.width === 390 ? shotPath : undefined,
        scrollScreenshot: scrollShotPath,
      };
    }

    results.push(routeReport);
  }

  cdp.close();
} finally {
  chrome.kill();
  try {
    fs.rmSync(userDataDir, { recursive: true, force: true });
  } catch {}
}

console.log(JSON.stringify({ hasFailure, results }, null, 2));
process.exit(hasFailure ? 1 : 0);
