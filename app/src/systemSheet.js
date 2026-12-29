import { useEffect, useRef } from 'react';
import { actions, refresh, sheet } from '@crossbind/extension-native-ui/page';
import { t } from './i18n/index.js';
import { useLayer } from './layers.js';
import { IS_PHONE, feelEnd, impact } from './phone.js';
import { openRows } from './projects.js';

// What the system shows for the page now, and how the app's own run answers it as its user would.
let up = null;
export const systemUp = () => up;
async function ask(show, options, signal) {
    const answered = Promise.withResolvers();
    const ending = new AbortController();
    const mine = { options, close: () => ending.abort(), answer: answered.resolve };
    up = mine;
    try {
        return await show({ ...options, signal: AbortSignal.any([signal, ending.signal]) });
    } catch (error) {
        if (signal.aborted || !ending.signal.aborted) throw error;
        return await answered.promise;
    } finally {
        if (up === mine) up = null;
    }
}
const askSheet = async (title, content, signal) => {
    const answer = await ask(sheet.present, { title, content, detents: ['medium'] }, signal);
    return answer?.action ?? null;
};

// Projects' sheet on a phone, the system's own, once the check has answered: what opens and from where, or the words of
// what was refused. The check itself shows in the session's row (Projects.jsx). It is up while Projects shows, and goes
// with it.
export function useSystemSheet({
    opening, isShown, onCancel, onOpen, onOpenVR, onAskRemove, onKeep, onRemove,
}) {
    const isAsked = IS_PHONE && isShown && opening !== null;
    const isChecking = opening?.stage === 'checking';
    useLayer(isAsked && isChecking, onCancel);
    const wasShown = useRef(isShown);
    useEffect(() => {
        if (IS_PHONE && wasShown.current && !isShown && opening) onCancel();
        wasShown.current = isShown;
    }, [isShown]);
    useEffect(() => {
        if (!isAsked || isChecking) return undefined;
        const { stage, session, checked, words } = opening;
        const ending = new AbortController();
        const { signal } = ending;
        async function show() {
            if (stage === 'failed') {
                feelEnd('failed');
                await askSheet(session.project?.name ?? t('Open a preview'), [
                    { type: 'text', text: words }, { type: 'button', id: 'ok', label: t('OK') },
                ], signal);
                return onCancel;
            }
            if (stage === 'removing') {
                const title = t('Remove {name}’s snapshot from crossbind cloud?', { name: checked.project.name });
                return await ask(actions.show, { title, items: [{ id: 'remove', title: t('Remove') }] }, signal) ? onRemove : onKeep;
            }
            const { title, content } = openRows(checked, opening.canUseVR);
            const action = await askSheet(title, content, signal);
            if (action === 'open' || action === 'open-vr') impact?.('light').catch(globalThis.reportError);
            if (action === 'open-vr' && opening.canUseVR) return onOpenVR;
            return { open: onOpen, remove: onAskRemove }[action] ?? onCancel;
        }
        show().then((next) => !signal.aborted && next(), (error) => {
            if (signal.aborted) return;
            onCancel();
            globalThis.reportError(error);
        });
        return () => ending.abort();
    }, [isAsked, opening]);
}

// The page pulled down on a phone while `isOn`, which reads again. An area scrolls inside the page, so a pull that began
// on one scrolled down is a scroll.
let pulls = Promise.resolve();
let onPulled = null;
export const pull = () => onPulled?.();
export function usePull({ isOn, view, read }) {
    const reading = useRef(read);
    reading.current = read;
    useEffect(() => {
        if (!IS_PHONE || !isOn) return undefined;
        const element = view();
        let isTop = true;
        const began = () => { isTop = element.scrollTop <= 0; };
        element.addEventListener('touchstart', began, { passive: true });
        const pulled = async () => { if (isTop) await reading.current(); };
        // One at a time, as the system takes one: the last ends before the next begins.
        const mounted = pulls.then(() => refresh.onPull(pulled));
        onPulled = pulled;
        const ended = mounted.catch((error) => { globalThis.reportError(error); return () => {}; });
        pulls = ended;
        return () => {
            element.removeEventListener('touchstart', began);
            onPulled = null;
            pulls = ended.then((stop) => stop());
        };
    }, [isOn]);
}
