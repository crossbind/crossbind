// crossbind app dev of a tool with no dev server of its own, where crossbind serves the page itself, on macOS: each edit
// below waits for what the app prints next, from a mark of the output before the edit. The page prints a line at each
// load, with its loads in the window, which a reload counts on and an app opened anew starts again, and the process of
// its host; and a tick as the app's native calls go on.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
    CROSSBIND, DEV_TIMEOUT_MS, ENV, accepts, assert, started, timedOut, wait,
} from './helpers.mjs';

const STEP_TIMEOUT_MS = 180000;
const HOLD_TIMEOUT_MS = 60000;
// How long a page that should not reload is watched.
const QUIET_MS = 3000;
const POLL_MS = 100;

const fieldsOf = (line) => Object.fromEntries([...line.matchAll(/(\w+)=(\S+)/g)].map(([, key, value]) => [key, value]));

async function until(isMet, ms, what) {
    const end = Date.now() + ms;
    while (!isMet()) {
        if (Date.now() > end) throw new Error(`${ms / 1000} s went by before ${what}`);
        await wait(POLL_MS);
    }
}

export default async function checkServed(tool, { project, isCopyingStyle }) {
    const fileOf = (relative) => path.join(project, relative);
    const sources = ['src/main.js', 'src/text.js', 'src/native/sample.h', 'src/native/sample.cpp', 'src/style.css'].filter((relative) => fs.existsSync(fileOf(relative)));
    const originals = new Map(sources.map((relative) => [relative, fs.readFileSync(fileOf(relative), 'utf8')]));
    const write = (relative, text) => fs.writeFileSync(fileOf(relative), text);
    const edit = (relative, from, to) => {
        const text = fs.readFileSync(fileOf(relative), 'utf8');
        assert(text.includes(from), `${relative} holds no ${from}`);
        write(relative, text.replace(from, to));
    };
    const hold = path.join(os.tmpdir(), `app-tools-hold-${tool}-${process.pid}`);
    const pageHold = path.join(os.tmpdir(), `app-tools-page-hold-${tool}-${process.pid}`);
    const dev = started(CROSSBIND, ['app', 'dev', '-p', 'macos'], { cwd: project, env: { ...ENV, APP_TOOLS_HOLD: hold, APP_TOOLS_PAGE_HOLD: pageHold }, detached: true });
    const loadsFrom = (from) => dev.lines(new RegExp(`^APP_TOOLS ${tool} sum=`), from).map(fieldsOf);
    const nextLoad = async (pattern, from) => fieldsOf(await dev.line(new RegExp(`APP_TOOLS ${tool} sum=${pattern}[^\\n]*`), STEP_TIMEOUT_MS, from));
    try {
        const first = fieldsOf(await dev.line(new RegExp(`APP_TOOLS ${tool} sum=5 [^\\n]*`), DEV_TIMEOUT_MS));
        assert(first.loads === '1' && first.text === 'first', `the first page printed ${JSON.stringify(first)}`);
        const { port } = new URL(first.url);

        // 1. A text of the page's: the same window reloads once.
        let from = dev.mark();
        let at = Date.now();
        write('src/text.js', "export const TEXT = 'second';\n");
        const reloaded = await nextLoad('\\d+ [^\\n]*text=second ', from);
        const reloadMs = Date.now() - at;
        assert(reloaded.pid === first.pid && reloaded.loads === '2', `a text's edit printed ${JSON.stringify(reloaded)}`);

        // 2. A method new in C++, which the page calls: while its host's build is held, on the build's own path, the old
        //    window goes on and the server answers; then the app opens anew once, the method working at its first load.
        fs.writeFileSync(hold, '');
        from = dev.mark();
        edit('src/native/sample.h', '    static int pid();', '    static int pid();\n    static int twice(int a);');
        edit('src/native/sample.cpp', 'int Sample::pid()', 'int Sample::twice(int a) { return a * 2; }\n\nint Sample::pid()');
        edit('src/main.js', "const extra = '';", 'const extra = ` twice=${await Sample.twice(21)}`;');
        await until(() => fs.existsSync(`${hold}.waiting`), HOLD_TIMEOUT_MS, "the host's build waited at its hold");
        const heldFrom = dev.mark();
        await until(() => dev.lines(new RegExp(`^APP_TOOLS_TICK ${tool} pid=${first.pid} loads=2 add=2`), heldFrom).length >= 2, HOLD_TIMEOUT_MS, 'the old window ticked twice while its host was held');
        const runtime = await timedOut(fetch(`http://localhost:${port}/crossbind.js?held=${Date.now()}`), HOLD_TIMEOUT_MS, 'the runtime, asked for while the host was held,');
        assert(runtime.ok, `the server answered ${runtime.status} while the host was held`);
        assert(loadsFrom(from).length === 0, 'the page loaded while its host was held');
        fs.rmSync(hold);
        const reopened = await nextLoad('\\d+ [^\\n]*twice=42', from);
        assert(reopened.pid !== first.pid && reopened.loads === '1', `the new method printed ${JSON.stringify(reopened)}`);
        assert(loadsFrom(from).length === 1, `the page loaded ${loadsFrom(from).length} times for the new method`);

        // 3. A syntax error: the open page goes on, and the fix reloads it.
        const working = fs.readFileSync(fileOf('src/main.js'), 'utf8');
        from = dev.mark();
        write('src/main.js', `${working}\nconst = ;\n`);
        await wait(QUIET_MS);
        assert(loadsFrom(from).length === 0, 'the page reloaded on a syntax error');
        assert(dev.lines(new RegExp(`^APP_TOOLS_TICK ${tool} pid=${reopened.pid} `), from).length > 0, 'the window stopped on a syntax error');
        from = dev.mark();
        write('src/main.js', working);
        const fixed = await nextLoad('\\d+ [^\\n]*twice=42', from);
        assert(fixed.pid === reopened.pid && fixed.loads === '2', `the fix printed ${JSON.stringify(fixed)}`);

        // 4. A C++ body's edit: the app opens anew once.
        from = dev.mark();
        at = Date.now();
        edit('src/native/sample.cpp', 'return a + b;', 'return a + b + 2;');
        const rebuilt = await nextLoad('7 ', from);
        const reopenMs = Date.now() - at;
        assert(rebuilt.pid !== fixed.pid && rebuilt.loads === '1', `a C++ edit printed ${JSON.stringify(rebuilt)}`);

        // 5. Two edits in a row, a text while the host of a C++ edit builds, held, the text's page held after it: the app
        //    opens anew once, as the text's page builds, and its first load shows both.
        fs.writeFileSync(hold, '');
        from = dev.mark();
        edit('src/native/sample.cpp', 'return a + b + 2;', 'return a + b + 3;');
        await until(() => fs.existsSync(`${hold}.waiting`), HOLD_TIMEOUT_MS, "the host's build of the C++ edit waited at its hold");
        fs.writeFileSync(pageHold, '');
        write('src/text.js', "export const TEXT = 'third';\n");
        await wait(QUIET_MS);
        fs.rmSync(hold);
        await until(() => fs.existsSync(`${pageHold}.waiting`), HOLD_TIMEOUT_MS, "the text's page build waited at its hold");
        await wait(QUIET_MS);
        fs.rmSync(pageHold);
        const last = await nextLoad('8 [^\\n]*text=third ', from);
        const loads = loadsFrom(from);
        assert(loads.length === 1 && last.pid !== rebuilt.pid, `two edits in a row loaded the page ${loads.length} times: ${JSON.stringify(loads)}`);

        // 6. A stylesheet the build copies into the page's own folder: the same window shows the new style, and the copy
        //    sets off no build of its own.
        if (isCopyingStyle) {
            from = dev.mark();
            edit('src/style.css', 'rgb(1, 2, 3)', 'rgb(4, 5, 6)');
            const styled = await nextLoad('\\d+ [^\\n]*color=rgb\\(4,5,6\\)', from);
            assert(styled.pid === last.pid, `the stylesheet's edit opened the app anew: ${JSON.stringify(styled)}`);
            await wait(QUIET_MS);
            assert(loadsFrom(from).length === 1, `the copy into the page's own folder set off ${loadsFrom(from).length - 1} builds more`);
        }

        // The page's text says to quit: the app quits, which ends crossbind.
        write('src/text.js', "export const TEXT = 'quit';\n");
        const code = await timedOut(dev.exited, STEP_TIMEOUT_MS, 'crossbind app dev, once the app quit,');
        assert(code === 0, `crossbind app dev ended with ${code}`);
        assert(!(await accepts(Number(port))), `the dev server still listens on port ${port}`);
        // The session builds the debug host alone: no build signs an app or builds for release.
        assert(!/is signed ad hoc|-mt-release\//.test(dev.output()), 'a build made an app during development');
        return [first.url, `a text reloaded the page in ${reloadMs} ms`, `a C++ edit opened the app anew in ${reopenMs} ms`];
    } finally {
        [hold, pageHold].forEach((file) => fs.rmSync(file, { force: true }));
        originals.forEach((text, relative) => write(relative, text));
        if (dev.child.exitCode === null && dev.child.signalCode === null) {
            try {
                process.kill(-dev.child.pid, 'SIGTERM');
            } catch {
                // It ended meanwhile.
            }
        }
    }
}
