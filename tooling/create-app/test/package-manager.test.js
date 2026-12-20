import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const PKG_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO_ROOT = path.resolve(PKG_DIR, '../..');
const MANIFEST = JSON.parse(fs.readFileSync(path.join(PKG_DIR, 'src/manifest.json'), 'utf8'));

// A project runs its scripts with the manager its user installed it with: pnpm inside an npm project installs over
// npm's node_modules, and npx misses a pnpm project's bins on Windows. npm comes with Node, so `npm run` stays.
const OTHER_MANAGER = /\b(?:pnpm|yarn|bunx?)\s+\S+|\bnpx\b/;

// The commands a template runs itself: its package.json scripts and its Playwright web servers.
function commandsOf(entry) {
    const dir = path.join(REPO_ROOT, entry.source);
    const { scripts = {} } = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
    const configs = fs.readdirSync(dir).filter((file) => /^playwright\..*\.c?[jt]s$/.test(file));
    return [
        ...Object.entries(scripts).map(([name, command]) => [`package.json scripts.${name}`, command]),
        ...configs.flatMap((file) =>
            [...fs.readFileSync(path.join(dir, file), 'utf8').matchAll(/command:\s*([`'"])(.*?)\1/g)].map(([, , command]) => [file, command]),
        ),
    ];
}

test("a template's own commands run with the project's package manager", () => {
    const named = MANIFEST.flatMap((entry) =>
        commandsOf(entry)
            .filter(([, command]) => OTHER_MANAGER.test(command))
            .map(([where, command]) => `${entry.key} ${where}: ${command}`),
    );
    assert.deepEqual(named, []);
});

test("the next steps run a project's own bin with its package manager", async () => {
    const { runSteps } = await import('../src/next-steps.js');
    const services = MANIFEST.find((entry) => entry.key === 'mobile-services');
    assert.deepEqual(runSteps(services, {}, 'pnpm'), ['pnpm run ios   # or: pnpm run android']);
    const expo = MANIFEST.find((entry) => entry.key === 'mobile-reactnative-expo');
    assert.deepEqual(runSteps(expo, {}, 'pnpm'), ['pnpm exec expo prebuild', 'pnpm run ios   # or: pnpm run android']);
    assert.deepEqual(runSteps(expo, {}, 'npm'), ['npx expo prebuild', 'npm run ios   # or: npm run android']);
});
