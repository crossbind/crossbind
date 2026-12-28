import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { androidAppId, appDisplayName, appId } from '../../../extensions/app/src/utils/appOptions.js';
import { presetFor, projectOf } from '../../../extensions/godot/src/project.js';
import { makeFilter } from '../scripts/build-templates.js';
import {
    appIdProblem, appName, nameDesktopApp, nameElectronApp, nameExpoApp, nameGodotApp, nameOpenXRApp, setReactNativeId, suggestedAppId,
} from '../src/app-name.js';

const PKG_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO_ROOT = path.resolve(PKG_DIR, '../..');
const MANIFEST = JSON.parse(fs.readFileSync(path.join(PKG_DIR, 'src/manifest.json'), 'utf8'));

// A project copied from a template as create-crossbind copies one, with the sample's dependencies beside it.
function scaffold(t, key) {
    const entry = MANIFEST.find((m) => m.key === key);
    const project = fs.mkdtempSync(path.join(os.tmpdir(), `create-crossbind-${key}-`));
    t.after(() => fs.rmSync(project, { recursive: true, force: true }));
    fs.cpSync(path.join(REPO_ROOT, entry.source), project, { recursive: true, filter: makeFilter(entry) });
    fs.symlinkSync(path.join(REPO_ROOT, entry.source, 'node_modules'), path.join(project, 'node_modules'), 'dir');
    return project;
}

const read = (project, file) => fs.readFileSync(path.join(project, file), 'utf8');
// The project's own files: node_modules links to the sample's, which link back.
const filesOf = (dir, root = dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name === 'node_modules') return [];
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? filesOf(file, root) : [path.relative(root, file)];
});
const filesHolding = (project, word) => filesOf(project).filter((file) => read(project, file).includes(word));
// The project's config as crossbind reads it.
const configOf = async (project) => {
    const exported = (await import(pathToFileURL(path.join(project, 'crossbind.config.js')).href)).default;
    return { ...exported, general: { name: exported.name }, app: exported.extensions.find(({ name }) => name === 'app')?.options ?? {} };
};

// Runs create-crossbind as npm installs it, with one template, and presses each answer's keys once the screen shows its
// question. Returns what the screen showed and the project.
async function create(t, key, args, answers = []) {
    const entry = MANIFEST.find((m) => m.key === key);
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'create-crossbind-'));
    t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
    for (const item of ['src', 'package.json']) fs.cpSync(path.join(PKG_DIR, item), path.join(dir, item), { recursive: true });
    fs.symlinkSync(path.join(PKG_DIR, 'node_modules'), path.join(dir, 'node_modules'), 'dir');
    fs.cpSync(path.join(REPO_ROOT, entry.source), path.join(dir, 'templates', key), { recursive: true, filter: makeFilter(entry) });
    const child = spawn(process.execPath, [path.join(dir, 'src/index.js'), ...args], { cwd: dir, timeout: 30_000 });
    const left = [...answers];
    let screen = '';
    let answered = 0;
    child.stdout.setEncoding('utf8').on('data', (text) => {
        screen += text;
        if (!left.length || !screen.slice(answered).includes(left[0][0])) return;
        answered = screen.length;
        child.stdin.write(left.shift()[1]);
    });
    const [code] = await once(child, 'close');
    assert.equal(code, 0, screen);
    assert.deepEqual(left, []);
    return { screen, project: path.join(dir, args[0]) };
}

const idIn = (project) => read(project, 'crossbind.config.js').match(/\bid: '([^']*)'/)[1];
const ENTER = '\r';
const CLEAR = '\u0015';

test('picked from the menus, an app\'s template asks for its id, suggests one and takes only a right one', async (t) => {
    const { screen, project } = await create(t, 'desktop-app', ['my-app', 'Desktop'], [
        ['Choose framework / variant', ENTER],
        [suggestedAppId('my-app'), `${CLEAR}chat${ENTER}`],
        ['com.acme.chat', `${CLEAR}com.acme.notes${ENTER}`],
    ]);

    assert.match(screen, /App id/);
    assert.equal(idIn(project), 'com.acme.notes');
});

test('given on the command line, an app\'s template takes the suggested id without a question and shows it', async (t) => {
    const { screen, project } = await create(t, 'desktop-app', ['my-app', 'Desktop', 'App']);

    const id = suggestedAppId('my-app');
    assert.ok(screen.includes(`App id: ${id}, in crossbind.config.js.`), screen);
    assert.equal(idIn(project), id);
});

test('a template without an app id says nothing of one', async (t) => {
    const { screen } = await create(t, 'desktop-electron', ['my-app', 'Desktop'], [['Choose framework / variant', `\u001b[A${ENTER}`]]);

    assert.doesNotMatch(screen, /App id/);
});

