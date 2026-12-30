import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import {
    afterEach, beforeEach, expect, test,
} from 'vitest';
import metaHorizonStore from '../../../extensions/meta-horizon-store/index.js';
import { checkExtensions } from '../src/publish/plan.js';

const APP = { appId: '1234567890123456', ageGroup: 'TEENS_AND_ADULTS' };
const TOKEN = 'FRL-secret-token';
const HEAD = `
 Channel Name         | Channel ID          | Version Code | Version Name
-------------------------------------------------------------------------
`;
const row = (name, code, version) => ` ${name.padEnd(20)} | 12345678901234567   | ${`v${code}`.padEnd(11)} | ${version}\n`;
const EMPTY = ' live                 |  2257643838498136   |  vundefined  |  undefined\n';

let work;
let calls;
let table;
let failing;

beforeEach(() => {
    work = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-meta-')));
    calls = [];
    table = HEAD + EMPTY;
    failing = null;
});
afterEach(() => fs.rmSync(work, { recursive: true, force: true }));

// Meta's program: what it was asked, and the table it prints.
function run(argv, { isRead } = {}) {
    const [tool, command, ...rest] = argv;
    calls.push({ tool, command, rest, isRead });
    if (command === failing) throw new Error('crossbind: ovr-platform-util failed (1).');
    return command === 'get-release-channel-data' ? table : '';
}

function contextOf(command, { settings = { META_HORIZON_STORE_TOKEN: TOKEN }, options = {}, typed = null, number = 1002003 } = {}) {
    const logs = [];
    return {
        logs, command, run, settings: { OVR_PLATFORM_UTIL: 'ovr-platform-util', ...settings }, options: { channel: 'alpha', ...options }, project: { root: work, name: 'demo' },
        product: { id: 'com.example.demo', name: 'Demo', version: '1.2.3', number }, log: (line) => logs.push(line),
        terminal: typed && { askHidden: async () => typed.shift(), open: () => {} },
    };
}
async function go(command, given = {}, options = APP) {
    const { publisher } = metaHorizonStore(options);
    const context = contextOf(command, given);
    const { session, missing, number, settings } = await publisher.check(context);
    if (missing?.length) throw new Error(missing.join('\n'));
    if (settings) return { settings };
    const said = await publisher[command]({ ...context, session, files: [{ form: 'apk', file: `${work}/demo.apk` }] });
    return { number, said, logs: context.logs.join('\n') };
}
const called = (command) => calls.filter((one) => one.command === command);

test('takes an Android app as an APK signed with the release key', () => {
    const { takes, canStage } = metaHorizonStore(APP).publisher;
    expect(takes.android).toMatchObject({ form: 'apk', needs: { id: {}, isSigned: { is: true } } });
    // Meta refuses a VR app that targets a later Android, and a headset runs arm64 alone.
    expect(takes.android).toMatchObject({ arch: ['arm64'], needs: { targetSystem: { is: '34', isOptional: true } } });
    expect(() => checkExtensions([metaHorizonStore(APP)])).not.toThrow();
    expect(Object.keys(takes)).toEqual(['android']);
    expect(canStage).toBeFalsy();
});

test.each([
    [{ appId: 1234567890123456 }, /appId/],
    [{ appId: 'com.example.demo' }, /appId/],
    [{ ageGroup: 'EVERYONE' }, /TEENS_AND_ADULTS, MIXED_AGES or CHILDREN/],
    [{ channel: 'beta' }, /channel is none/],
    [null, /takes/],
])('refuses the options %j', (options, said) => {
    expect(() => metaHorizonStore(options)).toThrow(said);
});

test('says every option the store needs before it runs anything', async () => {
    await expect(go('upload', {}, {})).rejects.toThrow(/appId[\s\S]*ageGroup/);
    expect(calls).toEqual([]);
});

test('says where the program comes from when it does not run', async () => {
    failing = 'version';
    await expect(go('upload')).rejects.toThrow(/platform-command-line-utility[\s\S]*OVR_PLATFORM_UTIL/);
});

test('asks a terminal for the token and keeps it, and names its variable without one', async () => {
    await expect(go('upload', { settings: {}, typed: [` ${TOKEN} `] })).resolves.toEqual({ settings: { META_HORIZON_STORE_TOKEN: TOKEN } });
    await expect(go('upload', { settings: {}, typed: [''] })).rejects.toThrow('CROSSBIND_META_HORIZON_STORE_TOKEN');
    await expect(go('upload', { settings: {} })).rejects.toThrow('CROSSBIND_META_HORIZON_STORE_TOKEN');
});

test('says what may be wrong when Meta lists no channels, without the token', async () => {
    failing = 'get-release-channel-data';
    const error = await go('upload').catch((one) => one);
    expect(error.message).toMatch(/1234567890123456[\s\S]*config delete META_HORIZON_STORE_TOKEN/);
    expect(error.message).not.toContain(TOKEN);
});

