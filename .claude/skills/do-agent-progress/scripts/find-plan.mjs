#!/usr/bin/env node
// Finds the plans of agents_plans/ that have tasks, for do-agent-progress. No dependencies.
// Usage, from a folder of the repository:
//   node find-plan.mjs              inside the worktree of an issue, its plans; elsewhere, those of every worktree
//   node find-plan.mjs <filter>     only the projects whose folder is, or whose name contains, <filter>
// Prints one main plan per line, the one with its tasks changed last first:
// path, date of that change, title and done/total.
import fs from 'node:fs';
import path from 'node:path';
import { issueNumber, PLANS_DIR, PROJECT_NAME, realPath, repositoryRoot, worktrees } from '../../do-planificar/scripts/plans.mjs';
import { extract, mainPlan, readTasks } from './extract.mjs';

const PROJECT = new RegExp(`^${PROJECT_NAME}$`);

/** Worktrees to look in: the current one if it is an issue one; otherwise, all of them. */
function roots() {
  const current = repositoryRoot();
  const all = worktrees(current);
  const here = all.find((worktree) => worktree.root === current);
  return here && issueNumber(here.branch) !== null ? [current] : all.map((worktree) => worktree.root);
}

function projects(root, filter) {
  const folder = path.join(root, PLANS_DIR);
  if (!fs.existsSync(folder)) return [];
  return fs
    .readdirSync(folder, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && PROJECT.test(entry.name))
    .filter((entry) => !filter || entry.name.includes(filter))
    .map((entry) => path.join(folder, entry.name));
}

/** Folders of projects to look in, from the filter: a folder path, or a name or slug. */
function projectFolders(filter) {
  if (filter && fs.existsSync(filter) && fs.statSync(filter).isDirectory()) {
    const folder = realPath(filter);
    return PROJECT.test(path.basename(folder)) ? [folder] : projects(path.dirname(folder), null);
  }
  return roots().flatMap((root) => projects(root, filter));
}

/** Every main plan with tasks, with the last time its tasks or those of its parts changed. */
function candidates(folders) {
  const plans = new Map();
  for (const folder of folders) {
    for (const name of fs.readdirSync(folder)) {
      const file = path.join(folder, name);
      if (!name.endsWith('.md') || !fs.statSync(file).isFile() || readTasks(file).length === 0) continue;
      const plan = mainPlan(file);
      const time = fs.statSync(file).mtimeMs;
      plans.set(plan, Math.max(time, plans.get(plan) ?? 0));
    }
  }
  return [...plans].sort((a, b) => b[1] - a[1]);
}

function formatDate(time) {
  const date = new Date(time);
  const pad = (value) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

const [filter] = process.argv.slice(2);
const found = candidates(projectFolders(filter));
if (found.length === 0) {
  console.error(filter ? `No hay ningún plan con tareas que encaje con ${filter}` : 'No hay ningún plan con tareas');
  process.exit(1);
}
for (const [plan, time] of found) {
  const { root } = extract(plan);
  console.log([plan, formatDate(time), root.title, `${root.done}/${root.total}`].join('\t'));
}