test('both OpenXR templates accept the full CLI choice without prompting and suggest their own platforms', async (t) => {
    const id = suggestedAppId('my-scene');
    for (const [key, label, file] of [
        ['app-openxr', 'Signal lights', 'crossbind.config.mjs'],
        ['godot-openxr', 'Pulse', 'export_presets.cfg'],
    ]) {
        const { screen, project } = await create(t, key, ['my-scene', 'OpenXR', label]);
        assert.ok(screen.includes(`App id: ${id}, in ${file}.`), screen);
        assert.ok(read(project, file).includes(id));
        assert.match(screen, /run build:android/);
        assert.match(screen, /run build:windows/);
        assert.equal(screen.includes('run build:linux'), key === 'godot-openxr');
        assert.deepEqual(filesHolding(project, 'dev.crossbind.'), []);
    }
});

test('Signal lights gives the Hands build its own Android id and escapes the project name in both JS and HTML', async (t) => {
    const project = scaffold(t, 'app-openxr');
    const name = "Bob's <VR> & co";
    await nameOpenXRApp(project, name, 'com.acme.scene');
    const config = pathToFileURL(path.join(project, 'crossbind.config.mjs'));
    const saved = process.env.VITE_XR_FEATURES;
    t.after(() => {
        if (saved === undefined) delete process.env.VITE_XR_FEATURES;
        else process.env.VITE_XR_FEATURES = saved;
    });
    for (const hands of [false, true]) {
        process.env.VITE_XR_FEATURES = hands ? '1' : '0';
        const { default: sample } = await import(`${config.href}?hands=${hands}`);
        const app = sample.extensions.find(ext => ext.name === 'app').options;
        assert.equal(sample.name, name);
        assert.equal(androidAppId({ app }), hands ? 'com.acme.scene.hands' : 'com.acme.scene');
        assert.equal(app.name, hands ? `${name} Hands` : name);
    }
    assert.ok(read(project, 'index.html').includes("<h1>Bob's &lt;VR&gt; &amp; co</h1>"));
});

test('Pulse names both the binary and Godot project and replaces its Android id', async (t) => {
    const project = scaffold(t, 'godot-openxr');
    const name = "Bob's Game";
    await nameGodotApp(project, name, 'com.acme.game');
    assert.equal((await configOf(project)).name, name);
    assert.equal(projectOf(project).name, name);
    assert.equal(presetFor(project, 'android').options['package/unique_name'], 'com.acme.game');
});

test('an app is named after its project folder', () => {
    assert.equal(appName('my-app'), 'my-app');
    assert.equal(appName('./apps/my-app/'), 'my-app');
    assert.equal(appName('@me/my-app'), 'my-app');
    assert.equal(appName('My App'), 'My App');
});

test('the suggested app id is the user\'s and the project\'s, and every platform takes it', () => {
    const ids = {
        'com.bugra.myapp': ['my-app', 'bugra'],
        'com.josemuller.app': ['app', 'José Müller'],
        'com.app2pac.app2fa': ['2fa', '2pac'],
        'com.app.chat': ['chat', '用户'],
    };
    for (const [id, [name, user]] of Object.entries(ids)) {
        assert.equal(suggestedAppId(name, user), id);
        assert.equal(appIdProblem(id), undefined);
    }
    assert.equal(appIdProblem(suggestedAppId('my-app')), undefined);
});

test('an app id that one of the platforms refuses is refused', () => {
    for (const id of ['com.acme.chat', 'com.acme.Chat2', 'io.acme']) {
        assert.equal(appIdProblem(id), undefined);
        assert.equal(appId({ app: { id } }), id);
        assert.equal(androidAppId({ app: { id } }), id);
    }
    for (const id of ['', 'chat', 'com.acme.my-app', 'com.acme.my_app', 'com.2acme.app', 'com..app', 'com.acme.', 'com.acme.my app']) {
        assert.match(appIdProblem(id), /com\.acme\.chat/);
    }
});

test('the mobile services project uses one app ID on both platforms', async (t) => {
    const project = scaffold(t, 'mobile-services');
    await nameDesktopApp(project, 'member-tools', 'com.acme.members');
    const config = await configOf(project);
    assert.equal(appId(config), 'com.acme.members');
    assert.equal(androidAppId(config), 'com.acme.members');
    assert.deepEqual(config.platforms, ['ios', 'android']);
});

