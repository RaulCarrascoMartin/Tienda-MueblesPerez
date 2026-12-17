#!/usr/bin/env node
// Finds the plans in agents_plans/ for do-planificar and do-planificar-aplicar.
// Run without arguments to see the usage. No dependencies.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const PLANS_DIR = 'agents_plans';
// yyyymmdd-hhmmss-n-slug: n is the issue number, or 0 for a general plan.
export const PROJECT_NAME = '\\d{8}-\\d{6}-\\d+-[a-z0-9]+(?:-[a-z0-9]+)*';

const PROJECT = new RegExp(`^${PROJECT_NAME}$`);
const PART = /^(.+)-\d{3}\.md$/;
const ISSUE_BRANCH = /^[a-z0-9]+(?:-[a-z0-9]+)*-(\d+)$/;
const URL_SCHEME = /^[A-Za-z][A-Za-z0-9+.-]+:/;
export const TASK = /^\s*[-*]\s+\[(\s*|x|X|✅|❌)\]\s+(.*)$/u;

const STATE_LABELS = { pending: 'pendiente', done: 'hecha', failed: 'fallida' };

const USAGE = `Uso, desde la raíz del worktree:
  plans.mjs leaves [carpeta]              planes que ningún otro nombra en su sources, del más reciente al más antiguo
  plans.mjs chain <plan.md>               el plan y sus antecesores, del primero al pedido, cada uno con sus partes
  plans.mjs tasks <plan.md>               tareas del plan y de sus partes, con su estado
  plans.mjs new <slug> <issue|general>    ruta de la carpeta de un proyecto nuevo`;

function fail(message) {
  console.error(message);
  process.exit(1);
}

function git(args, cwd) {
  return execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
}

/**
 * Real path of a file that may not exist yet. macOS reaches the same folder through
 * links (/tmp, /var) and, like Windows, ignores upper and lower case.
 */
export function realPath(file) {
  const absolute = path.resolve(file);
  if (fs.existsSync(absolute)) return fs.realpathSync.native(absolute);
  const parent = path.dirname(absolute);
  return parent === absolute ? absolute : path.join(realPath(parent), path.basename(absolute));
}

export function repositoryRoot(cwd = process.cwd()) {
  return realPath(git(['rev-parse', '--show-toplevel'], cwd));
}

/** Issue number of a <slug>-<N> branch, or null when it is not an issue branch. */
export function issueNumber(branch) {
  const match = ISSUE_BRANCH.exec(branch ?? '');
  return match ? Number(match[1]) : null;
}

/** Every worktree of the repository, with its branch. */
export function worktrees(cwd) {
  return git(['worktree', 'list', '--porcelain'], cwd)
    .split(/\r?\n\r?\n/)
    .map((block) => ({
      root: /^worktree (.+)$/m.exec(block)?.[1],
      branch: /^branch refs\/heads\/(.+)$/m.exec(block)?.[1] ?? null,
    }))
    .filter((worktree) => worktree.root)
    .map((worktree) => ({ ...worktree, root: realPath(worktree.root) }));
}

function readLines(file) {
  return fs.readFileSync(file, 'utf8').replace(/^﻿/, '').split(/\r?\n/);
}

