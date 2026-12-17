// Turns the progress of extract.mjs into a framed view with ANSI colours for the terminal. No dependencies.
import path from 'node:path';

const MIN_WIDTH = 40;
const MAX_WIDTH = 100;
const PHASE_BAR_WIDTH = 24;
const MIN_BAR_WIDTH = 10;
// Columns the frame takes from each line: a border and two spaces on each side.
const FRAME_SIDES = 6;

const STYLES = {
  bold: '1',
  dim: '2',
  red: '31',
  green: '32',
  yellow: '33',
  magenta: '35',
  cyan: '36',
  boldRed: '1;31',
  boldYellow: '1;33',
  track: '90',
  frame: '2;36',
  alertRed: '1;97;41',
  alertYellow: '1;30;43',
};

export function paint(text, style) {
  return `\x1b[${STYLES[style]}m${text}\x1b[0m`;
}

/** Visible width: without the colour codes, one column per character. */
function width(text) {
  return [...text.replace(/\x1b\[[0-9;]*m/g, '')].length;
}

function cut(text, size) {
  const chars = [...text];
  return chars.length <= size ? text : `${chars.slice(0, Math.max(0, size - 1)).join('')}…`;
}

function pad(text, size) {
  return text + ' '.repeat(Math.max(0, size - width(text)));
}

/** «Title of the plan - name of its file without .md», in bold. */
function heading(root, inner) {
  return paint(cut(`${root.title} - ${path.basename(root.file, '.md')}`, inner), 'bold');
}

function colourOf({ done, failed, total }) {
  return failed ? 'red' : done === total ? 'green' : 'yellow';
}

function percent({ done, total }) {
  return Math.floor((done * 100) / total);
}

/** A solid bar: coloured blocks for what is done over a grey track. */
function bar(node, size) {
  const filled = Math.round((node.done / node.total) * size);
  return paint('█'.repeat(filled), colourOf(node)) + paint('█'.repeat(size - filled), 'track');
}

/** The plan: its heading and, after a blank line, a bar of one line with its figures. */
function planBlock(root, inner) {
  const figures = [
    paint(`${percent(root)} %`.padStart(5), 'bold'),
    paint(`${root.done}/${root.total} tareas`, 'dim'),
    root.failed ? paint(`✖  ${root.failed} fallida${root.failed > 1 ? 's' : ''}`, 'red') : '',
  ].filter(Boolean).join('  ');
  const barWidth = inner - width(figures) - 2;
  // In a narrow window the figures go under the bar, which then takes the whole width.
  if (barWidth < MIN_BAR_WIDTH) return [heading(root, inner), '', bar(root, inner), figures];
  return [heading(root, inner), '', `${bar(root, barWidth)}  ${figures}`];
}

function phaseRows(children, inner) {
  if (children.length === 0) return [];
  const counts = children.map((n) => `${n.done}/${n.total}`);
  const countWidth = Math.max(...counts.map((text) => text.length));
  // Row: title, 2 spaces, bar, 2 spaces, counts, 2 spaces and a percent of 5.
  const room = inner - countWidth - 11;
  const barWidth = Math.max(4, Math.min(PHASE_BAR_WIDTH, Math.floor(room / 2)));
  const titleWidth = Math.max(4, room - barWidth);
  // A blank line before each phase leaves some space between their bars.
  const rows = children.flatMap((n, index) => {
    const title = pad(cut(n.title, titleWidth), titleWidth);
    const figures = `${counts[index].padStart(countWidth)}  ${`${percent(n)} %`.padStart(5)}`;
    return ['', `${title}  ${bar(n, barWidth)}  ${paint(figures, 'dim')}`];
  });
  return ['', paint('FASES', 'dim'), ...rows];
}

/** Red or yellow strip, as wide as the frame, when the agent of herdr needs attention. */
function agentNotice({ agent, current }, inner) {
  const { pane, status } = agent;
  const title = agent.title || pane;
  const strip = (text, style) => paint(pad(cut(` ${text}`, inner), inner), style);
  if (status === 'blocked') return strip(`⚠  EL AGENTE NECESITA TU ATENCIÓN  (${title})`, 'alertRed');
  if (status === 'idle' || status === 'done') {
    if (current) return strip(`‖  El agente está parado y quedan tareas  (${title})`, 'alertYellow');
    return paint(cut(`● ${title}: parado`, inner), 'dim');
  }
  if (status === 'working') return paint(cut(`● ${title}: trabajando`, inner), 'green');
  if (status === null) return paint(cut(`? No encuentro ningún agente en el panel ${pane}`, inner), 'magenta');
  return paint(cut(`? ${title}: estado desconocido`, inner), 'magenta');
}

function currentTask({ current, root }, inner) {
  if (!current) return root.total ? ['', paint('✔ Todo terminado', 'green')] : [];
  const [symbol, word, style] = current.failed ? ['✖  ', 'FALLIDA', 'boldRed'] : ['▶ ', 'HACIENDO', 'boldYellow'];
  const label = `${symbol}${word}  `;
  // The task starts under the word, whatever the width of the symbol on its left.
  const indent = ' '.repeat(width(symbol));
  return [
    '',
    `${paint(label, style)}${paint(cut(current.title, inner - width(label)), 'dim')}`,
    `${indent}${cut(current.task, inner - indent.length)}`,
  ];
}

function clock(isoDate) {
  const date = new Date(isoDate);
  return [date.getHours(), date.getMinutes(), date.getSeconds()].map((n) => String(n).padStart(2, '0')).join(':');
}

/** A rounded frame with a text set into the top and the bottom borders. */
function frame(lines, total, top, bottom) {
  const inner = total - FRAME_SIDES;
  const border = (left, label, right, labelRight = '') => {
    const start = label ? `${paint(`${left}─ `, 'frame')}${label} ` : paint(`${left}─`, 'frame');
    const end = labelRight ? ` ${labelRight}${paint(` ─${right}`, 'frame')}` : paint(`─${right}`, 'frame');
    return start + paint('─'.repeat(Math.max(0, total - width(start) - width(end))), 'frame') + end;
  };
  const side = paint('│', 'frame');
  return [
    border('╭', top[0], '╮', top[1]),
    ...lines.map((line) => `${side}  ${pad(line, inner)}  ${side}`),
    border('╰', bottom, '╯'),
  ].join('\n');
}

/**
 * The whole view, framed to the width of the terminal.
 * columns: width of the terminal; footer: text for the bottom border.
 */
export function render(data, { columns = 80, footer = '' } = {}) {
  const total = Math.max(MIN_WIDTH, Math.min(MAX_WIDTH, columns - 1));
  const inner = total - FRAME_SIDES;
  const lines = [''];
  if (data.agent) lines.push(agentNotice(data, inner), '');
  if (data.root.total) {
    lines.push(...planBlock(data.root, inner), ...phaseRows(data.root.children, inner));
  } else {
    lines.push(heading(data.root, inner), '', cut('No hay ninguna tarea con casilla todavía.', inner));
  }
  lines.push(...currentTask(data, inner), '');
  const top = [paint('agent-progress', 'bold'), paint(clock(data.generatedAt), 'dim')];
  // In a narrow window the footer keeps only its last part («q para salir»).
  const bottom = width(footer) > total - FRAME_SIDES ? footer.split('· ').at(-1) : footer;
  return frame(lines, total, top, bottom ? paint(bottom, 'dim') : '');
}
