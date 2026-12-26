import { useEffect, useRef, useState } from 'react';
import { preview } from '@crossbind/extension-preview/page';
import { t } from './i18n/index.js';
import Sheet from './Sheet.jsx';

// The sign-in in one pass, one for the page: crossbind cloud's page opens in the system's sheet on iOS and macOS, a
// Custom Tab on Android and the default browser on Windows and Linux, and the app is signed in as that page returns to
// it. The sheet waits meanwhile, behind the system's own on iOS and macOS, or says why the sign-in ended, with Start
// again. Its Cancel, Escape and Back end the sign-in under way, and a sign-in let go so shows none of what it rejects
// with; one whose system's sheet its user closed ends with nothing to say.
export default function SignIn({ attempt, onSignedIn }) {
    const [shown, setShown] = useState(null);
    const running = useRef(null);

    const letGo = () => {
        running.current?.abort();
        running.current = null;
    };
    const start = () => {
        letGo();
        const signal = new AbortController();
        running.current = signal;
        setShown(null);
        const isMine = () => running.current === signal;
        const refuse = (error) => {
            if (!isMine()) return;
            letGo();
            setShown({ stage: 'refused', words: t(error.message) });
        };
        preview.signIn({
            signal: signal.signal,
            onMessage: (message) => {
                if (!isMine() || !message.page) return;
                setShown({ stage: 'waiting' });
                preview.openSignInPage().catch(refuse);
            },
        }).then((answer) => {
            if (!isMine()) return;
            running.current = null;
            setShown(null);
            if (answer) onSignedIn(answer);
        }, refuse);
    };
    useEffect(() => {
        if (attempt > 0) start();
        return letGo;
    }, [attempt]);

    const cancel = () => {
        letGo();
        setShown(null);
    };

    return (
        <Sheet isOpen={attempt > 0 && shown !== null} label={t('Sign in')} onCancel={cancel}>
            <h2>{t('Sign in')}</h2>
            {shown?.stage === 'waiting' && (
                <>
                    <p class="say">{t('Finish signing in on the page that opened.')}</p>
                    <div class="actions">
                        <button type="button" class="btn" onClick={cancel}>{t('Cancel')}</button>
                    </div>
                </>
            )}
            {shown?.stage === 'refused' && (
                <>
                    <p class="say warn">{shown.words}</p>
                    <div class="actions">
                        <button type="button" class="btn" onClick={cancel}>{t('Cancel')}</button>
                        <button type="button" class="btn go" onClick={start}>{t('Start again')}</button>
                    </div>
                </>
            )}
        </Sheet>
    );
}
