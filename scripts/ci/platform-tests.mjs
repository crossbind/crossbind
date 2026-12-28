import fs from 'node:fs';
import { run } from 'node:test';
import { spec } from 'node:test/reporters';

// Run package tests alongside the fixtures that set up their compilers and packaging tools.
const extensionGroups = {
    'android-tv': 'portable',
    cocos: 'darwin',
    defold: 'darwin',
    fastly: 'portable',
    figma: 'web',
    freebsd: 'portable',
    harmonyos: 'portable',
    lambda: 'native',
    obsidian: 'web',
    quickjs: 'darwin',
    'raspberry-pi': 'portable',
    'steam-deck': 'portable',
    tv: 'web',
    tvos: 'darwin',
    unity: 'darwin',
    unreal: 'native',
    uxp: 'darwin',
    vercel: 'native',
    visionos: 'darwin',
    vscode: 'native',
    watchos: 'darwin',
    'wear-os': 'portable',
    'web-extension': 'web',
};

// Each test file belongs to one job. New platforms start on Linux unless they need a toolchain.
export function groupFor(file) {
    const [directory, platform] = file.split('/');
    if (directory === 'extensions') return extensionGroups[platform] ?? 'portable';
    if (directory === 'core' && platform === 'mobile') return 'darwin';
    if (['platform-apple', 'platform-cocos', 'platform-defold', 'platform-quickjs', 'platform-steam', 'platform-unity'].includes(platform))
        return 'darwin';
    // UXP header discovery is portable. The host probe builds a macOS addon.
    if (file === 'e2e/platform-uxp/run.test.mjs') return 'darwin';
    // Reuse the real plugin ZIP in test-platform-windows.yml before its artifact upload.
    if (file === 'e2e/platform-unreal/verify.test.mjs') return 'win64';
    if (platform === 'platform-web') return 'web';
    // Function fixtures exercise the same zip and unzip tools as the standalone packages.
    if (['platform-lambda', 'platform-vercel', 'platform-vscode'].includes(platform)) return 'native';
    return 'portable';
}

export function platformFiles() {
    const patterns = [
        'e2e/platform-*/**/*.test.mjs',
        'e2e/platform-apple/check.mjs',
        'core/mobile/test/{apple-archive,swiftui*}.test.{js,mjs}',
        'extensions/app/test/devices*.test.{js,mjs}',
        ...Object.keys(extensionGroups).map((name) => `extensions/${name}/test/**/*.test.{js,mjs}`),
    ];
    return fs
        .globSync(patterns, { exclude: ['**/node_modules/**', '**/dist/**'] })
        .map((file) => file.replaceAll('\\', '/'))
        .sort();
}

if (import.meta.main) {
    const group = process.argv[2];
    const files = platformFiles().filter((file) => groupFor(file) === group);
    if (!files.length) throw new Error('No platform tests for ' + group);
    console.log(files.join('\n'));
    // Several files invoke the CLI in the same fixture directory, particularly the TV tests.
    const results = run({ files, concurrency: 1 });
    results.on('test:fail', () => {
        process.exitCode = 1;
    });
    results.on('test:pass', (event) => {
        if (event.skip) {
            console.error('Unexpected skip in ' + event.name + ' (' + event.skip + ')');
            process.exitCode = 1;
        }
    });
    results.compose(spec).pipe(process.stdout);
}
