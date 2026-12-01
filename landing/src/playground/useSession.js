import { useEffect, useRef, useState } from 'react';
import { unreachable } from '../../../tooling/learn/src/useRunner.js';
import { useI18n } from '../i18n/context.jsx';
import {
    fetchSession, requestCompile, signOut, turnstileToken,
} from './client.js';

// The playground service's session, which the site's compiles count against, and the site's compile for
// @crossbind/learn's runner: with the visitor's cookie, or with a Turnstile token for a visitor not signed in. A `lazy`
// page asks the server for the session only once it calls `connect`, when its project first needs a compile.
export function useSession({ lazy = false } = {}) {
    const i18n = useI18n();
    const [session, setSession] = useState(null);
    const check = useRef(null);
    const connected = useRef(false);
    const reloadSession = () => fetchSession(i18n).then(setSession, () => setSession({ error: unreachable(i18n) }));
    const canCompile = Boolean(session) && !session.error && session.enabled;

    function connect() {
        if (connected.current) return;
        connected.current = true;
        reloadSession();
    }

    useEffect(() => {
        if (!lazy) connect();
    }, []);

    async function compile(request) {
        const turnstile = session.user ? undefined : await turnstileToken(check.current, session.turnstileSiteKey, i18n);
        const result = await requestCompile(request, turnstile, i18n);
        if (typeof result.remaining === 'number') setSession((current) => ({ ...current, remaining: result.remaining }));
        return result;
    }

    async function leave() {
        await signOut().catch(() => undefined);
        reloadSession();
    }

    return {
        session, check, canCompile, connect, compile, leave,
    };
}
