import { useLayoutEffect, useRef } from 'react';
import { useI18n } from '../i18n/context.jsx';
import { fromFrame, previewLine } from './preview.js';

export default function AppPreview({ id, files, runId, setLines }) {
    const { t } = useI18n();
    const frame = useRef(null);
    const current = useRef(null);
    const lastRun = useRef(null);

    useLayoutEffect(() => {
        const studio = frame.current.contentWindow;
        const receive = (event) => {
            const type = fromFrame(event, studio, location.origin);
            if (!current.current) return;
            if (type === 'crossbind:preview-fullscreen') {
                frame.current.toggleAttribute('data-expanded', event.data.enabled === true);
            }
            if (type === 'crossbind:playground-ready') studio.postMessage(current.current, location.origin);
            if (type === 'crossbind:playground-log') {
                const line = previewLine(event.data, current.current.revision);
                if (line) setLines((lines) => [...lines.slice(-399), line]);
            }
        };
        // A click back in the editor never bubbles into the device frame.
        const dismiss = () => studio.postMessage({ type: 'crossbind:preview-dismiss' }, location.origin);
        addEventListener('pointerdown', dismiss, true);
        addEventListener('message', receive);
        return () => {
            removeEventListener('pointerdown', dismiss, true);
            removeEventListener('message', receive);
        };
    }, [setLines]);

    // Run and changing samples are immediate. While typing, wait for a pause
    // before replacing the sandbox, keeping the studio's own device settings.
    useLayoutEffect(() => {
        const send = () => {
            const revision = (current.current?.revision ?? 0) + 1;
            current.current = { type: 'crossbind:playground-project', id, files, revision };
            lastRun.current = runId;
            setLines([]);
            frame.current.contentWindow.postMessage(current.current, location.origin);
        };
        if (current.current?.id !== id || runId !== lastRun.current) {
            send();
            return undefined;
        }
        const timer = setTimeout(send, 450);
        return () => clearTimeout(timer);
    }, [id, files, runId, setLines]);

    return <iframe ref={frame} title={t('Preview')} src="/preview/playground/#ios" />;
}
