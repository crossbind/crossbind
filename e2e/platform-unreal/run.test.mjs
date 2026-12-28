import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import test from 'node:test';
import { verifyReport } from './run.mjs';
import config from './crossbind.config.mjs';

test('the Win64 plugin never selects an ARM64 or non-Windows library', () => {
    const { runsOn } = config.extensions[0].outputs.unreal;
    const target = { platform: 'windows', arch: 'x64', buildType: 'release' };
    assert.ok(runsOn(target));
    assert.ok(!runsOn({ ...target, arch: 'arm64' }));
    assert.ok(!runsOn({ ...target, platform: 'linux' }));
    assert.ok(!runsOn({ ...target, buildType: 'debug' }));
});

test('the runtime bridge calls both native producers and returns each allocation to its owner', {
    skip: !['darwin', 'linux'].includes(process.platform),
}, () => {
    const result = execFileSync(process.execPath, ['run.mjs', '--host-only'], { cwd: import.meta.dirname, encoding: 'utf8' });
    assert.match(result, /PASS .*cpp\.(dylib|so)/);
    assert.match(result, /PASS .*rust\.(dylib|so)/);
});

test('rejects ARM64, an executable supplied as a library, mangled symbols and unstaged runtime DLLs', () => {
    const text = `  Machine: IMAGE_FILE_MACHINE_AMD64 (0x8664)
    IMAGE_FILE_DLL (0x2000)
Import {
  Name: KERNEL32.dll
}
Export {
  Name: probe_add
}
Export {
  Name: probe_free
}
Export {
  Name: probe_copy
}`;
    verifyReport(text);
    assert.throws(() => verifyReport(text.replace('AMD64', 'ARM64')), /x64 DLL/);
    assert.throws(() => verifyReport(text.replace('IMAGE_FILE_DLL', 'IMAGE_FILE_EXECUTABLE_IMAGE')), /x64 DLL/);
    assert.throws(() => verifyReport(text.replace('probe_add', '_probe_add')), /C exports/);
    assert.throws(() => verifyReport(text.replace('KERNEL32.dll', 'libc++.dll')), /runtime dependencies/);
});
