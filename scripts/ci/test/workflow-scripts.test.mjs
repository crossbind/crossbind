import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../../../', import.meta.url));
const WORKFLOWS = path.join(ROOT, '.github', 'workflows');
// createRequire(...)('x') too: a package loaded on one platform alone is still missing there.
const SPECIFIER = /(?:\bfrom\s*|\bimport\s*\(?\s*|\brequire\s*\(\s*|\bcreateRequire\([^)]*\)\s*\(\s*)['"]([^'"$]+)['"]/g;

// The scripts a workflow's jobs run with node before they install the workspace's packages.
function scriptsBeforeInstall() {
    const scripts = [];
    for (const workflow of fs.readdirSync(WORKFLOWS)) {
        let isInstalled = false;
        for (const line of fs.readFileSync(path.join(WORKFLOWS, workflow), 'utf8').split('\n')) {
            if (/^ {4}[\w-]+:\s*$/.test(line)) isInstalled = false;
            if (/\bpnpm install\b|\bnpm (?:ci|install)\b/.test(line)) isInstalled = true;
            for (const [, script] of line.matchAll(/\bnode\s+((?:scripts|tooling|e2e)\/[\w./-]+\.(?:mjs|cjs|js))/g)) {
                if (!isInstalled) scripts.push(script);
            }
        }
    }
    return scripts;
}

// The packages a module imports, itself or through the repository's modules it imports.
function packagesReached(file, seen = new Set()) {
    if (seen.has(file) || !fs.existsSync(file)) return [];
    seen.add(file);
    return [...fs.readFileSync(file, 'utf8').matchAll(SPECIFIER)].flatMap(([, specifier]) => {
        if (specifier.startsWith('.')) return packagesReached(path.resolve(path.dirname(file), specifier), seen);
        return specifier.startsWith('node:') ? [] : [`${specifier} in ${path.relative(ROOT, file)}`];
    });
}

test('the scripts a workflow runs before it installs the packages import none', () => {
    const scripts = scriptsBeforeInstall();
    for (const known of ['scripts/dependencies/changed-units.mjs', 'scripts/release/verify-node-packages.mjs']) {
        assert.ok(scripts.includes(known), `${known} is among ${scripts.join(', ')}`);
    }
    for (const script of scripts) assert.deepEqual(packagesReached(path.join(ROOT, script)), [], script);
});
