const MOST_LINES = 8;
// A compiler's log colours its words for a terminal.
const ESC = '\u001b';
const COLOURS = new RegExp(String.raw`${ESC}\[[\d;]*m`, 'g');
export const plainLog = (log) => log.replace(COLOURS, '');

// The first error of a compiler's log with the lines under it, or the log's end where no line names one.
export function firstError(log) {
    const lines = plainLog(log).split('\n').filter((line) => line.trim());
    const at = lines.findIndex((line) => /\berror\b/i.test(line));
    return (at === -1 ? lines.slice(-MOST_LINES) : lines.slice(at, at + MOST_LINES)).join('\n');
}
