import crypto from 'node:crypto';
import path from 'node:path';

// The path Vite's own socket takes, as Vite joins it from its base and server.ws.path.
const socketPathOf = ({ base, server }) => (server.ws?.path ? path.posix.join(base, server.ws.path) : base);

// Whether a secret given equals the one expected, in a time that tells nothing of where they differ.
function isSameSecret(given, expected) {
    if (typeof given !== 'string' || typeof expected !== 'string') return false;
    const [a, b] = [Buffer.from(given), Buffer.from(expected)];
    return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// Whether a socket of a preview's dev server opens, by Vite's resolved config: Vite's ping on Vite's own socket path,
// where it closes at once and carries nothing, or one with Vite's token, which only a page that came through the gate
// holds, with an Origin or without one. A target no URL reads, as http://[/, opens none.
export default function isPreviewSocket({ url, headers }, config) {
    const target = URL.parse(url, 'http://preview');
    if (!target) return false;
    if (headers['sec-websocket-protocol'] === 'vite-ping' && target.pathname === socketPathOf(config)) return true;
    return isSameSecret(target.searchParams.get('token'), config.webSocketToken);
}
