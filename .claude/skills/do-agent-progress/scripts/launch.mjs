#!/usr/bin/env node
// Opens agent-progress (progress.mjs) in a new terminal window, on Windows, macOS or Linux.
// Usage: node launch.mjs [--herdr] <plan.md> [arguments of the app]
//   Without --herdr: new window; if the agent runs in herdr, it watches its pane.
//   --herdr:         herdr pane under the agent, without the notice (herdr already shows it) and keeping the focus.
//   The remaining arguments go to the app as they are (--refresh 2, for example).
// It does not close the ones opened before. No dependencies.
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mainPlan } from './extract.mjs';

const APP = path.join(path.dirname(fileURLToPath(import.meta.url)), 'progress.mjs');
const WAIT_MS = 10000;
const ALIVE_MS = 1000;

function fail(message) {
  console.error(message);
  process.exit(1);
}

function exists(command) {
  const finder = process.platform === 'win32' ? 'where' : 'which';
  return spawnSync(finder, [command], { stdio: 'ignore' }).status === 0;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Quotes for a POSIX shell. */
function shellQuote(value) {
  return `'${value.replaceAll("'", "'\\''")}'`;
}

/** A command line that cmd, PowerShell and POSIX shells understand. */
function commandLine(args) {
  const quote = process.platform === 'win32' ? (value) => `"${value}"` : shellQuote;
  return ['node', ...args.map(quote)].join(' ');
}

function readArguments() {
  const args = process.argv.slice(2);
  const inHerdr = args[0] === '--herdr';
  if (inHerdr) args.shift();
  const [file, ...extra] = args;
  if (!file || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    fail(`Uso: node launch.mjs [--herdr] <plan.md> [argumentos de la app] (no existe: ${file ?? ''})`);
  }
  return { inHerdr, plan: mainPlan(file), extra };
}

function openInHerdrPane(plan, extra, byHand) {
  if (!exists('herdr') || !process.env.HERDR_PANE_ID) fail(`Este agente no está en herdr. ${byHand}`);
  const herdr = (...args) => execFileSync('herdr', args, { encoding: 'utf8' });
  let pane;
  try {
    const split = herdr('pane', 'split', process.env.HERDR_PANE_ID, '--direction', 'down', '--ratio', '0.7',
      '--cwd', path.dirname(plan), '--no-focus');
    pane = JSON.parse(split).result.pane.pane_id;
  } catch (error) {
    fail(`No se pudo dividir el panel de herdr: ${error.message}`);
  }
  herdr('pane', 'rename', pane, 'agent-progress');
  herdr('pane', 'run', pane, commandLine([APP, plan, ...extra]));
  try {
    herdr('pane', 'wait-output', pane, '--match', 'q para salir', '--timeout', String(WAIT_MS));
  } catch {
    try {
      console.error(herdr('pane', 'read', pane));
    } catch {
      // Nothing to show.
    }
    fail(`agent-progress no ha arrancado en el panel ${pane}`);
  }
  console.log(`agent-progress abierto en el panel ${pane} de herdr: ${plan}`);
}

/** Starts the app in a new window of the terminal of each system. False if it cannot. */
function openWindow(appArgs, herdrEnv) {
  const detached = { detached: true, stdio: 'ignore' };
  if (process.platform === 'win32') {
    // With Windows Terminal as default terminal, a plain console stays hidden behind the open
    // Windows Terminal window: wt -w new opens a window of its own.
    if (exists('wt.exe')) {
      spawn('wt.exe', ['-w', 'new', 'new-tab', '--title', 'agent-progress', process.execPath, APP, ...appArgs], detached).unref();
      return true;
    }
    // Without it, a PowerShell window of its own (Start-Process gives it a real console). The
    // command goes encoded so that paths with spaces or quotes need no further quoting.
    const psQuote = (value) => `'${value.replaceAll("'", "''")}'`;
    const command = `& ${[process.execPath, APP, ...appArgs].map(psQuote).join(' ')}`;
    const encoded = Buffer.from(command, 'utf16le').toString('base64');
    const result = spawnSync('powershell.exe', ['-NoProfile', '-Command',
      `Start-Process powershell.exe -ArgumentList '-NoProfile','-EncodedCommand','${encoded}'`], { stdio: 'ignore' });
    return result.status === 0;
  }
  // Terminal and some Linux terminals reuse a process already open and do not inherit this
  // environment: what the app needs to talk to herdr goes in the command.
  const env = Object.entries(herdrEnv).map(([key, value]) => `${key}=${value}`);
  const command = [...(env.length ? ['env', ...env] : []), 'node', APP, ...appArgs];
  if (process.platform === 'darwin') {
    const script = command.map(shellQuote).join(' ').replaceAll('\\', '\\\\').replaceAll('"', '\\"');
    const result = spawnSync('osascript', ['-e', 'tell application "Terminal"', '-e', `do script "${script}"`,
      '-e', 'activate', '-e', 'end tell'], { stdio: 'ignore' });
    return result.status === 0;
  }
  if (!exists('x-terminal-emulator') || !(process.env.DISPLAY || process.env.WAYLAND_DISPLAY)) return false;
  spawn('x-terminal-emulator', ['-T', 'agent-progress', '-e', ...command], detached).unref();
  return true;
}

/** It has started if it writes its pid in the ready file and is still alive a moment later. */
async function started(readyFile) {
  for (let waited = 0; waited < WAIT_MS; waited += 500) {
    await sleep(500);
    if (!fs.existsSync(readyFile)) continue;
    const pid = Number(fs.readFileSync(readyFile, 'utf8'));
    await sleep(ALIVE_MS);
    try {
      process.kill(pid, 0);
      return true;
    } catch {
      return false;
    }
  }
  return false;
}

async function main() {
  const { inHerdr, plan, extra } = readArguments();
  const byHand = `En una terminal: ${commandLine([APP, plan, ...extra])}`;
  if (inHerdr) return openInHerdrPane(plan, extra, byHand);

  const pane = process.env.HERDR_PANE_ID;
  const herdrEnv = {};
  for (const key of ['HERDR_SOCKET_PATH', 'HERDR_BIN_PATH']) {
    if (pane && process.env[key]) herdrEnv[key] = process.env[key];
  }
  const readyFile = path.join(os.tmpdir(), `agent-progress-${process.pid}-${Date.now()}.pid`);
  const appArgs = [...(pane ? ['--panel', pane] : []), '--ready-file', readyFile, plan, ...extra];

  const opened = openWindow(appArgs, herdrEnv) && (await started(readyFile));
  fs.rmSync(readyFile, { force: true });
  if (!opened) fail(`agent-progress no ha arrancado en una ventana nueva. ${byHand}`);
  console.log(`agent-progress abierto en una ventana nueva${pane ? `, vigilando a ${pane}` : ''}: ${plan}`);
}

main();
