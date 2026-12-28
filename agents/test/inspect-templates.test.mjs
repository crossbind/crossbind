import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import { skillFiles } from '../../landing/src/agent-skills.js';
import { inspectProject } from '../skills/crossbind/scripts/inspect-project.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const TEMPLATES = JSON.parse(fs.readFileSync(path.join(ROOT, 'tooling', 'create-app', 'src', 'manifest.json'), 'utf8'));

// The reference a project made from each create-crossbind template should be sent to.
const EXPECTED_REFERENCE = {
    'web-vanilla': 'guide/browser.md',
    'web-threejs-vr': 'guide/virtual-reality.md',
    'app-openxr': 'guide/virtual-reality.md',
    'godot-openxr': 'guide/virtual-reality.md',
    'web-react-rspack': 'guide/webpack-rspack.md',
    'web-react-vite': 'guide/vite.md',
    'web-vue-vite': 'guide/vite.md',
    'web-svelte-vite': 'guide/vite.md',
    'mobile-reactnative-cli': 'guide/react-native.md',
    'mobile-reactnative-expo': 'guide/react-native.md',
    'mobile-services': 'guide/apps.md',
    'desktop-app': 'guide/apps.md',
    'native-ui': 'guide/apps.md',
    'desktop-electron': 'guide/node.md',
    'backend-nodejs-wasm': 'guide/node.md',
    'backend-nodejs-native': 'guide/node.md',
    'backend-nodejs-standalone': 'guide/node.md',
    'cloud-cloudflare-worker': 'guide/edge.md',
    'native-executable': 'guide/executables.md',
    'lib-prebuilt': 'guide/publishing-a-library.md',
    'lib-source': 'guide/publishing-a-library.md',
    'lib-cmake': 'guide/publishing-a-library.md',
    'app-extension': 'guide/writing-an-extension.md',
};

// Templates the inspector sends elsewhere today. Each runs as a todo, so the gap shows without failing the run, and
// leaves this list with the change that closes it.
const KNOWN_GAPS = new Set([
    'backend-nodejs-standalone', 'native-executable', 'lib-prebuilt', 'lib-source', 'lib-cmake', 'app-extension',
]);

function recommended(template) {
    return inspectProject(path.join(ROOT, template.source)).recommendedReference;
}

test('every template has an expected reference, which the bundle carries', () => {
    assert.deepEqual(Object.keys(EXPECTED_REFERENCE).sort(), TEMPLATES.map((template) => template.key).sort());
    const bundle = new Set(skillFiles().map((file) => file.path));
    for (const reference of new Set(Object.values(EXPECTED_REFERENCE))) {
        assert.ok(bundle.has(`references/${reference}`), `missing reference ${reference}`);
    }
});

for (const template of TEMPLATES) {
    const expected = EXPECTED_REFERENCE[template.key];
    const todo = KNOWN_GAPS.has(template.key) ? 'the inspector does not know this kind of project yet' : false;
    test(`sends the ${template.key} template to ${expected}`, { todo }, () => {
        assert.equal(recommended(template), expected);
    });
}

test('each known gap is still open', () => {
    for (const template of TEMPLATES.filter(({ key }) => KNOWN_GAPS.has(key))) {
        assert.notEqual(recommended(template), EXPECTED_REFERENCE[template.key], `${template.key} is fixed: take it out of KNOWN_GAPS`);
    }
});
