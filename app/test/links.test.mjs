import assert from 'node:assert/strict';
import test from 'node:test';
import { linkOf, tvLinkOf } from '../e2e/links.mjs';

const newId = () => 'Abc_123-xyz';

test("a link names a session by its id, or by one of the run's own names", () => {
    assert.equal(linkOf('k3J_9-z', { isAndroid: true, newId }), 'https://crossbind.dev/open/?s=k3J_9-z');
    assert.equal(linkOf('k3J_9-z', { isAndroid: false, newId }), 'dev.crossbind.lab://open?s=k3J_9-z');
    assert.equal(linkOf('unlisted', { isAndroid: false, newId }), 'dev.crossbind.lab://open?s=Abc_123-xyz');
    assert.equal(linkOf('none', { isAndroid: true, newId }), 'https://crossbind.dev/open/?s=no-session');
});

test("a TV's link names its code, on Android as its QR code does", () => {
    assert.equal(tvLinkOf('NPCC-CNQN', { isAndroid: true }), 'https://crossbind.dev/tv?code=NPCC-CNQN');
    assert.equal(tvLinkOf('NPCC-CNQN', { isAndroid: false }), 'dev.crossbind.lab://tv?code=NPCC-CNQN');
});

test("a session of any other character is refused: Android's link goes through the device's shell", () => {
    for (const session of ["x' ; reboot ; '", 'a b', 'a;b', '$(id)', 'a`id`', 'a&b', 'a\nb', '', 42]) {
        assert.throws(() => linkOf(session, { isAndroid: true, newId }), /a session's id/, JSON.stringify(session));
    }
});
