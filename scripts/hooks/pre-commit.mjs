// A commit is refused while it adds a node:path call to the core's tests: they also run on windows-latest, where
// node:path gives backslashes while crossbind holds every path with forward slashes (upath), so such a fixture passes
// on a Mac and fails on Windows. path.win32 and path.posix stay allowed.
import { execFileSync } from 'node:child_process';
import { runAsScript } from '../ci/github-api.mjs';

export const TEST_DIR = 'core/crossbind/test';
const NODE_PATH_CALL = /(?<![\w.$])path\.(join|resolve|dirname|normalize|relative|sep|format)\b/;
const HUNK = /^@@ -\d+(?:,\d+)? \+(\d+)/;

// Each line a diff without context adds that calls node:path, by its file and line.
export function nodePathCalls(diff) {
    const calls = [];
    let file = '';
    let at = 0;
    for (const line of diff.split('\n')) {
        const hunk = HUNK.exec(line);
        if (line.startsWith('+++ ')) file = line.slice(4).replace(/^b\//, '');
        else if (hunk) at = Number(hunk[1]);
        else if (line.startsWith('+')) {
            if (NODE_PATH_CALL.test(line)) calls.push({ file, line: at, text: line.slice(1).trim() });
            at += 1;
        }
    }
    return calls;
}

runAsScript(import.meta.url, async () => {
    // The index the commit is made of: git names another one for `commit -a` and `commit <paths>`.
    const diff = execFileSync('git', ['diff', '--cached', '-U0', '--no-color', '--', TEST_DIR], { encoding: 'utf8' });
    const calls = nodePathCalls(diff);
    if (calls.length === 0) return;
    process.stderr.write(
        [
            `pre-commit: these lines the commit adds to ${TEST_DIR} call node:path:`,
            ...calls.map(({ file, line, text }) => `  ${file}:${line}: ${text}`),
            'The core tests also run on windows-latest, where node:path gives backslashes while crossbind holds every path with',
            'forward slashes. Build these paths with upath (upath.join, upath.resolve, upath.dirname,',
            'upath.normalize(fs.mkdtempSync(...))), stage the fix and commit again. path.win32 and path.posix stay allowed.',
            '',
        ].join('\n'),
    );
    process.exitCode = 1;
});
