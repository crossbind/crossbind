import { test } from 'node:test';
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BACK_RUN = join(import.meta.dirname, '../../extensions/preview/native/android/dev/crossbind/extension/preview/BackRun.java');
const HARNESS = `package dev.crossbind.extension.preview;
public class Harness {
    static void expect(boolean expected, BackRun run, int entry) {
        assert run.isHeld(entry) == expected : "a Back from the entry " + entry + " was not " + expected;
    }
    public static void main(String[] args) {
        BackRun within = new BackRun();
        for (int entry = 9; entry > 0; entry -= 1) expect(false, within, entry);

        BackRun opensAnother = new BackRun();
        expect(false, opensAnother, 2);
        expect(false, opensAnother, 4);
        expect(true, opensAnother, 6);

        BackRun pushesAgain = new BackRun();
        expect(false, pushesAgain, 5);
        expect(false, pushesAgain, 5);
        expect(false, pushesAgain, 3);
        expect(false, pushesAgain, 3);
        expect(true, pushesAgain, 3);

        BackRun touched = new BackRun();
        for (int times = 0; times < 5; times += 1) {
            expect(false, touched, 3);
            expect(false, touched, 3);
            touched.end();
        }
    }
}`;

test('a page holds no more than two Backs in a row, and one that goes further back or a touch starts anew', (t) => {
    const java = spawnSync('java', ['-XshowSettings:properties', '-version'], { encoding: 'utf8' });
    const home = java.stderr?.match(/java\.home = (.+)/)?.[1]?.trim();
    const javac = home && join(home, 'bin', process.platform === 'win32' ? 'javac.exe' : 'javac');
    if (!javac || !existsSync(javac)) return t.skip('requires a JDK');
    const directory = mkdtempSync(join(tmpdir(), 'crossbind-back-run-'));
    t.after(() => rmSync(directory, { recursive: true, force: true }));
    const harness = join(directory, 'Harness.java');
    writeFileSync(harness, HARNESS);
    execFileSync(javac, ['-d', directory, harness, BACK_RUN], { timeout: 60000 });
    execFileSync('java', ['-ea', '-cp', directory, 'dev.crossbind.extension.preview.Harness'], { timeout: 30000 });
});
