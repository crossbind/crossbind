import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nearest } from '../page.js';

// Lab's wide page on a TV, 960 by 540: the menu, a list beside it and a step's bench.
const box = (left, top, width, height) => ({
    left, top, right: left + width, bottom: top + height,
});
const MENU = ['Learn', 'Playground', 'Projects', 'Settings'].map((name, index) => [name, box(10, 59 + index * 34, 175, 32)]);
const LIST = ['1.1', '1.2', '1.3', '1.4'].map((name, index) => [name, box(212, 122 + index * 44, 688, 44)]);
const BENCH = [
    ['native.h', box(555, 0, 68, 40)], ['main.js', box(700, 0, 60, 40)], ['code', box(544, 41, 416, 308)], ['Run', box(560, 360, 64, 32)], ['Reset', box(642, 360, 40, 32)],
];
function press(controls, from, key, together = []) {
    const others = controls.filter(([name]) => name !== from);
    const found = nearest(new Map(controls).get(from), others.map(([, rect]) => rect), key, (index) => together.includes(others[index][0]));
    return found === -1 ? null : others[found][0];
}

test('Right leaves the menu for the control beside it, and Left comes back', () => {
    const page = [...LIST, ...MENU];
    assert.equal(press(page, 'Learn', 'ArrowRight'), '1.1');
    assert.equal(press(page, 'Settings', 'ArrowRight'), '1.2');
    assert.equal(press(page, '1.1', 'ArrowLeft'), 'Projects');
    assert.equal(press(page, '1.4', 'ArrowLeft'), 'Settings');
});

test('Up and Down stay in their column, and stop at its ends', () => {
    const page = [...LIST, ...MENU];
    assert.equal(press(page, 'Learn', 'ArrowDown'), 'Playground');
    assert.equal(press(page, '1.2', 'ArrowDown'), '1.3');
    assert.equal(press(page, '1.2', 'ArrowUp'), '1.1');
    assert.equal(press(page, 'Settings', 'ArrowDown'), null);
    assert.equal(press(page, 'Learn', 'ArrowUp'), null);
    assert.equal(press(page, '1.1', 'ArrowRight'), null);
});

test('a bench is walked from its files to Run and back', () => {
    assert.equal(press(BENCH, 'main.js', 'ArrowDown'), 'code');
    assert.equal(press(BENCH, 'code', 'ArrowDown'), 'Run');
    assert.equal(press(BENCH, 'Run', 'ArrowRight'), 'Reset');
    assert.equal(press(BENCH, 'Reset', 'ArrowLeft'), 'Run');
    assert.equal(press(BENCH, 'Run', 'ArrowUp'), 'code');
    assert.equal(press(BENCH, 'code', 'ArrowUp'), 'native.h');
});

test('a link in a text is on the way between what lies over and under it', () => {
    const text = [['back', box(224, 12, 42, 32)], ['link', box(362, 366, 90, 18)], ['next', box(212, 492, 314, 52)]];
    const names = text.map(([name]) => name);
    const page = [...text, ...MENU];
    assert.equal(press(page, 'back', 'ArrowDown', names), 'link');
    assert.equal(press(page, 'link', 'ArrowDown', names), 'next');
    assert.equal(press(page, 'link', 'ArrowUp', names), 'back');
    assert.equal(press(page, 'Settings', 'ArrowDown'), null);
});
