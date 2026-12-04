// `pnpm install` points git at the repository's hooks in .githooks/, for every worktree of the clone; a tree with no
// git, as a container's copy, has none to point.
import { spawnSync } from 'node:child_process';

const inside = spawnSync('git', ['rev-parse', '--is-inside-work-tree'], { encoding: 'utf8' });
if (inside.status === 0 && inside.stdout.trim() === 'true') {
    process.exitCode = spawnSync('git', ['config', 'core.hooksPath', '.githooks'], { stdio: 'inherit' }).status ?? 1;
}