function unquote(value) {
  return value.trim().replace(/^(["'])(.*)\1$/, '$2');
}

/** Description, sources and title of a plan. */
export function readPlan(file) {
  const lines = readLines(file);
  const plan = { description: '', sources: [], title: path.basename(file, '.md') };
  let bodyStart = 0;
  if (lines[0]?.trim() === '---') {
    const end = lines.findIndex((line, index) => index > 0 && line.trim() === '---');
    bodyStart = end + 1;
    let key = null;
    for (const line of lines.slice(1, end === -1 ? undefined : end)) {
      const field = /^([A-Za-z_][\w-]*)\s*:\s*(.*)$/.exec(line);
      const resource = /^\s*(?:-\s*)?resource\s*:\s*(.+)$/.exec(line);
      if (field) {
        key = field[1];
        if (key === 'description') plan.description = unquote(field[2]);
      } else if (key === 'sources' && resource) {
        plan.sources.push(unquote(resource[1]));
      }
    }
  }
  const heading = lines.slice(bodyStart).find((line) => /^#\s+\S/.test(line));
  if (heading) plan.title = heading.replace(/^#\s+/, '').trim();
  return plan;
}

/** Absolute paths named in the sources of a plan. URLs are not followed. */
function sourcePaths(file, root) {
  return readPlan(file)
    .sources.filter((source) => !URL_SCHEME.test(source))
    .map((source) =>
      source.startsWith('/') ? path.join(root, source) : path.resolve(path.dirname(file), source),
    );
}

function markdownFiles(folder) {
  return fs
    .readdirSync(folder, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
    .map((entry) => path.join(folder, entry.name))
    .sort();
}

/** A part is named after a plan of its own folder: tareas-001.md next to tareas.md. */
export function isPart(file) {
  const match = PART.exec(path.basename(file));
  return Boolean(match) && fs.existsSync(path.join(path.dirname(file), `${match[1]}.md`));
}

export function partsOf(file) {
  const base = path.basename(file, '.md');
  return markdownFiles(path.dirname(file)).filter(
    (candidate) => PART.exec(path.basename(candidate))?.[1] === base,
  );
}

/** Last change: the commit date, or the file date if it has uncommitted changes. */
function modifiedAt(file, root) {
  const dirty = git(['status', '--porcelain', '--', file], root) !== '';
  const committed = dirty ? '' : git(['log', '-1', '--format=%ct', '--', file], root);
  return committed ? Number(committed) * 1000 : fs.statSync(file).mtimeMs;
}

function relative(file, root) {
  return path.relative(root, file).replaceAll('\\', '/');
}

function formatDate(time) {
  const date = new Date(time);
  const pad = (value) => String(value).padStart(2, '0');
  return {
    display: `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`,
    folder: `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`,
  };
}

function printPlan(file, root) {
  const { title, description } = readPlan(file);
  console.log([relative(file, root), formatDate(modifiedAt(file, root)).display, title, description].join('\t'));
}

function leaves(folder, root) {
  const target = realPath(folder ?? path.join(root, PLANS_DIR));
  if (!fs.existsSync(target)) {
    if (folder) fail(`No existe la carpeta ${folder}`);
    return;
  }
  const projects = PROJECT.test(path.basename(target))
    ? [target]
    : fs
        .readdirSync(target, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && PROJECT.test(entry.name))
        .map((entry) => path.join(target, entry.name));
  projects
    .flatMap((project) => {
      const documents = fs
        .readdirSync(project, { recursive: true })
        .filter((name) => name.endsWith('.md'))
        .map((name) => path.join(project, name));
      const used = new Set(documents.flatMap((file) => sourcePaths(file, root)));
      // An annex used as a source also uses up the plan it belongs to.
      const isUsed = (plan) =>
        [...used].some((file) => file === plan || file.startsWith(plan.slice(0, -'.md'.length) + path.sep));
      return markdownFiles(project).filter((file) => !isPart(file) && !isUsed(file));
    })
    .map((file) => ({ file, time: modifiedAt(file, root) }))
    .sort((a, b) => b.time - a.time)
    .forEach(({ file }) => printPlan(file, root));
}

function chain(plan, root) {
  const visited = new Set();
  const visit = (file) => {
    if (visited.has(file)) return;
    visited.add(file);
    if (!fs.existsSync(file)) {
      console.error(`Aviso: un sources apunta a ${relative(file, root)}, que no existe`);
      console.log([relative(file, root), 'FALTA', '', ''].join('\t'));
      return;
    }
    // An annex comes after the plan it belongs to: diseno.md before diseno/diseno-api.md.
    const owner = `${path.dirname(file)}.md`;
    if (fs.existsSync(owner)) visit(owner);
    sourcePaths(file, root).forEach(visit);
    printPlan(file, root);
    for (const part of partsOf(file)) {
      if (!visited.has(part)) {
        visited.add(part);
        printPlan(part, root);
      }
    }
  };
  visit(realPath(plan));
}

function tasks(plan, root) {
  const file = realPath(plan);
  const totals = { pending: 0, done: 0, failed: 0 };
  for (const document of [file, ...partsOf(file)]) {
    let inCode = false;
    readLines(document).forEach((line, index) => {
      if (/^\s*(```|~~~)/.test(line)) inCode = !inCode;
      const match = inCode ? null : TASK.exec(line);
      if (!match) return;
      const mark = match[1].trim();
      const state = mark === '' ? 'pending' : mark === '❌' ? 'failed' : 'done';
      totals[state] += 1;
      console.log([`${relative(document, root)}:${index + 1}`, STATE_LABELS[state], match[2]].join('\t'));
    });
  }
  console.log(`Total: ${totals.done} hechas, ${totals.pending} pendientes, ${totals.failed} fallidas`);
}

function newProject(slug, scope, root) {
  const issue = issueNumber(git(['branch', '--show-current'], root));
  if (issue === null) fail('No estás en la rama <slug>-<N> de un issue: los planes se guardan en su worktree.');
  const name = `${formatDate(Date.now()).folder}-${scope === 'issue' ? issue : 0}-${slug}`;
  if (!PROJECT.test(name)) fail(`Slug no válido: ${slug} (minúsculas, cifras y guiones, sin tildes)`);
  console.log(`${PLANS_DIR}/${name}`);
}

function main([command, ...args]) {
  if (command === 'leaves' && args.length <= 1) return leaves(args[0], repositoryRoot());
  if (command === 'new' && args.length === 2 && ['issue', 'general'].includes(args[1])) {
    return newProject(args[0], args[1], repositoryRoot());
  }
  if ((command === 'chain' || command === 'tasks') && args.length === 1) {
    if (!fs.existsSync(args[0])) fail(`No existe el plan ${args[0]}`);
    return (command === 'chain' ? chain : tasks)(args[0], repositoryRoot());
  }
  return fail(USAGE);
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {
  main(process.argv.slice(2));
}
