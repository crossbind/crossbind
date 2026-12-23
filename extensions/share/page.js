import { method } from '@crossbind/core-mobile/page';

const send = method('share.share', { text: 'string?', files: 'strings?', title: 'string?' });

export async function share(options) {
    if (options?.text === undefined && options?.files === undefined) throw new TypeError('share.share requires text or files.');
    return send(options);
}
