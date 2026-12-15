#!/usr/bin/env node
// PreToolUse hook of do-planificar: keeps the session read-only while planning.
// Reads the tool call as JSON from stdin. Exit code 2 denies it, 0 lets it through.
// It is a safety net, not a sandbox: it stops the usual ways of changing things.
import fs from 'node:fs';
import path from 'node:path';
import { issueNumber, PLANS_DIR, PROJECT_NAME, realPath, worktrees } from './plans.mjs';

const PROJECT_DIR = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const EXTRA_RULES = path.join(PROJECT_DIR, '.claude', 'do-planificar-prohibido.txt');

// A plan (<project>/<plan>.md) or one of its annexes (<project>/<plan>/...).
const PLAN_FILE = new RegExp(`^${PLANS_DIR}/${PROJECT_NAME}/(?:[a-z0-9-]+\\.md|[a-z0-9-]+/.+)$`);

// Where a command name can start, so that words inside arguments do not match.
const COMMAND =
  '(?:^|[;&|({`\\n]|\\b(?:then|do|else|return|sudo|env|command|exec|nohup|time)\\s|-exec(?:dir)?\\s|\\bxargs\\s(?:\\s*(?:-\\S+|\\{\\})\\s)*)' +
  // Shell variables before the command (A=1 rm x) and PowerShell assignments ($a = New-Item x).
  '\\s*(?:\\w+=\\S*\\s+)*(?:(?:\\[[\\w.]+\\]\\s*)?\\$[\\w:.]+\\s*\\+?=\\s*)*(?:\\[[\\w.]+\\]\\s*)?(?:[^\\s;&|()]*[\\\\/])?';

const command = (names) => new RegExp(`${COMMAND}(?:${names})(?:\\.exe)?(?=[\\s;&|)]|$)`, 'i');
const commandWith = (name, rest) => new RegExp(`${COMMAND}${name}(?:\\.exe)?\\s+${rest}`, 'i');

const GIT_OPTIONS = '(?:(?:-C|-c|--git-dir|--work-tree)\\s+\\S+\\s+|--?[\\w-]+(?:=\\S+)?\\s+)*';
const FORBIDDEN = [
  [command('rm|rmdir|mv|cp|touch|mkdir|ln|chmod|chown|truncate|dd|install|rsync|shred|unlink|patch|tee|ditto'), 'orden que crea, borra o modifica ficheros'],
  [command('del|erase|rd|ri|md|ni|mi|move|copy|cpi|ren|rni|sc|ac|clc|si|robocopy|xcopy'), 'orden que crea, borra o modifica ficheros'],
  [command('(?:Set|Add|Clear)-Content|Out-File|Tee-Object|Export-\\w+|Expand-Archive|Compress-Archive|Start-BitsTransfer|(?:New|Remove|Move|Copy|Rename|Set|Clear)-Item(?:Property)?'), 'orden de PowerShell que modifica ficheros'],
  [/\[(?:System\.)?IO\.(?:File|Directory)\]::(?:Write|Append|Create|Delete|Move|Copy|Replace|Set|Open)/i, 'orden de PowerShell que modifica ficheros'],
  [/\s-OutFile\b/i, 'descarga a un fichero'],
  [commandWith('curl', '(?:.*\\s)?(?:-\\w*[oO]\\b|--output|--remote-name)'), 'descarga a un fichero'],
  [command('wget'), 'descarga a un fichero'],
  [/\b(?:g?sed|perl)\s+(?:-\S+\s+)*(?:-[a-zA-Z]*i|--in-place)/, 'edición en el propio fichero (-i)'],
  [/\bfind\s.*\s-delete\b/, 'orden que borra ficheros'],
  [commandWith('git', `${GIT_OPTIONS}(?:add|commit|push|pull|fetch|reset|checkout|switch|restore|stash|rebase|merge|cherry-pick|revert|clean|rm|mv|init|clone|apply|am|config|gc|update-ref|worktree\\s+(?!list\\b)|remote\\s+(?!-v\\b|show\\b|get-url\\b)\\w|tag\\s+(?!-l\\b|--list\\b)\\S|branch\\s+(?:-[dDmMcCfu]|--(?:delete|move|copy|force|set-upstream|unset-upstream|edit)|[^-\\s;&|]))`), 'orden de git que modifica el repositorio'],
  [commandWith('gh', '(?:\\w+\\s+)(?:create|edit|close|reopen|comment|delete|merge|review|item-\\w*(?:add|edit|delete|create|archive))\\b'), 'orden de gh que modifica GitHub'],
  [commandWith('gh', 'api\\s.*(?:-X|--method)\\s*=?\\s*(?:POST|PUT|PATCH|DELETE)'), 'orden de gh que modifica GitHub'],
  [/\bscripts[\\/]issue_\w+\.sh\b/, 'script que modifica los issues'],
  [commandWith('(?:npm|pnpm|yarn|pip|pip3|uv|apt|apt-get|brew|cargo|gem)', '(?:install|i|ci|add|remove|uninstall|update|upgrade)\\b'), 'instalación o desinstalación de paquetes'],
];

