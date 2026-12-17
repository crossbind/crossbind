import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const OWN = '@crossbind/extension-';
const read = (file) => fs.readFileSync(new URL(`../../../${file}`, import.meta.url), 'utf8');

// The extensions the crossbind app is built with: those @crossbind/extension-app has, and those the app lists itself.
function appExtensions() {
    const names = ['extensions/app/package.json', 'app/package.json'].flatMap((file) => {
        const { dependencies = {}, devDependencies = {} } = JSON.parse(read(file));
        return Object.keys({ ...dependencies, ...devDependencies });
    });
    return [...new Set(names.filter((name) => name.startsWith(OWN)).map((name) => name.slice(OWN.length)))];
}

// Each list a workflow's `paths:` keys hold, as its text gives them.
function pathLists(workflow) {
    const lists = [];
    let list = null;
    for (const line of read(`.github/workflows/${workflow}`).split('\n')) {
        const item = /^\s+- '?([^']*)'?$/.exec(line);
        if (/^\s+paths:\s*$/.test(line)) {
            list = [];
            lists.push(list);
        } else if (list && item) {
            list.push(item[1]);
        } else if (!/^\s*#/.test(line)) {
            list = null;
        }
    }
    return lists;
}

test("the app's test runs where an extension the app is built with changes", () => {
    const extensions = appExtensions();
    const lists = pathLists('test-crossbind-app.yml');
    assert.ok(extensions.includes('preview') && extensions.includes('dialog'), `the app's extensions read as ${extensions.join(', ')}`);
    assert.equal(lists.length, 2, 'a push to main and a pull request each name their paths');
    for (const list of lists) {
        const missing = extensions.filter((name) => !list.includes(`extensions/${name}/**`));
        assert.deepEqual(missing, [], `test-crossbind-app.yml does not run where these extensions change: ${missing.join(', ')}`);
    }
});

for (const workflow of ['test-core.yml', 'test-pack-install.yml', 'test-crossbind-app.yml']) {
    test(`${workflow} runs for a change to the shared app page alone`, () => {
        const lists = pathLists(workflow);
        assert.equal(lists.length, 2, 'both pull requests and pushes to main have paths');
        for (const list of lists) assert.ok(list.includes('core/app-page/**'), 'missing core/app-page/**');
    });
}
