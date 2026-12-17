// Asks herdr in which state the agent of a pane is. No dependencies.
import { execFile } from 'node:child_process';

const TIMEOUT_MS = 5000;

/**
 * Resolves to { pane, title, status }. The title is the name given to the pane or, if it has
 * none, the one of its terminal; failing that, the pane id. The status is null when it cannot be known.
 */
export function queryAgent(pane) {
  const herdr = process.env.HERDR_BIN_PATH || 'herdr';
  return new Promise((resolve) => {
    // stdin is closed so that herdr does not keep the q pressed to quit.
    const child = execFile(herdr, ['agent', 'get', pane], { timeout: TIMEOUT_MS }, (error, stdout) => {
      try {
        if (error) throw error;
        const agent = JSON.parse(stdout).result.agent;
        resolve({
          pane,
          title: agent.label || agent.terminal_title_stripped || pane,
          status: agent.agent_status ?? null,
        });
      } catch {
        resolve({ pane, title: pane, status: null });
      }
    });
    child.stdin?.end();
  });
}
