import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import { afterAll, describe, expect, test, vi } from 'vitest';
import { windowsSigner } from '@crossbind/extension-windows/signing';
import dockerExec from '@crossbind/extension-docker-exec';

vi.mock('../../../extensions/docker/pull.js', () => ({ pullImage: vi.fn() }));

const root = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-windows-signing-')));
const keystore = upath.join(root, 'key.p12');
const certfile = upath.join(root, 'chain.p7b');
fs.writeFileSync(keystore, 'key');
fs.writeFileSync(certfile, 'chain');
afterAll(() => fs.rmSync(root, { recursive: true, force: true }));

describe('the key that signs a Windows app', () => {
    test('is none without a store type, so the app is not signed', () => {
        expect(windowsSigner({})).toBeNull();
    });

    test('keeps cloud credentials out of the arguments and file mounts', () => {
        const { options } = windowsSigner({
            WINDOWS_SIGNING_STORETYPE: 'trustedsigning', WINDOWS_SIGNING_KEYSTORE: 'weu.codesigning.azure.net',
            WINDOWS_SIGNING_ALIAS: 'account/profile', WINDOWS_SIGNING_STOREPASS: 'token',
        });
        expect(options.mounts).toEqual([]);
        expect(options.env).toEqual({});
        expect(options.secrets).toEqual({
            CROSSBIND_WINDOWS_SIGNING_STORETYPE: 'trustedsigning', CROSSBIND_WINDOWS_SIGNING_KEYSTORE: 'weu.codesigning.azure.net',
            CROSSBIND_WINDOWS_SIGNING_ALIAS: 'account/profile', CROSSBIND_WINDOWS_SIGNING_STOREPASS: 'token',
        });
    });

    test('stops the build for a key without a store type, a hardware token, or a key file that is not there', () => {
        expect(() => windowsSigner({ WINDOWS_SIGNING_STOREPASS: 'pass' }))
            .toThrow('CROSSBIND_WINDOWS_SIGNING_STOREPASS is set without CROSSBIND_WINDOWS_SIGNING_STORETYPE');
        expect(() => windowsSigner({ WINDOWS_SIGNING_STORETYPE: 'YUBIKEY' }))
            .toThrow("is a hardware token, which crossbind's windows container does not reach");
        expect(() => windowsSigner({ WINDOWS_SIGNING_STORETYPE: 'PKSC12' }))
            .toThrow('CROSSBIND_WINDOWS_SIGNING_STORETYPE PKSC12 is no store type jsign takes: PKCS12, JKS, JCEKS, AWS');
        expect(() => windowsSigner({ WINDOWS_SIGNING_STORETYPE: 'PKCS12' }))
            .toThrow('CROSSBIND_WINDOWS_SIGNING_KEYSTORE names nothing, which is no file.');
        expect(() => windowsSigner({ WINDOWS_SIGNING_STORETYPE: 'TRUSTEDSIGNING', WINDOWS_SIGNING_CERTFILE: upath.join(root, 'missing.p7b') }))
            .toThrow('which is no file');
    });
});

test('mounts a certificate and key read-only for just one operation, including with docker-exec', () => {
    const { options, script } = windowsSigner({
        WINDOWS_SIGNING_STORETYPE: 'PKCS12', WINDOWS_SIGNING_KEYSTORE: keystore,
        WINDOWS_SIGNING_CERTFILE: certfile, WINDOWS_SIGNING_STOREPASS: 'fake secret',
    });
    expect(options.mounts.map(item => ({ ...item, host: upath.normalize(item.host) }))).toEqual([keystore, certfile].map(host => ({ host, isReadOnly: true, temporary: true })));
    expect(upath.normalize(options.env.CROSSBIND_WINDOWS_SIGNING_KEYSTORE)).toBe(keystore);
    expect(upath.normalize(options.env.CROSSBIND_WINDOWS_SIGNING_CERTFILE)).toBe(certfile);
    const command = dockerExec().runner({
        image: 'image', argv: ['sh', script, 'app.exe'], cwd: '/build', env: options.env, secrets: Object.keys(options.secrets),
        mounts: options.mounts.map(item => ({ ...item, container: '/keys/' + upath.basename(item.host) })),
    });
    expect(command.slice(0, 3)).toEqual(['docker', 'run', '--rm']);
    expect(command).toContain(options.mounts[0].host + ':/keys/key.p12:ro');
    expect(command).toContain('CROSSBIND_WINDOWS_SIGNING_STOREPASS');
    expect(command.join(' ')).not.toContain('fake secret');
});

// jsign.sh runs in the image's POSIX shell; here a stand-in jsign prints what it is given.
describe.skipIf(process.platform === 'win32')("the image's signing script", () => {
    test('passes each variable as one argument, and the passwords by name alone', async () => {
        const { execFileSync } = await vi.importActual('node:child_process');
        const bin = fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-jsign-'));
        fs.writeFileSync(upath.join(bin, 'jsign'), '#!/bin/sh\nprintf "%s\\n" "$@"\n', { mode: 0o755 });
        const secret = 'a pass with $HOME, * and "quotes"';
        try {
            const out = execFileSync('sh', [windowsSigner({ WINDOWS_SIGNING_STORETYPE: 'TRUSTEDSIGNING' }).script, 'C:\\no such.exe'], {
                encoding: 'utf8',
                env: {
                    PATH: `${bin}:${process.env.PATH}`,
                    CROSSBIND_WINDOWS_SIGNING_STORETYPE: 'PKCS12',
                    CROSSBIND_WINDOWS_SIGNING_KEYSTORE: '/run/crossbind/signing/keystore',
                    CROSSBIND_WINDOWS_SIGNING_ALIAS: 'crossbind e2e',
                    CROSSBIND_WINDOWS_SIGNING_STOREPASS: secret,
                },
            });
            expect(out.split('\n').slice(0, -1)).toEqual([
                '--quiet', '--storetype', 'PKCS12', '--keystore', '/run/crossbind/signing/keystore', '--alias', 'crossbind e2e',
                '--storepass', 'env:CROSSBIND_WINDOWS_SIGNING_STOREPASS', '--tsmode', 'RFC3161', '--tsaurl', 'http://timestamp.digicert.com',
                'C:\\no such.exe',
            ]);
        } finally {
            fs.rmSync(bin, { recursive: true, force: true });
        }
    });

    test('signs the uninstaller and the setup program as NSIS writes them, when crossbind defines SIGNER', () => {
        const script = fs.readFileSync(upath.join(import.meta.dirname, '..', '..', '..', 'extensions', 'nsis', 'installer.nsi'), 'utf8');
        expect(script).toContain('!ifdef SIGNER\n  !uninstfinalize \'sh "${SIGNER}" "%1"\' = 0\n  !finalize \'sh "${SIGNER}" "%1"\' = 0\n!endif');
    });
});
