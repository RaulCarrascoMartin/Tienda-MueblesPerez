#!/usr/bin/env node
// Reads a plan of agents_plans/ and its parts (tareas-001.md...) and returns their progress.
// Usage: node extract.mjs <plan.md>   prints the progress as JSON. No dependencies.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isPart, partsOf, readPlan, realPath, TASK } from '../../do-planificar/scripts/plans.mjs';

const DONE_MARKS = new Set(['x', 'X', '✅']);
const FAILED_MARK = '❌';

/** The main plan of a part (tareas.md for tareas-002.md); any other file, itself. */
export function mainPlan(file) {
  const absolute = realPath(file);
  if (!isPart(absolute)) return absolute;
  return path.join(path.dirname(absolute), `${path.basename(absolute).replace(/-\d{3}\.md$/, '')}.md`);
}

/** Tasks of one file, as [mark, text], skipping code blocks like plans.mjs tasks does. */
export function readTasks(file) {
  const tasks = [];
  let inCode = false;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) inCode = !inCode;
    const match = inCode ? null : TASK.exec(line);
    if (match) tasks.push([match[1].trim(), match[2]]);
  }
  return tasks;
}

/** Bold title of a task or, if it has none, its whole text, without markdown. */
export function taskName(text) {
  const bold = /^\*\*(.+?)\*\*/.exec(text);
  return (bold ? bold[1] : text)
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replaceAll('**', '')
    .replaceAll('`', '')
    .trim()
    .replace(/\.$/, '');
}

function count(tasks) {
  return {
    done: tasks.filter(([mark]) => DONE_MARKS.has(mark)).length,
    failed: tasks.filter(([mark]) => mark === FAILED_MARK).length,
    total: tasks.length,
  };
}

function node(file) {
  const tasks = readTasks(file);
  return { title: readPlan(file).title.replaceAll('`', '').replaceAll('**', ''), file, tasks, ...count(tasks) };
}

/** First task with that state: those of the plan, then those of its parts in order. */
function firstTask(nodes, wanted) {
  for (const current of nodes) {
    const task = current.tasks.find(([mark]) =>
      wanted === 'failed' ? mark === FAILED_MARK : mark === '',
    );
    if (task) return { task: taskName(task[1]), title: current.title, failed: wanted === 'failed' };
  }
  return null;
}

/** Progress of a plan: its own tasks plus those of its parts. Parts without tasks are left out. */
export function extract(file) {
  const plan = node(mainPlan(file));
  const parts = partsOf(plan.file).map(node).filter((part) => part.total > 0);
  const strip = ({ tasks, ...rest }) => rest;
  const sum = (key) => plan[key] + parts.reduce((total, part) => total + part[key], 0);
  return {
    generatedAt: new Date().toISOString(),
    current: firstTask([plan, ...parts], 'failed') ?? firstTask([plan, ...parts], 'pending'),
    root: {
      ...strip(plan),
      done: sum('done'),
      failed: sum('failed'),
      total: sum('total'),
      children: parts.map((part) => ({ ...strip(part), children: [] })),
    },
  };
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {
  const [file] = process.argv.slice(2);
  if (!file || !fs.existsSync(file)) {
    console.error('Uso: node extract.mjs <plan.md>');
    process.exit(1);
  }
  console.log(JSON.stringify(extract(file), null, 2));
}