const REDIRECTION = /(?<![<>=-])\d*(?:>>?|>\|)\s*([^\s;|)]*)/g;
const HARMLESS_TARGET = /^(?:&\d?|\/dev\/null|\$null|NUL)$/i;
const RUNS_TEXT = /\b(?:(?:ba|z|da)?sh|cmd|pwsh|powershell)(?:\.exe)?\s+(?:.*\s)?[-/]\w*c\w*\s|\b(?:eval|iex|Invoke-Expression)\b/i;

function deny(reason) {
  console.error(
    `/do-planificar está en modo solo lectura: ${reason}. Lo único que se puede escribir son los planes de ` +
      `${PLANS_DIR}/AAAAMMDD-HHMMSS-n-slug/, en el worktree de un issue y cuando el usuario haya aceptado guardarlos.`,
  );
  process.exit(2);
}

/** Whether the path is a plan inside the worktree of an issue of this repository. */
function isWritablePlan(file) {
  if (!file) return false;
  const target = realPath(path.resolve(PROJECT_DIR, file));
  return worktrees(PROJECT_DIR).some(({ root, branch }) => {
    if (issueNumber(branch) === null) return false;
    return PLAN_FILE.test(path.relative(root, target).replaceAll('\\', '/'));
  });
}

function extraRules() {
  if (!fs.existsSync(EXTRA_RULES)) return [];
  return fs
    .readFileSync(EXTRA_RULES, 'utf8')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => [new RegExp(line), `orden prohibida por .claude/do-planificar-prohibido.txt (${line})`]);
}

// Escaped characters, comments and quoted texts. The escape character is \ in Bash and ` in
// PowerShell, where \ is an ordinary character: "C:\Dev\" is a whole text.
const BASH_TEXTS = /\\[^]|(?<=^|\s)#[^\n]*|'[^']*'|"(?:[^"\\]|\\[^])*"/g;
const POWERSHELL_TEXTS = /`[^]|(?<=^|\s)#[^\n]*|'(?:[^']|'')*'|"(?:[^"`]|`[^]|"")*"/g;

/** Removes comments and empties quoted text, which is data, unless the shell would run it. */
function withoutTexts(text, isPowerShell) {
  if (RUNS_TEXT.test(text)) return text.replace(/["']/g, ';');
  const runsInside = isPowerShell ? /\$\(/ : /\$\(|`/;
  return text.replace(isPowerShell ? POWERSHELL_TEXTS : BASH_TEXTS, (found) => {
    if (found[0] === '#') return '';
    if (found[0] === '"') return runsInside.test(found) ? found : '""';
    return found[0] === "'" ? '""' : found;
  });
}

function checkCommand(original, isPowerShell) {
  const text = withoutTexts(original, isPowerShell);
  for (const [pattern, reason] of FORBIDDEN) {
    if (pattern.test(text)) deny(reason);
  }
  for (const [pattern, reason] of extraRules()) {
    if (pattern.test(original)) deny(reason);
  }
  for (const match of text.matchAll(REDIRECTION)) {
    if (!HARMLESS_TARGET.test(match[1])) deny(`redirección a un fichero (${match[0].trim()})`);
  }
}

try {
  let json = '';
  for await (const chunk of process.stdin.setEncoding('utf8')) json += chunk;
  const call = JSON.parse(json);
  const input = call.tool_input ?? {};
  if (call.tool_name === 'Edit' || call.tool_name === 'Write') {
    if (!isWritablePlan(input.file_path)) deny(`${call.tool_name} sobre ${input.file_path ?? '(sin ruta)'}`);
  } else if (call.tool_name === 'NotebookEdit') {
    deny('NotebookEdit');
  } else if (call.tool_name === 'Bash' || call.tool_name === 'PowerShell') {
    checkCommand(input.command ?? '', call.tool_name === 'PowerShell');
  }
} catch (error) {
  // Any other exit code would let the call through.
  deny(`la comprobación ha fallado (${error.message})`);
}
