import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chosenSideIn } from '../e2e/tab-side.mjs';

const [WIDTH, HEIGHT, HEAD] = [40, 100, 138];
const [GREEN, GRAY] = [[0x34, 0x65, 0x16, 255], [0x99, 0x99, 0x99, 255]];

// A screen as simctl writes one, its first row the top one, gray but for a green dot.
function screenWith(dot) {
    const bmp = Buffer.alloc(HEAD + WIDTH * HEIGHT * 4);
    bmp.writeUInt32LE(HEAD, 10);
    bmp.writeInt32LE(WIDTH, 18);
    bmp.writeInt32LE(-HEIGHT, 22);
    bmp.writeUInt16LE(32, 28);
    for (let at = 0; at < WIDTH * HEIGHT; at += 1) bmp.set(at === dot.y * WIDTH + dot.x ? GREEN : GRAY, HEAD + at * 4);
    return bmp;
}

test('names the side of the screen the chosen tab is on', () => {
    assert.equal(chosenSideIn(screenWith({ x: 5, y: 95 })), 'left');
    assert.equal(chosenSideIn(screenWith({ x: 35, y: 95 })), 'right');
});

test("takes no green of the page above the tabs for the chosen tab's", () => {
    assert.equal(chosenSideIn(screenWith({ x: 5, y: 50 })), null);
});
