#!/usr/bin/env node
// agent-progress: progress bars of the tasks of a plan and of each of its phases, refreshed on its own.
// Usage: node progress.mjs [--refresh SECONDS] [--panel HERDR_PANE] [--ready-file FILE] <plan.md>
// --ready-file is for launch.mjs: the app writes its pid there once it is drawn. No dependencies.
import fs from 'node:fs';
import { parseArgs } from 'node:util';
import { extract } from './extract.mjs';
import { queryAgent } from './herdr.mjs';
import { paint, render } from './render.mjs';

const DEFAULT_SECONDS = 10;
const ENTER_SCREEN = '\x1b[?1049h\x1b[?25l';
const LEAVE_SCREEN = '\x1b[?25h\x1b[?1049l';
const CLEAR = '\x1b[H\x1b[2J';
const USAGE = 'Uso: node progress.mjs [--refresh SEGUNDOS] [--panel PANEL_DE_HERDR] <plan.md>';

/** Shows the error and, in a window of its own, waits for Enter so that it can be read. */
function fail(message) {
  console.error(paint(message, 'red'));
  if (process.stdin.isTTY) {
    console.error('Pulsa Intro para cerrar.');
    process.stdin.once('data', () => process.exit(1));
    return;
  }
  process.exit(1);
}

function options() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      refresh: { type: 'string' },
      panel: { type: 'string' },
      'ready-file': { type: 'string' },
    },
  });
  if (positionals.length !== 1) throw new Error(USAGE);
  const seconds = values.refresh === undefined ? DEFAULT_SECONDS : Number(values.refresh.replace(',', '.'));
  if (!(seconds > 0 && Number.isFinite(seconds))) {
    throw new Error(`--refresh debe ser un número mayor que 0: ${values.refresh}`);
  }
  return { file: positionals[0], seconds, panel: values.panel, readyFile: values['ready-file'] };
}

/** Reads the plan and the agent; an error is kept as its message. */
async function read(file, panel) {
  try {
    const data = extract(file);
    if (panel) data.agent = await queryAgent(panel);
    return data;
  } catch (error) {
    return { error: `No se puede leer ${file}: ${error.message}` };
  }
}

/** What has to be drawn, framed to the current width of the terminal. */
function view(data, footer) {
  if (data.error) return paint(data.error, 'red');
  return render(data, { columns: process.stdout.columns ?? 80, footer });
}

async function main() {
  let settings;
  try {
    settings = options();
  } catch (error) {
    return fail(error.message);
  }
  const { file, seconds, panel, readyFile } = settings;
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) return fail(`No existe el fichero: ${file}`);

  const footer = `Se actualiza cada ${seconds} s · q para salir`;
  let data = await read(file, panel);
  let content = '';
  // Drawn again when the data changes and when the window is resized, so the frame fits.
  const draw = () => {
    content = view(data, footer);
    process.stdout.write(`${CLEAR}${content}\n`);
  };

  process.stdout.write(ENTER_SCREEN);
  draw();
  // Only ready when it is drawn on a terminal: otherwise nobody sees it and launch.mjs must say so.
  if (readyFile && process.stdout.isTTY) fs.writeFileSync(readyFile, String(process.pid));

  const timer = setInterval(async () => {
    data = await read(file, panel);
    draw();
  }, seconds * 1000);
  process.stdout.on('resize', draw);

  // When it closes it leaves written on the terminal what was last on screen.
  const quit = () => {
    clearInterval(timer);
    process.stdout.write(`${LEAVE_SCREEN}${content}\n`);
    process.exit(0);
  };
  process.on('SIGINT', quit);
  process.on('SIGTERM', quit);
  if (process.stdin.isTTY) {
    // Raw mode: keys arrive without Enter and without being echoed, also on Windows.
    process.stdin.setRawMode(true);
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (keys) => {
      if (keys.toLowerCase().includes('q') || keys.includes('\u0003')) quit();
    });
  }
}

main();