test('the scaffolded desktop app shows its project\'s name and has the id given', async (t) => {
    const project = scaffold(t, 'desktop-app');

    assert.deepEqual(await nameDesktopApp(project, 'my-app', 'com.acme.chat'), ['crossbind.config.js']);

    const config = await configOf(project);
    assert.equal(config.name, 'my-app');
    assert.equal(appDisplayName(config), 'my-app');
    assert.equal(appId(config), 'com.acme.chat');
    assert.equal(androidAppId(config), 'com.acme.chat');
    assert.match(read(project, 'README.md'), /`release\/my-app\.app`/);
    assert.deepEqual(filesHolding(project, 'crossbind-example-desktop-app'), []);
    assert.deepEqual(filesHolding(project, 'dev.crossbind.example.desktopapp'), []);
});

test('the native UI template replaces the sample display name and bundle id', async (t) => {
    const project = scaffold(t, 'native-ui');
    await nameDesktopApp(project, 'my-notes', 'com.acme.notes');
    const config = await configOf(project);
    assert.equal(config.name, 'my-notes');
    assert.equal(appDisplayName(config), 'my-notes');
    assert.equal(appId(config), 'com.acme.notes');
    assert.deepEqual(config.platforms, ['host']);
});

test('a desktop app name with a quotation mark of its own stays a string of the config', async (t) => {
    const project = scaffold(t, 'desktop-app');

    await nameDesktopApp(project, "Bob's App", 'com.acme.bob');

    assert.equal(appDisplayName(await configOf(project)), "Bob's App");
});

test('the scaffolded Expo app shows its project\'s name and has the id given on iOS and Android', async (t) => {
    const project = scaffold(t, 'mobile-reactnative-expo');
    const { expo: template } = JSON.parse(read(project, 'app.json'));

    assert.deepEqual(await nameExpoApp(project, 'My App', 'com.acme.chat'), ['app.json', 'maestro.yaml']);

    const { expo } = JSON.parse(read(project, 'app.json'));
    assert.deepEqual(expo, {
        ...template,
        name: 'My App',
        slug: 'my-app',
        scheme: 'myapp',
        ios: { ...template.ios, bundleIdentifier: 'com.acme.chat' },
        android: { ...template.android, package: 'com.acme.chat' },
    });
    assert.match(read(project, 'maestro.yaml'), /^appId: com\.acme\.chat$/m);
    assert.deepEqual(filesHolding(project, 'sampleReactNativeExpo'), []);
    assert.deepEqual(filesHolding(project, 'crossbind-example-mobile-reactnative-expo'), []);
});

test('an Expo app whose name starts with no letter takes a URL scheme that does', async (t) => {
    const project = scaffold(t, 'mobile-reactnative-expo');

    await nameExpoApp(project, '2fa', 'com.acme.codes');

    const { expo } = JSON.parse(read(project, 'app.json'));
    assert.equal(expo.slug, '2fa');
    assert.equal(expo.scheme, 'app2fa');
});

test('the scaffolded React Native CLI app has the id given on iOS and Android', async (t) => {
    const project = scaffold(t, 'mobile-reactnative-cli');
    const kotlin = filesOf(project).filter((file) => file.endsWith('.kt')).map((file) => [file, read(project, file)]);

    const files = await setReactNativeId(project, 'com.acme.chat');

    const [gradle, xcode, flow] = files.map((file) => read(project, file));
    assert.match(gradle, /^\s*applicationId "com\.acme\.chat"$/m);
    assert.deepEqual([...xcode.matchAll(/PRODUCT_BUNDLE_IDENTIFIER = (.*);/g)].map(([, id]) => id), ['com.acme.chat', 'com.acme.chat']);
    assert.match(flow, /^appId: com\.acme\.chat$/m);
    // The Kotlin code's own package stays, which the namespace names.
    assert.match(gradle, /^\s*namespace "dev\.crossbind\.sampleReactNativeCLI"$/m);
    assert.deepEqual(kotlin.map(([file]) => [file, read(project, file)]), kotlin);
    const sample = 'dev.crossbind.sampleReactNativeCLI';
    assert.deepEqual(filesHolding(project, sample).sort(), [...kotlin.map(([file]) => file), files[0]].sort());
});

test('the scaffolded Electron app shows its project\'s name on its file, its menus and its window', async (t) => {
    const project = scaffold(t, 'desktop-electron');

    await nameElectronApp(project, 'my-app');

    assert.match(read(project, 'electron-builder.yml'), /^productName: "my-app"$/m);
    assert.match(read(project, 'src/index.html'), /<title>my-app<\/title>/);
});

test('an Electron app name that YAML or HTML would take apart stays whole', async (t) => {
    const project = scaffold(t, 'desktop-electron');

    await nameElectronApp(project, 'Tom & Jerry: <Pro>');

    const [, productName] = read(project, 'electron-builder.yml').match(/^productName: (.*)$/m);
    assert.equal(JSON.parse(productName), 'Tom & Jerry: <Pro>');
    assert.match(read(project, 'src/index.html'), /<title>Tom &amp; Jerry: &lt;Pro&gt;<\/title>/);
});
