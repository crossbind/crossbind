import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { ACCOUNTS, newId, standInCloud } from '../../e2e/app-projects/e2e/cloud.mjs';
import { CLOUD_PORT, RUN_PORT, SNAPSHOTS_PORT } from './test-build.mjs';

// Executed by the served snapshot, with its own origin and token. A project
// cannot approve a later launch or see Lab's account, even while it has XR.
async function projectProbe(endpoint) {
    const results = {};
    try {
        const { invoke } = await import('/__crossbind/app.js');
        for (const name of ['preview.account', 'preview.open', 'openxr.supported', 'openxr.start', 'openxr.end']) {
            try {
                results[name] = await invoke(name, { immersive: true });
            } catch (error) {
                results[name] = error.message;
            }
        }
    } catch (error) {
        results.failure = error.message;
    }
    await fetch(endpoint, { method: 'POST', body: JSON.stringify(results) });
}

function checkProject(results, role) {
    assert.ok(!results.failure, results.failure);
    for (const name of ['preview.account', 'preview.open', 'openxr.supported', 'openxr.start', 'openxr.end']) {
        if (role === 'project-xr' && name.startsWith('openxr.')) continue;
        assert.ok(results[name]?.includes('role ' + role + ' does not reach ' + name + ','), name + ' did not enforce ' + role);
    }
    if (role === 'project-xr') {
        assert.equal(results['openxr.supported'], false);
        assert.match(results['openxr.start'], /needs an XR headset with head tracking/);
        assert.match(results['openxr.end'], /session does not belong to this page/);
    }
}

export async function previewHarness({ openLink }) {
    const cloud = await standInCloud({ apiPort: CLOUD_PORT, snapshotsPort: SNAPSHOTS_PORT });
    cloud.approve(ACCOUNTS.main);
    const endpoint = 'http://127.0.0.1:' + RUN_PORT + '/report';
    const snapshot = cloud.snapshot(ACCOUNTS.main, { id: newId(), name: 'Hybrid Lab' }, {
        'crossbind-lab.json': JSON.stringify({ version: 1, presentation: 'hybrid' }),
        'index.html': '<!doctype html><meta charset="utf-8"><script type="module">(' + projectProbe.toString() + ')(' + JSON.stringify(endpoint) + ')</script>',
    });
    const roles = [];
    let failure;
    const api = createServer(async (request, response) => {
        const origin = request.headers.origin;
        const allowed = request.url === '/report'
            ? /^http:\/\/[a-z0-9-]+\.localhost$/.test(origin)
            : origin === 'https://appassets.androidplatform.net';
        if (!allowed) return response.writeHead(403).end();
        response.setHeader('access-control-allow-origin', origin);
        response.setHeader('content-type', 'application/json');
        try {
            assert.equal(request.method, 'POST');
            let text = '';
            for await (const part of request) {
                text += part;
                assert.ok(text.length < 8192);
            }
            const payload = JSON.parse(text);
            if (request.url === '/step') return response.end(JSON.stringify({ roles, session: snapshot.id, failure }));
            if (request.url === '/sign-in') {
                const page = new URL(payload.page);
                assert.equal(page.origin, cloud.env.CROSSBIND_CLOUD_URL);
                assert.equal(page.pathname, '/app/sign-in');
                const answer = await fetch(page, { redirect: 'manual' });
                const redirect = answer.headers.get('location');
                assert.match(redirect, /^dev\.crossbind\.lab:\/\/signed-in\?code=[A-Za-z0-9_-]{43}&state=[A-Za-z0-9_-]{43}$/);
                await openLink(redirect);
            } else if (request.url === '/report') {
                const role = roles.length === 1 ? 'project-xr' : 'project';
                try {
                    checkProject(payload, role);
                    roles.push(role);
                } catch (error) {
                    failure = error.message;
                }
                // A link without a session ends the current origin and loads Lab again.
                await openLink('dev.crossbind.lab://open');
            } else throw new Error('Unknown emulator test route.');
            response.end('{}');
        } catch (error) {
            failure = error.message;
            response.end(JSON.stringify({ failure }));
        }
    });
    try {
        api.listen(RUN_PORT, '127.0.0.1');
        await once(api, 'listening');
    } catch (error) {
        cloud.close();
        throw error;
    }
    return {
        close() {
            api.close();
            cloud.close();
        },
    };
}
