import { strToU8 } from 'fflate';
import { hex, sha } from './sign.js';

async function authenticate(options) {
    const publicKey = PublicKeyCredential.parseRequestOptionsFromJSON(options);
    return (await navigator.credentials.get({ publicKey })).toJSON();
}

// Only the hosting page selects the flow. A failed redemption must never
// prompt for a second credential or sign a different revision.
export async function approvedRevision({ approval, digest }, post, verify = authenticate) {
    let job;
    if (approval === undefined) {
        const { options } = await post({ start: true });
        job = await post({ credential: await verify(options) });
    } else {
        if (!/^[a-f0-9]{64}$/.test(approval) || !/^[a-f0-9]{64}$/.test(digest)) {
            throw new Error('Approval unavailable. Reload the review page.');
        }
        job = await post({ approval });
        if (job.digest !== digest) throw new Error('Revision mismatch.');
    }
    if (hex(await sha(strToU8(JSON.stringify(job.files)))) !== job.digest) throw new Error('Revision mismatch.');
    return job;
}
