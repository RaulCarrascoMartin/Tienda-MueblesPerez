// Saves a PNG of a local HTML file using the Chrome or Edge already installed.
// Usage: node capture.mjs <input.html> <output.png> [width] [height]
// Needs Node 22 or later (built-in WebSocket). The PNG covers the whole page.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const TIMEOUT_MS = 30_000;

function fail(message) {
  console.error(message);
  process.exit(1);
}

const [input, output, widthText = '1440', heightText = '900'] = process.argv.slice(2);
const width = Number(widthText);
const height = Number(heightText);
if (!input || !output || !(width > 0) || !(height > 0)) {
  fail('Uso: node capture.mjs <entrada.html> <salida.png> [ancho] [alto]');
}
if (!existsSync(input)) fail(`No existe: ${input}`);
if (typeof WebSocket === 'undefined') fail('Hace falta Node 22 o posterior.');

const browserPath = [
  process.env.CHROME_PATH,
  ...[process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA]
    .filter(Boolean)
    .flatMap((base) => [
      join(base, 'Google/Chrome/Application/chrome.exe'),
      join(base, 'Microsoft/Edge/Application/msedge.exe'),
    ]),
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/snap/bin/chromium',
].find((path) => path && existsSync(path));
if (!browserPath) fail('No encuentro Chrome ni Edge. Indica su ruta en la variable CHROME_PATH.');

const profile = mkdtempSync(join(tmpdir(), 'mockup-'));
const browser = spawn(
  browserPath,
  ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
    '--no-first-run', '--hide-scrollbars', 'about:blank'],
  { stdio: ['ignore', 'ignore', 'pipe'] },
);

function browserAddress() {
  return new Promise((resolveAddress, reject) => {
    let log = '';
    browser.on('error', reject);
    browser.on('exit', () => reject(new Error('El navegador se ha cerrado al arrancar.')));
    browser.stderr.on('data', (chunk) => {
      log += chunk;
      const match = log.match(/DevTools listening on (ws:\/\/\S+)/);
      if (match) resolveAddress(match[1]);
    });
  });
}

async function connect(address) {
  const socket = new WebSocket(address);
  await new Promise((open, reject) => {
    socket.onopen = open;
    socket.onerror = () => reject(new Error('No se puede conectar con el navegador.'));
  });
  const pending = new Map();
  const listeners = new Map();
  let lastId = 0;
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (message.id) {
      const { done, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message));
      else done(message.result);
    } else {
      listeners.get(message.method)?.();
    }
  };
  return {
    send: (method, params = {}, sessionId) =>
      new Promise((done, reject) => {
        const id = ++lastId;
        pending.set(id, { done, reject });
        socket.send(JSON.stringify({ id, method, params, sessionId }));
      }),
    once: (method) => new Promise((done) => listeners.set(method, done)),
  };
}

async function capture() {
  const { send, once } = await connect(await browserAddress());
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const page = (method, params) => send(method, params, sessionId);

  await page('Page.enable');
  await page('Emulation.setDeviceMetricsOverride', {
    width, height, deviceScaleFactor: 1, mobile: width < 600,
  });
  const loaded = once('Page.loadEventFired');
  await page('Page.navigate', { url: pathToFileURL(resolve(input)).href });
  await loaded;
  await page('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => true)', awaitPromise: true });

  const { cssContentSize } = await page('Page.getLayoutMetrics');
  const { data } = await page('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: true,
    clip: { x: 0, y: 0, width, height: Math.max(height, Math.ceil(cssContentSize.height)), scale: 1 },
  });
  mkdirSync(dirname(resolve(output)), { recursive: true });
  writeFileSync(output, Buffer.from(data, 'base64'));
  console.log(`Foto guardada: ${resolve(output)}`);
  if (cssContentSize.width > width) {
    console.log(`Aviso: la página mide ${cssContentSize.width} px de ancho y se sale de los ${width} px.`);
  }
  await send('Browser.close').catch(() => {});
}

let timer;
try {
  await Promise.race([
    capture(),
    new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error('El navegador no responde.')), TIMEOUT_MS);
    }),
  ]);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  clearTimeout(timer);
  if (browser.exitCode === null) {
    const closed = new Promise((done) => browser.once('exit', done));
    browser.kill();
    await closed;
  }
  try {
    rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  } catch {
    // Windows can keep the temporary profile locked for a moment; it is harmless.
  }
}
