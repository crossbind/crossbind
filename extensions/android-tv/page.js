import { device } from '@crossbind/core-app-page';

// A TV's remote, whose arrows the page gets as arrow keys: each moves to the nearest control that way, and scrolls to it by
// steps. WebView's own stops beside an area that scrolls. A field the arrows reach waits for OK, as the screen's keyboard
// would take the arrows.
const CONTROLS = 'button, select, textarea, input, summary, a[href], [tabindex]';
// What only a script focuses: an area that scrolls is a stop where it has text alone, and nothing else is.
const AREAS = '[tabindex="-1"]';
// The inputs nobody types in.
const PRESSED = 'input:is([type="button"], [type="checkbox"], [type="color"], [type="file"], [type="image"], [type="radio"], [type="range"], [type="reset"], [type="submit"])';
// What one press scrolls, of the area's height.
const STEP = 0.5;
// How much lying aside of the way counts beside the distance: less in a text, whose links lie anywhere on a line.
const ASIDE = Object.freeze({ across: 2, down: 0.5 });
// And how much its nearer edge does, between two as near.
const EDGE = 0.01;

const AHEAD = Object.freeze({
    ArrowUp: (from, to) => from.top - to.bottom,
    ArrowDown: (from, to) => to.top - from.bottom,
    ArrowLeft: (from, to) => from.left - to.right,
    ArrowRight: (from, to) => to.left - from.right,
});
const isVertical = (key) => key === 'ArrowUp' || key === 'ArrowDown';

// The place in `rects` of the nearest one `key` leads to, or -1: up and down in the same column alone, or beside it
// where `isTogether` says the two scroll as one.
export function nearest(from, rects, key, isTogether = () => false) {
    const [start, end] = isVertical(key) ? ['left', 'right'] : ['top', 'bottom'];
    const weight = isVertical(key) ? ASIDE.down : ASIDE.across;
    let found = -1;
    let least = Infinity;
    rects.forEach((to, index) => {
        const ahead = AHEAD[key](from, to);
        const aside = Math.max(0, to[start] - from[end], from[start] - to[end]);
        // Neighbours' borders may share a pixel.
        if (ahead < -1 || (isVertical(key) && aside > 0 && !isTogether(index))) return;
        const edge = Math.min(Math.abs(to[start] - from[start]), Math.abs(to[end] - from[end]));
        const cost = ahead + weight * aside + EDGE * edge;
        if (cost < least) {
            found = index;
            least = cost;
        }
    });
    return found;
}

const isField = (element) => element.matches('textarea, input') && !element.matches(PRESSED);
const doesScroll = (element) => element.scrollHeight > element.clientHeight && /auto|scroll/.test(getComputedStyle(element).overflowY);

// The area that scrolls what has the focus: itself, or the closest around it.
function scrollerOf(element) {
    for (let area = element; area; area = area.parentElement) if (doesScroll(area)) return area;
    return null;
}

// A link's first line, where it takes several.
const rectOf = (element) => element.getClientRects()[0];
const within = (value, least, most) => Math.min(Math.max(value, least), most);
const screenRect = ({ left, top, right, bottom }) => ({
    left: within(left, 0, innerWidth), top: within(top, 0, innerHeight), right: within(right, 0, innerWidth), bottom: within(bottom, 0, innerHeight),
});

// Whether its middle shows, over which nothing lies.
function isShown(element) {
    const { left, top, right, bottom } = screenRect(rectOf(element));
    const hit = document.elementFromPoint((left + right) / 2, (top + bottom) / 2);
    return hit !== null && element.contains(hit);
}

// The field that waits for OK.
let waiting = null;

function release() {
    if (waiting) waiting.readOnly = false;
    waiting = null;
}

function hold(field) {
    if (!isField(field) || field.readOnly) return;
    field.readOnly = true;
    waiting = field;
}

function focus(element) {
    hold(element);
    element.focus({ preventScroll: true });
    if (!element.matches(AREAS)) element.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}

// How far past its area's edge a control lies, that way.
function beyond(area, element, key) {
    const view = area.getBoundingClientRect();
    const { top, bottom } = rectOf(element);
    return key === 'ArrowDown' ? bottom - view.bottom : view.top - top;
}

function scrolled(area, key) {
    const before = area.scrollTop;
    area.scrollBy(0, (key === 'ArrowDown' ? STEP : -STEP) * area.clientHeight);
    return area.scrollTop !== before;
}

function controlsBeside(active) {
    const page = document.querySelector('dialog[open]') ?? document;
    const controls = [...page.querySelectorAll(CONTROLS)].filter((control) => control !== active && !control.disabled && rectOf(control));
    // An area is a stop of its own where none of its controls shows, for its text to scroll.
    return controls.filter((control) => !control.matches(AREAS)
        || (doesScroll(control) && !control.contains(active) && !controls.some((one) => one !== control && control.contains(one) && isShown(one))));
}

function move(key) {
    const active = document.activeElement === document.body ? null : document.activeElement;
    const controls = controlsBeside(active);
    if (!active) {
        const first = controls.find((control) => isShown(control) && !control.closest('nav')) ?? controls.find(isShown);
        if (first) focus(first);
        return;
    }
    const area = scrollerOf(active);
    const reached = controls.filter((control) => area?.contains(control) || isShown(control));
    const find = (isTogether) => reached[nearest(screenRect(rectOf(active)), reached.map(rectOf), key, (index) => isTogether(reached[index]))];
    const target = find((control) => area?.contains(control));
    const isFar = !target || !area?.contains(target) || beyond(area, target, key) > STEP * area.clientHeight;
    if (area && isVertical(key) && isFar && scrolled(area, key)) return;
    // With none in its column, any of the same page, as the Playground's samples over its files.
    const found = target ?? find((control) => control.closest('main') === active.closest('main'));
    if (found) focus(found);
}

// Has the remote's arrows walk the page on a TV, from here on. Anywhere else it does nothing.
export function takeArrows() {
    if (device.formFactor !== 'tv') return;
    let typed = null;
    let height = innerHeight;
    addEventListener('keydown', (event) => {
        if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        const isArrow = Object.hasOwn(AHEAD, event.key);
        const active = document.activeElement;
        if (waiting && event.key === 'Enter') {
            event.preventDefault();
            release();
            // The keyboard shows for a field that takes the focus.
            active.blur();
            active.focus();
            typed = active;
        } else if (waiting && event.key.length === 1) {
            release();
        } else if (event.key === 'Enter' && active.matches('[type="checkbox"], [type="radio"]')) {
            // A keyboard has the space bar for these.
            event.preventDefault();
            active.click();
        } else if (isArrow && (isVertical(event.key) || !active.matches('[type="range"]')) && (!isField(active) || active.readOnly)) {
            event.preventDefault();
            move(event.key);
        }
    });
    addEventListener('focusout', ({ target }) => target === waiting && release());
    addEventListener('pointerdown', release, true);
    // The page grows as the keyboard goes, and the arrows are the page's again.
    addEventListener('resize', () => {
        if (innerHeight > height && document.activeElement === typed) hold(typed);
        height = innerHeight;
    });
}
