// Run against the installed test APK on an English emulator with ANDROID_SERIAL set.
import { execFileSync } from 'node:child_process';
import { setTimeout as wait } from 'node:timers/promises';

const app = 'dev.crossbind.crossbind_e2e_native_ui';
const serial = process.env.ANDROID_SERIAL;
if (!serial?.startsWith('emulator-')) throw new Error('Set ANDROID_SERIAL to the test emulator');
const adb = (...args) => execFileSync('adb', ['-s', serial, ...args], { encoding: 'utf8', timeout: 30000 });
const input = (...args) => adb('shell', 'input', ...args.map(String));

async function find(label, attribute = 'text', role) {
    // WebView can expose its subtree a little later than the native controls.
    const until = Date.now() + 15000;
    let rows;
    do {
        const xml = adb('exec-out', 'uiautomator', 'dump', '/dev/tty');
        rows = Array.from(xml.matchAll(/<node ([^>]+)>/g), ([, attrs]) =>
            Object.fromEntries(Array.from(attrs.matchAll(/([\w-]+)="([^"]*)"/g), ([, key, value]) => [key, value])))
            .filter((node) => node.package === app);
        const row = rows.find((node) => (!role || node.class === role) && label.test(node[attribute]));
        if (row) return row;
        await wait(200);
    } while (Date.now() < until);
    throw new Error(`Missing ${label} in ${rows.map((row) => row.text).filter(Boolean).join(', ')}`);
}

async function tap(label, attribute, role) {
    const node = await find(label, attribute, role);
    const [left, top, right, bottom] = node.bounds.match(/\d+/g).map(Number);
    if (bottom <= top || right <= left) throw new Error(`Off screen: ${label}`);
    input('tap', Math.floor((left + right) / 2), Math.floor((top + bottom) / 2));
}

async function testAdapter(name) {
    await tap(new RegExp('^' + name + '$'));
    await find(/^Private$/);
    await tap(/^Share updates$/);
    await find(/^Sharing enabled$/);
    await find(/^Updates sent: 0$/);
    await tap(/^Send update$/);
    await find(/^Updates sent: 1$/);
    await tap(/^Send update$/);
    await find(/^Updates sent: 2$/);
    await tap(/^Share updates$/);
    await find(/^Private$/);
    await tap(/^Share updates$/);
    await find(/^Updates sent: 0$/);
    await tap(/^Done$/);
    await find(new RegExp('^' + name + ' closed$'));
    await tap(new RegExp('^' + name + '$'));
    await find(/^Private$/);
    await tap(/^Done$/);
    await find(/^Renderer$/);
    console.log(name + ' state, nested counter, removal and remount passed');
}

async function testAccessibility() {
    await tap(/^Accessibility$/);
    const heading = await find(/^Trail heading$/, 'content-desc');
    const bounds = heading.bounds.match(/\d+/g).map(Number);
    console.log('Heading height', bounds[3] - bounds[1]);
    const map = await find(/^Trail map$/, 'content-desc');
    if (map.selected !== 'true' || map.class !== 'android.widget.Button') throw new Error('Missing selected button');
    await tap(/^Run action$/);
    await find(/^Action complete$/);
    const reset = await find(/^Map$/);
    if (reset.selected !== 'false' || reset['content-desc']) throw new Error('Accessibility metadata did not reset');
    await tap(/^Restore actions$/);
    await find(/^Restored$/);
    await tap(/^Run action$/);
    await find(/^Action complete$/);
    await tap(/^Map$/);
    await find(/^Map opened$/);
    await tap(/^Done$/);
    await find(/^Accessibility closed$/);
    console.log('Native heading, label, hint, selection, action, reset and rebind passed');
}

async function testGestures() {
    const center = async label => {
        const [x, y, right, bottom] = (await find(label)).bounds.match(/\d+/g).map(Number);
        return [Math.floor((x + right) / 2), Math.floor((y + bottom) / 2)];
    };
    await tap(/^Gestures$/);
    const button = /^Hold or swipe$/;
    const [x, y] = await center(button);
    input('tap', x, y);
    await find(/^1 Tapped$/);
    input('swipe', x, y, x, y, 900);
    await find(/^2 Held$/);
    // Exceed touch slop, but release below the 44 dp action threshold.
    const density = Number([...adb('shell', 'wm', 'density').matchAll(/density: (\d+)/g)].at(-1)[1]) / 160;
    input('swipe', x, y, x + Math.round(26 * density), y, 250);
    await find(/^2 Held$/);
    input('swipe', x, y, Math.round(x * 0.42), y, 280);
    await find(/^3 Swiped left$/);
    input('swipe', x, y, Math.round(x * 1.58), y, 280);
    await find(/^4 Swiped right$/);
    input('draganddrop', ...await center(/^Trail map$/), ...await center(/^Saved trips$/), 1100);
    await find(/^5 Dropped Map$/);
    await tap(/^Trail map$/);
    await find(/^6 Selected map$/);
    await tap(/^Saved trips$/);
    await find(/^7 Saved map$/);
    await tap(/^Done$/);
    await find(/^Gestures closed$/);
    console.log('Tap, hold, two swipes, local drop and accessible tap alternative passed');
}

function screenshot() {
    const screen = execFileSync('adb', ['-s', serial, 'exec-out', 'screencap'], { maxBuffer: 64 * 1024 * 1024 });
    const width = screen.readUInt32LE(0), height = screen.readUInt32LE(4);
    const start = screen.length - width * height * 4;
    if (screen.readUInt32LE(8) !== 1 || start < 12) throw new Error('Expected an RGBA screenshot');
    return { width, height, pixels: screen.subarray(start) };
}

async function testStyles() {
    const night = (...args) => adb('shell', 'cmd', 'uimode', 'night', ...args);
    const original = night().match(/Night mode: (yes|no|auto)\b/)?.[1];
    if (!original) throw new Error('Cannot restore emulator appearance');
    async function palette(colors) {
        await wait(450);
        const { pixels: screen } = screenshot();
        for (const rgb of colors) {
            let count = 0;
            for (let i = 0; i < screen.length; i += 4) {
                if (Math.abs(screen[i] - (rgb >> 16)) <= 3 && Math.abs(screen[i + 1] - ((rgb >> 8) & 255)) <= 3
                    && Math.abs(screen[i + 2] - (rgb & 255)) <= 3) count++;
            }
            console.log('Color', rgb.toString(16), count);
            if (count < 50) throw new Error('Missing native color ' + rgb.toString(16));
        }
    }
    try {
        night('no');
        await tap(/^Styles$/);
        const title = /^Cedar Ridge$/;
        const frame = async () => {
            const bounds = (await find(title)).bounds.match(/\d+/g).map(Number);
            return { left: bounds[0], height: bounds[3] - bounds[1] };
        };
        const initial = await frame();
        await palette([0xe9f3ed, 0x9dc7b5, 0x102f2a, 0x146047]);
        night('yes');
        await find(/^Remove styles$/);
        await palette([0x0c211c, 0x1a3730, 0x427665, 0xf4fff9, 0x98e7c5]);
        await tap(/^Remove styles$/);
        await find(/^Restore styles$/);
        const plain = await frame();
        if (plain.height >= initial.height || plain.left >= initial.left) throw new Error('Font or padding did not reset');
        await tap(/^Restore styles$/);
        const styled = await frame();
        if (styled.height !== initial.height || styled.left !== initial.left) throw new Error('Font or padding did not return');
        await palette([0x1a3730, 0x427665]);
        await tap(/^Done$/);
        await find(/^Styles closed$/);
    } finally { night(original); }
}

async function testLayout() {
    const rect = async label => {
        const [x, y, right, bottom] = (await find(label)).bounds.match(/\d+/g).map(Number);
        return { x, y, right, width: right - x, height: bottom - y };
    };
    await tap(/^Layout$/);
    const first = await rect(/^First$/), second = await rect(/^Second$/);
    const left = await rect(/^Left$/), right = await rect(/^Right$/);
    const scale = left.width / 88;
    if (Math.abs(first.width * 2 - second.width) > 2 || Math.abs(left.height - 48 * scale) > 2
        || Math.abs(right.x - left.right - 8 * scale) > 2) throw new Error('Initial layout: ' + JSON.stringify({ first, second, left, right }));
    await tap(/^Change layout$/);
    await find(/^Restore layout$/);
    const large = await rect(/^First$/), small = await rect(/^Second$/);
    const moved = await rect(/^Right$/), done = await rect(/^Done$/);
    console.log(JSON.stringify({ first, second, left, right, large, small, moved, done }));
    if (Math.abs(large.width - 2 * small.width) > 2 || Math.abs(moved.y - right.y - 44 * scale) > 2
        || Math.abs(moved.right - small.right) > 2 || Math.abs(done.right - small.right) > 2
        || Math.abs(done.y - first.y - 300 * scale) > 3) throw new Error('Updated layout');
    await tap(/^Restore layout$/);
    await find(/^Change layout$/);
    if ((await rect(/^Right$/)).x !== right.x) throw new Error('Layout did not reset');
    await tap(/^Done$/);
    await find(/^Layout closed$/);
}

async function testRowPress() {
    await tap(/^Directory$/);
    await tap(/^Inbox$/, 'text', 'android.widget.Button');
    const list = await find(/^Conversations$/, 'content-desc');
    const [left, top, right, bottom] = list.bounds.match(/\d+/g).map(Number);
    const x = Math.round(left + (right - left) * 0.7);
    const y = Math.round((top + bottom) / 2);
    // Cancelling a drag need not send an idle scroll callback. The next
    // gesture must still be able to open the actions on the row under it.
    input('motionevent', 'DOWN', x, y);
    try {
        input('motionevent', 'MOVE', x, y - Math.round((bottom - top) * 0.1));
    } finally {
        input('motionevent', 'CANCEL', x, y);
    }
    const row = await find(/^Conversation \d+$/);
    const number = Number(row.text.split(' ')[1]) + 1;
    const label = new RegExp('^Conversation ' + number + '$');
    const bounds = (await find(label)).bounds.match(/\d+/g).map(Number);
    const middle = Math.round((bounds[1] + bounds[3]) / 2);
    for (const hold of [false, true]) {
        input('swipe', x, middle, hold ? x : Math.round(left + (right - left) * 0.24), middle, hold ? 800 : 200);
        await find(/^Archive$/);
        input('keyevent', 'BACK');
        await find(label);
    }
    await tap(label);
    const index = number - 1;
    await find(new RegExp('^Selected chat-' + index + ' at ' + index + '$'));
    console.log('Cancelled drag, swipe, long press and row selection passed');
}

async function testRowUpdate() {
    await tap(/^Directory$/);
    await tap(/^Go to 5001$/);
    const before = await find(/^Record 5001$/);
    await tap(/^Rename$/);
    await find(/^Renamed$/);
    const after = await find(/^Record 5001$/);
    if (before.bounds !== after.bounds) throw new Error('Updated row moved');
    console.log('Single row position unchanged', before.bounds, after.bounds);
    await tap(/^Close$/);
}

async function testPictureRows() {
    await tap(/^Directory$/);
    await tap(/^Inbox$/, 'text', 'android.widget.Button');
    await find(/^Conversation 1$/);
    await tap(/^Go to 5001$/);
    await find(/^Conversation 5001$/);
    const list = await find(/^Conversations$/, 'content-desc');
    const [left, top, right, bottom] = list.bounds.match(/\d+/g).map(Number);
    const x = Math.round((left + right) / 2);
    const upper = Math.round(top + (bottom - top) * 0.2);
    const lower = Math.round(top + (bottom - top) * 0.8);
    async function swipe(from, to) {
        input('swipe', x, from, x, to, 350);
        await wait(900);
        const row = await find(/^Conversation \d+$/);
        return Number(row.text.split(' ')[1]);
    }
    const forward = await swipe(lower, upper);
    const back = await swipe(upper, lower);
    if (forward <= 5001 || back >= forward) throw new Error('Expected the list to reverse direction');
    // The first row can be partially clipped. Select a fully visible neighbor.
    const index = back + 1;
    await tap(new RegExp('^Conversation ' + (index + 1) + '$'));
    await find(new RegExp('^Selected chat-' + index + ' at ' + index + '$'));
    console.log('Picture row reversal and selection passed', forward, back, index);
}

async function testTasks(standalone = false) {
    const title = 'Sprint' + Date.now().toString().slice(-6);
    const row = new RegExp('^' + title + '$');
    if (!standalone) await tap(/^Tasks$/);
    await tap(/^\+ New task$/i);
    if ((await find(/^Save task$/)).enabled !== 'false') throw new Error('Blank task can be saved');
    const scroll = async () => (await find(/^android\.widget\.ScrollView$/, 'class')).bounds.match(/\d+/g).map(Number);
    const full = await scroll();
    await tap(/^Task title$/, 'content-desc');
    await wait(400);
    input('text', title);
    if (adb('shell', 'dumpsys', 'input_method').includes('mInputShown=true')) {
        const compact = await scroll();
        if (compact[1] !== full[1] || compact[3] >= full[3]) throw new Error('Form did not adapt to keyboard');
        console.log('Form viewport before and during keyboard', full, compact);
        input('keyevent', 'BACK');
    }
    await tap(/^High$/);
    await tap(/^Save task$/);
    await find(row);
    adb('shell', 'am', 'start', '-S', '-W', '-n', app + '/dev.crossbind.app.CrossbindActivity');
    if (!standalone) {
        await find(/^Ready$/);
        await tap(/^Tasks$/);
    }
    await tap(row);
    await tap(/^Low$/);
    await tap(/^Save task$/);
    await find(/^Low\s+· /);
    await tap(/^Sort$/);
    await tap(/^Priority$/);
    await find(/^Sort by priority$/);
    await tap(/^Sort$/);
    await tap(/^Newest$/);
    const [left, top, right, bottom] = (await find(row)).bounds.match(/\d+/g).map(Number);
    const y = Math.floor((top + bottom) / 2);
    // Full-width rows reach Android's system back gesture region on both edges.
    const inset = Math.round((right - left) / 5);
    input('swipe', right - inset, y, left + inset, y, 260);
    await tap(/^Toggle done$/);
    await tap(/^Done$/, 'text', 'android.widget.RadioButton');
    await tap(row);
    if ((await find(/^Completed$/)).checked !== 'true') throw new Error('Completion not saved');
    await tap(/^Completed$/);
    input('keyevent', 'BACK');
    if ((await find(/^Done$/, 'text', 'android.widget.RadioButton')).checked !== 'true') throw new Error('Lost active tab');
    await tap(row);
    if ((await find(/^Completed$/)).checked !== 'true') throw new Error('Cancel changed completion');
    await tap(/^Delete task$/);
    await tap(/^Confirm deletion$/);
    await find(/^Sort by newest$/);
    await tap(/^android:id\/search_src_text$/, 'resource-id');
    await wait(350);
    input('text', title);
    input('keyevent', 'ENTER');
    await find(/^No matching tasks$/);
    if (!standalone) {
        await tap(/^Close tasks$/);
        await find(/^Open detail$/);
    }
    console.log('Tasks create, restart, edit, sort, swipe, filter, back, delete and search passed');
}

async function testWidgets() {
    await tap(/^Widgets$/);
    await find(/^Choose a route$/);
    await find(/^Loading routes$/, 'content-desc');
    await tap(/^Stop$/);
    await find(/^Stopped$/);
    if (adb('exec-out', 'uiautomator', 'dump', '/dev/tty').includes('content-desc="Loading routes"'))
        throw new Error('Activity indicator did not stop');
    await tap(/^Start$/);
    await find(/^Loading routes$/, 'content-desc');
    await tap(/^Saved$/);
    await find(/^Filter Saved$/);
    const plus = /^People \+$/, minus = /^People −$/;
    if ((await find(minus, 'content-desc')).enabled !== 'false') throw new Error('Stepper lower bound');
    await tap(plus, 'content-desc');
    await find(/^People 4$/);
    await tap(plus, 'content-desc');
    await find(/^People 6$/);
    if ((await find(plus, 'content-desc')).enabled !== 'false') throw new Error('Stepper upper bound');
    await tap(minus, 'content-desc');
    await find(/^People 4$/);
    await tap(/^Sort$/);
    await tap(/^Shortest$/);
    await find(/^Sort Shortest$/);
    await tap(/^Trail$/);
    await find(/^Opened trail$/);
    const [l, t, r, b] = (await find(/^Trail$/)).bounds.match(/\d+/g).map(Number);
    const x = Math.floor((l + r) / 2), y = Math.floor((t + b) / 2);
    input('swipe', x, y, x, y, 900);
    await tap(/^Bookmark$/);
    await find(/^Action Bookmark$/);
    await tap(/^android:id\/search_src_text$/, 'resource-id');
    await wait(350);
    input('text', 'Pine');
    await find(/^Query Pine$/);
    input('keyevent', 'ENTER');
    await find(/^Submitted Pine$/);
    await tap(/^Done$/);
    await find(/^Widgets closed$/);
    console.log('Segments, stepper limits, menu, context menu, search and activity passed');
}

async function testControls() {
    await tap(/^Form controls$/);
    await tap(/^Task title$/, 'content-desc');
    await wait(400);
    input('text', 'Notes');
    await find(/^Task: Notes$/);
    input('keyevent', 'ENTER');
    const [left, top, right, bottom] = (await find(/^Completion$/, 'content-desc')).bounds.match(/\d+/g).map(Number);
    input('tap', Math.round(left + 0.7 * (right - left)), Math.round((top + bottom) / 2));
    await find(/^Completed [67]\d%$/);
    await find(/^Task progress$/, 'content-desc');
    await tap(/^Priority$/, 'content-desc');
    await tap(/^High$/);
    await find(/^Priority: High$/);
    await tap(/^Due date$/, 'content-desc');
    await tap(/^29$/);
    await tap(/^OK$/);
    const bounds = (await find(/^android\.widget\.ScrollView$/, 'class')).bounds.match(/\d+/g).map(Number);
    const x = Math.round((bounds[0] + bounds[2]) / 2);
    input('swipe', x, bounds[3] - 20, x, bounds[1] + 20, 450);
    await find(/^Due: 2028-02-29$/);
    await tap(/^Complete task$/);
    await tap(/^Save task$/);
    await find(/^Saved Notes High 100% 2028-02-29$/);
    console.log('Native form, scroll, date, picker, slider and progress passed');
}

async function testRenderer() {
    await tap(/^Renderer$/);
    await find(/^Workspace$/);
    await find(/^Private$/);
    await tap(/^Share updates$/);
    await find(/^Sharing enabled$/);
    await find(/^Everyone in the workspace can read updates\.$/);
    const top = async label => Number((await find(label)).bounds.match(/\d+/g)[1]);
    if (await top(/^Reverse order$/) >= await top(/^Done$/)) throw new Error('Initial order');
    await tap(/^Reverse order$/);
    if (await top(/^Restore order$/) <= await top(/^Done$/)) throw new Error('Keyed reorder failed');
    if ((await find(/^Share updates$/)).checked !== 'true') throw new Error('Switch lost state');
    await tap(/^Share updates$/);
    await find(/^Private$/);
    await tap(/^Done$/);
    await find(/^Renderer$/);
    await tap(/^Renderer$/);
    await find(/^Reverse order$/);
    await tap(/^Share updates$/);
    await find(/^Sharing enabled$/);
    await tap(/^Done$/);
    await find(/^Shared$/);
    console.log('Native renderer mount, updates, ordering and remount passed');
}

async function testReactiveSheet() {
    await tap(/^Rules$/);
    const save = /^Save folder$/;
    await tap(/^android\.widget\.EditText$/, 'class');
    await wait(700);
    input('text', 'Taken');
    if ((await find(save)).enabled !== 'true') throw new Error('Hidden required field blocked save');
    await tap(/^Share folder$/);
    const inputs = () => Array.from(adb('exec-out', 'uiautomator', 'dump', '/dev/tty')
        .matchAll(/<node [^>]*text="([^"]*)"[^>]*class="android.widget.EditText"[^>]*>/g), match => match[1]);
    await wait(400);
    if (inputs().join(',') !== 'Taken,Taken') throw new Error('Sharing did not populate the second field');
    await tap(save);
    await find(/^Name already taken$/);
    await tap(/^Taken$/);
    input('keyevent', 'MOVE_END');
    input('text', '2');
    await tap(save);
    await find(/^Saved Taken2 Taken$/);
    console.log('Reactive sheet changes, validation and retry passed');
}

async function testContentSheet() {
    const open = /^New folder$/;
    const button = /^Create folder$/;
    const pin = /^Pin to favorites$/;
    await tap(open);
    await find(/^Workspace$/);
    await find(/^Selected documents$/);
    if ((await find(button)).enabled !== 'false') throw new Error('Required name did not block submit');
    await tap(/^android\.widget\.EditText$/, 'class');
    await wait(700);
    input('text', 'Notes');
    if ((await find(button)).enabled !== 'true') throw new Error('Valid form did not enable submit');
    await tap(pin);
    await tap(button);
    await find(/^create Notes true$/);
    await tap(open);
    if ((await find(button)).enabled !== 'false' || (await find(pin)).checked !== 'false')
        throw new Error('Reopening the sheet retained previously submitted fields');
    await tap(/^android\.widget\.EditText$/, 'class');
    await wait(700);
    input('keyevent', 'SPACE');
    if ((await find(button)).enabled !== 'false') throw new Error('Whitespace alone enabled submit');
    input('text', 'Draft');
    if ((await find(button)).enabled !== 'true') throw new Error('Draft did not enable submit');
    input('keyevent', 'BACK');
    await wait(600);
    input('keyevent', 'BACK');
    await find(/^Cancelled$/);
    await tap(open);
    if ((await find(button)).enabled !== 'false') throw new Error('Cancelled text survived reopening');
    input('keyevent', 'BACK');
    await find(/^Search folders$/);
    console.log('Native content sheet validation, submit, reopen and cancel passed');
}

async function testSheet() {
    const [, width, height] = Array.from(adb('shell', 'wm', 'size').matchAll(/(\d+)x(\d+)/g)).at(-1).map(Number);
    const center = Math.floor(width / 2);
    const middle = async (label) => {
        const [, top, , bottom] = (await find(label)).bounds.match(/\d+/g).map(Number);
        return Math.floor((top + bottom) / 2);
    };
    const drag = async (from, to) => {
        input('swipe', center, from, center, Math.floor(to), 410);
        await wait(400);
    };
    const title = /^Folders$/;
    await tap(/^Search folders$/);
    const medium = await middle(title);
    if (medium < height * 0.4) throw new Error('Expected medium sheet');
    await drag(await middle(/^Folder 1$/), height * 0.22);
    const large = await middle(title);
    if (large > medium * 0.6) throw new Error('List drag did not expand sheet');
    await drag(height * 0.8, height * 0.32);
    const first = await find(/^Folder \d+$/);
    if (first.text === 'Folder 1') throw new Error('Expanded list did not scroll');
    await drag(height * 0.4, height * 0.6);
    if (await middle(title) !== large) throw new Error('Scroll collapsed sheet away from the first row');
    await drag(large, medium);
    if (await middle(title) !== medium) throw new Error('Sheet did not settle at medium');
    await tap(/^android\.widget\.EditText$/, 'class');
    await wait(700);
    input('text', '72');
    const result = await find(/^Folder \d+$/);
    if (result.text !== 'Folder 72') throw new Error('Filtering failed');
    if (await middle(title) >= medium) throw new Error('Keyboard did not expand sheet');
    input('keyevent', 'BACK');
    if (await middle(title) !== medium) throw new Error('Keyboard dismissal lost previous detent');
    await tap(/^Folder 72$/);
    await find(/^folder-72$/);
    await tap(/^Search folders$/);
    await drag(await middle(/^Folder 1$/), height * 0.25);
    await drag(await middle(/^Folder 1$/), height * 0.7);
    if (await middle(title) !== medium) throw new Error('List at the top did not collapse sheet');
    await drag(await middle(title), height * 0.9);
    await find(/^Cancelled$/);
    console.log('Native sheet gestures, search and selection passed');
}

// Only the trailing edge of the toolbar is exposed during a right-edge drag.
// Normalize brightness and contrast because the preview fades in over the host.
function toolbarSample([left, top, right, bottom]) {
    const { width, pixels } = screenshot();
    const sample = [];
    for (let y = top; y < bottom; y++) {
        for (let x = Math.max(left, Math.floor(width * 0.9)); x < right; x++) {
            const i = (y * width + x) * 4;
            sample.push(pixels[i] + 2 * pixels[i + 1] + pixels[i + 2]);
        }
    }
    const mean = sample.reduce((sum, v) => sum + v, 0) / sample.length;
    const norm = Math.sqrt(sample.reduce((sum, v) => sum + (v - mean) ** 2, 0));
    if (!norm) throw new Error('Expected visible toolbar text');
    return sample.map(v => (v - mean) / norm);
}

// Optional second run on an API 34+ emulator configured for gesture navigation.
async function stackGestures() {
    const [, width, height] = Array.from(adb('shell', 'wm', 'size').matchAll(/(\d+)x(\d+)/g)).at(-1).map(Number);
    const y = Math.floor(height * 0.56);
    async function drag(cancel, toolbar) {
        function move(kind, fraction) {
            const x = Math.max(1, Math.floor(width * fraction));
            input('motionevent', kind, toolbar ? width - 1 - x : x, y);
        }
        move('DOWN', 0);
        try {
            for (const x of [0.04, 0.09, 0.18, 0.32, 0.48]) move('MOVE', x);
            console.log(cancel ? 'Cancelling preview' : 'Completing preview');
            await wait(750);
            if (toolbar) {
                const preview = toolbarSample(toolbar.bounds);
                const match = preview.reduce((sum, v, i) => sum + v * toolbar.sample[i], 0);
                console.log('Back preview toolbar correlation', match);
                if (!(match > 0.75)) throw new Error('Back preview toolbar missing or shifted');
            }
            if (cancel) {
                for (const x of [0.27, 0.1, 0.02, 0]) move('MOVE', x);
            }
        } finally {
            move('UP', cancel ? 0 : 0.66);
        }
        await wait(600);
    }
    await tap(/^Open detail$/);
    await tap(/^Save draft$/);
    await tap(/^Review note$/);
    await find(/^Draft 42$/);
    await drag(true);
    await find(/^Return to draft$/);
    await drag(false);
    await find(/^Review note$/);
    await find(/^Draft 42$/);
    await drag(false);
    await find(/^Open detail$/);
    // Drag both the WebView and a full-screen native root from the right.
    await tap(/^Tasks$/);
    const newTask = /^\+ New task$/i;
    const bounds = (await find(newTask)).bounds.match(/\d+/g).map(Number);
    await wait(450);
    const toolbar = { bounds, sample: toolbarSample(bounds) };
    await tap(newTask);
    await find(/^Task title$/, 'content-desc');
    await drag(true, toolbar);
    await find(/^Task title$/, 'content-desc');
    await drag(false, toolbar);
    await find(/^\+ New task$/i);
    await drag(false);
    await find(/^Open detail$/);
    console.log('Native stack gestures passed');
}

adb('shell', 'am', 'start', '-S', '-W', '-n', app + '/dev.crossbind.app.CrossbindActivity');
if (process.argv.includes('--standalone-tasks')) {
    await testTasks(true);
    process.exit(0);
}
await find(/^Ready$/);
const adapters = ['React', 'Vue', 'Svelte'].filter(name => process.argv.includes('--' + name.toLowerCase()));
if (process.argv.includes('--row-press')) {
    await testRowPress();
    if (!process.argv.includes('--picture-rows') && !process.argv.includes('--row-update')) process.exit(0);
}
if (process.argv.includes('--picture-rows')) {
    await testPictureRows();
    if (!process.argv.includes('--row-update')) process.exit(0);
}
if (process.argv.includes('--row-update')) {
    await testRowUpdate();
    if (!process.argv.includes('--tasks')) process.exit(0);
}
if (process.argv.includes('--tasks')) {
    await testTasks();
    if (!process.argv.includes('--widgets')) process.exit(0);
}
if (process.argv.includes('--widgets')) {
    await testWidgets();
    if (!process.argv.includes('--controls')) process.exit(0);
}
if (process.argv.includes('--accessibility')) {
    await testAccessibility();
    if (!process.argv.includes('--gestures')) process.exit(0);
}
if (process.argv.includes('--gestures')) {
    await testGestures();
    if (!process.argv.includes('--layout')) process.exit(0);
}
if (process.argv.includes('--styles')) {
    await testStyles();
    if (!process.argv.includes('--layout')) process.exit(0);
}
if (process.argv.includes('--layout')) {
    await testLayout();
    if (!adapters.length && !process.argv.includes('--controls') && !process.argv.includes('--renderer')) process.exit(0);
}
if (process.argv.includes('--controls')) {
    await testControls();
    if (!adapters.length && !process.argv.includes('--renderer')) process.exit(0);
}
if (adapters.length) {
    for (const name of adapters) await testAdapter(name);
    if (!process.argv.includes('--renderer')) process.exit(0);
}
if (process.argv.includes('--renderer')) {
    await testRenderer();
    process.exit(0);
}
if (process.argv.includes('--reactive')) {
    await testReactiveSheet();
    process.exit(0);
}
if (process.argv.includes('--sheet') || process.argv.includes('--form')) {
    await testContentSheet();
    if (process.argv.includes('--sheet')) await testSheet();
    process.exit(0);
}
if (process.argv.includes('--stack-gestures')) {
    await stackGestures();
    process.exit(0);
}
await tap(/^Directory$/);
await tap(/^Inbox$/);
await find(/^Conversation 1$/);
await find(/^See you tomorrow$/);
await find(/^7$/);
const bounds = (await find(/^Conversation 1$/)).bounds.match(/\d+/g).map(Number);
const rowY = Math.floor((bounds[1] + bounds[3]) / 2);
input('swipe', bounds[2] - 10, rowY, bounds[0], rowY, 260);
await tap(/^Archive$/);
await find(/^Conversation 2$/);
await tap(/^Undo$/);
await find(/^Conversation 1$/);
const rowX = Math.floor((bounds[0] + bounds[2]) / 2);
input('swipe', rowX, rowY, rowX, rowY, 900);
await tap(/^New above$/);
await find(/^Conversation 10001$/);
await tap(/^Conversation 1$/);
await find(/^Selected chat-0 at 1$/);
await tap(/^Directory$/);
await tap(/^Inbox$/);
await find(/^Conversation 1$/);
await tap(/^Go to 5001$/);
await find(/^Thanks for the update$/);
await tap(/^Conversation 5001$/);
await find(/^Selected chat-5000 at 5000$/);
await tap(/^Directory$/);
await tap(/^Inbox$/);
await find(/^Conversation 1$/);
await tap(/^Favorites$/);
await find(/^Pinned$/);
await tap(/^Starred record$/);
await find(/^Selected favorite at 0$/);
await tap(/^Directory$/);
const first = await find(/^Record 1$/);
const jump = await find(/^Go to 5001$/);
const [left, top, right] = first.bounds.match(/\d+/g).map(Number);
const bottom = Number(jump.bounds.match(/\d+/g)[1]);
const x = Math.floor((left + right) / 2);
const inset = Math.round((bottom - top) / 10);
for (const older of [true, false]) {
    await tap(/^Go to 5001$/);
    await find(/^Record 5001$/);
    const start = older ? top + inset : bottom - inset;
    const end = older ? bottom - inset : top + inset;
    let crossed = false;
    for (let attempt = 0; attempt < 5 && !crossed; attempt++) {
        for (let i = 0; i < 3; i++) {
            input('swipe', x, start, x, end, 105);
            await wait(300);
        }
        const record = await find(/^Record \d+$/);
        const index = Number(record.text.slice('Record '.length)) - 1;
        console.log('Directory first visible index', index);
        crossed = older ? index < 4925 : index >= 5075;
    }
    if (!crossed) throw new Error('Directory did not scroll past the initial window');
}
await tap(/^Go to 5001$/);
await find(/^Group 51$/);
await tap(/^Record 5001$/);
await find(/^Selected 5000 at 5000$/);
await tap(/^Directory$/);
await tap(/^Favorites$/);
await tap(/^Starred record$/);
await find(/^Selected favorite at 0$/);
await tap(/^Directory$/);
await tap(/^Close$/);
await tap(/^Edit$/i);
await find(/^action edit$/);
await tap(/^Saved$/);
await find(/^tab saved$/);
await tap(/^Open detail$/);
await find(/^Go back$/);
await tap(/^Save draft$/);
await tap(/^Review note$/);
await find(/^Draft 42$/);
input('keyevent', 'BACK');
await find(/^Review note$/);
await find(/^Draft 42$/);
input('keyevent', 'BACK');
await find(/^Open detail$/);
await tap(/^Open sheet$/);
await find(/^Choose folder$/);
input('keyevent', 'BACK');
await find(/^Cancelled$/);
await tap(/^Browse 10,000 native rows$/);
await tap(/^Record 2$/);
await find(/^1$/);
await tap(/^Pick date$/);
await tap(/^OK$/i);
await find(/^\d{4}-\d{2}-\d{2}$/);
console.log('Native UI interactions passed');