test('uploads the APK to a testing channel and never prints the token', async () => {
    const { logs } = await go('upload', { options: { channel: 'rc' } });
    expect(called('upload-quest-build').map(({ rest }) => rest)).toEqual([[
        '--app-id', APP.appId, '--token', TOKEN, '--apk', `${work}/demo.apk`, '--channel', 'rc', '--age-group', 'TEENS_AND_ADULTS', '--disable-progress-bar',
    ]]);
    expect(logs).toMatch(/1\.2\.3[\s\S]*rc channel/);
    expect(logs).not.toContain(TOKEN);
});

test('sends the release notes the project keeps', async () => {
    fs.mkdirSync(`${work}/store/meta-horizon-store`, { recursive: true });
    fs.writeFileSync(`${work}/store/meta-horizon-store/release_notes.txt`, '- Faster start.\n');
    await go('upload');
    expect(called('upload-quest-build')[0].rest).toContain('--notes=- Faster start.');
});

test.each(['store', 'STORE', 'live', 'production'])('an upload refuses the %s channel, which is everyone\'s', async (channel) => {
    await expect(go('upload', { options: { channel } })).rejects.toThrow('crossbind release meta-horizon-store');
    expect(calls).toEqual([]);
});

test.each([
    ['the app\'s own number where it is higher', row('ALPHA', 41, '1.0.0'), 1002003, 1002003],
    ['the next one after the highest of any channel', row('ALPHA', 41, '1.0.0') + row('live', 1002007, '1.2.3'), 1002003, 1002008],
    ['the first one without a number', '', null, 1],
])('builds with %s', async (_, rows, number, expected) => {
    table = HEAD + EMPTY + rows;
    expect((await go('upload', { number })).number).toBe(expected);
});

test('refuses a package made before with a number Meta has already', async () => {
    table = HEAD + row('ALPHA', 41, '1.0.0');
    const { publisher } = metaHorizonStore(APP);
    await expect(publisher.check({ ...contextOf('upload'), packageNumber: 41 })).rejects.toThrow('higher than 41');
});

test('a release copies the newest tested build to the store, whichever channel has it', async () => {
    table = HEAD + row('ALPHA', 41, '1.0.0') + row('RC', 43, '1.0.2') + row('live', 40, '0.9.0') + EMPTY;
    const { logs } = await go('release');
    expect(called('set-release-channel-build').map(({ rest }) => rest)).toEqual([[
        '--app-id', APP.appId, '--token', TOKEN, '--source-channel', 'RC', '--destination-channel', 'store', '--age-group', 'TEENS_AND_ADULTS',
    ]]);
    expect(logs).toMatch(/1\.0\.2[\s\S]*Submit for Review/);
});

// Meta lists a testing channel to the accounts invited to it alone: Lab's first build was missing until its owner was.
test('says to invite the account where Meta lists no build of the channel, and not where it does', async () => {
    const invite = /members alone[\s\S]*invite your own account/i;
    expect((await go('upload')).logs).toMatch(invite);
    await expect(go('release')).rejects.toThrow(invite);
    expect((await go('state')).said.join('\n')).toMatch(invite);
    table = HEAD + EMPTY + row('alpha', 41, '1.0.0');
    expect((await go('upload', { options: { channel: 'ALPHA' } })).logs).not.toMatch(invite);
    expect((await go('upload', { options: { channel: 'beta' } })).logs).toMatch(invite);
});

test('a release stops without a tested build, and does nothing where the store has it', async () => {
    await expect(go('release')).rejects.toThrow('crossbind upload meta-horizon-store');
    table = HEAD + row('ALPHA', 41, '1.0.0') + row('live', 41, '1.0.0');
    expect((await go('release')).logs).toContain('already');
    expect(called('set-release-channel-build')).toEqual([]);
});

test('tells what each channel has', async () => {
    expect((await go('state')).said).toEqual([expect.stringContaining('no build of 1234567890123456')]);
    table = HEAD + row('ALPHA', 41, '1.0.0') + EMPTY + row('live', 40, '0.9.0 beta');
    expect((await go('state')).said).toEqual(['ALPHA: 1.0.0 (versionCode 41)', 'live: 0.9.0 beta (versionCode 40)']);
});

test('the guide names what is left to set and the steps only Meta\'s site takes', () => {
    const { publisher } = metaHorizonStore();
    const { problems, steps } = publisher.guide({ project: { root: work } });
    expect(problems.join('\n')).toMatch(/appId[\s\S]*ageGroup/);
    expect(steps.map(({ text }) => text).join('\n')).toMatch(/Verify your organization[\s\S]*Invite your own account[\s\S]*Platform SDK[\s\S]*Submit for Review/);
    expect(metaHorizonStore(APP).publisher.guide({ project: { root: work } }).problems).toEqual([]);
});
