import assert from 'node:assert/strict';
import test from 'node:test';
import { ownPids } from '../e2e/copies.mjs';

const WINDOWS_APPS = 'C:\\Program Files\\WindowsApps';

test("an MSIX's processes are those under its package's location, and an app its user installed is none of them", () => {
    const processes = [
        { pid: 1, path: `${WINDOWS_APPS}\\dev.crossbind.app_1.0.0.0_x64__8wekyb3d8bbwe\\crossbind.exe` },
        { pid: 2, path: `${WINDOWS_APPS}\\dev.crossbind.app.e2e_1.0.0.0_x64__8wekyb3d8bbwe\\crossbind.exe` },
        { pid: 3, path: 'C:\\Users\\someone\\AppData\\Local\\Programs\\crossbind\\crossbind.exe' },
        { pid: 4, path: null },
    ];
    assert.deepEqual(ownPids(processes, `${WINDOWS_APPS}\\dev.crossbind.app.e2e_1.0.0.0_x64__8wekyb3d8bbwe\\`, { isCaseBlind: true }), [2]);
});

test("a Windows build's processes are its executable's, whatever the case of its path", () => {
    const processes = [
        { pid: 7, path: 'd:\\a\\crossbind\\app\\dist\\crossbind-win32-x64\\crossbind.exe' },
        { pid: 8, path: `${WINDOWS_APPS}\\dev.crossbind.app_1.0.0.0_x64__8wekyb3d8bbwe\\crossbind.exe` },
    ];
    assert.deepEqual(ownPids(processes, 'D:\\a\\crossbind\\app\\dist\\crossbind-win32-x64\\crossbind.exe', { isCaseBlind: true }), [7]);
});

test("on macOS and Linux a process's command starts with the test build's executable", () => {
    const processes = [
        { pid: 5, path: '/w/app/dist/crossbind.app/Contents/MacOS/crossbind -psn_0_1' },
        { pid: 6, path: '/Applications/crossbind.app/Contents/MacOS/crossbind' },
    ];
    assert.deepEqual(ownPids(processes, '/w/app/dist/crossbind.app/Contents/MacOS/crossbind'), [5]);
});
