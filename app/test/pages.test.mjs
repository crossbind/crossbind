import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load, view } from './rendered.mjs';

const { h, render } = await load('preact');
const { useState } = await load('preact/hooks');
const { usePages } = await load('/src/pages.js');

let pages;
function Area() {
    const [open, setOpen] = useState(null);
    pages = usePages({ isShown: true });
    if (open) return h('div', { ref: pages.root }, h('button', null, 'Back'));
    return h('div', { ref: pages.root }, ['first', 'second'].map((name) => h('button', { key: name, onClick: () => pages.open(() => setOpen(name), () => setOpen(null)) }, name)));
}

// Opens the second row, which its user reached by `how`, goes back, and gives the text of what took the focus.
function focusedAfterBack(how) {
    view.scrollTo = () => {};
    render(null, view);
    render(h(Area), view);
    let focused = null;
    const { HTMLElement } = view.ownerDocument.defaultView;
    HTMLElement.prototype.focus = function focus() { focused = this.textContent; };
    const rows = view.querySelectorAll('button');
    for (const row of rows) row.matches = (selector) => selector === ':focus-visible' && how === 'keyboard' && row === rows[1];
    rows[1].click();
    assert.equal(view.textContent, 'Back');
    pages.back();
    assert.equal(view.textContent, 'firstsecond');
    return focused;
}

test('Back gives a keyboard and a remote the row that opened the page, and a touch no focus', () => {
    assert.equal(focusedAfterBack('keyboard'), 'second');
    assert.equal(focusedAfterBack('touch'), null);
});
