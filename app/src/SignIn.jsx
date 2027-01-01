import { useEffect, useRef, useState } from 'react';
import { preview } from '@crossbind/extension-preview/page';
import { t } from './i18n/index.js';
import QrCode from './QrCode.jsx';
import Sheet from './Sheet.jsx';

// The number a TV's user types.
const DIGITS = 2;

// The sign-in in one pass, one for the page: crossbind cloud's page opens in the system's sheet on iOS and macOS, a
// Custom Tab on Android and the default browser on Windows and Linux, and the app is signed in as that page returns to
// it. The sheet waits meanwhile, behind the system's own on iOS and macOS, or says why the sign-in ended, with Start
// again. A TV has no such page: it shows a code, which its user approves on a phone, and takes the number shown there where
// one is asked for. Its Cancel, Escape and Back end the sign-in under way, and a sign-in let go so shows none of what it
// rejects with; one whose system's sheet its user closed ends with nothing to say.
export default function SignIn({ attempt, onSignedIn }) {
    const [shown, setShown] = useState(null);
    const [number, setNumber] = useState('');
    const running = useRef(null);
    const first = useRef(null);

    const letGo = () => {
        running.current?.abort();
        running.current = null;
    };
    const refuse = (error) => {
        letGo();
        setShown({ stage: 'refused', words: t(error.message) });
    };
    const start = () => {
        letGo();
        const signal = new AbortController();
        running.current = signal;
        setShown(null);
        setNumber('');
        const isMine = () => running.current === signal;
        const ended = (error) => isMine() && refuse(error);
        preview.signIn({
            signal: signal.signal,
            onMessage: (message) => {
                if (!isMine()) return;
                if (message.code) return setShown({ stage: 'code', ...message });
                if (message.number) return setShown({ stage: 'number' });
                setShown({ stage: 'waiting' });
                preview.openSignInPage().catch(ended);
            },
        }).then((answer) => {
            if (!isMine()) return;
            running.current = null;
            setShown(null);
            if (answer) onSignedIn(answer);
        }, ended);
    };
    useEffect(() => {
        if (attempt > 0) start();
        return letGo;
    }, [attempt]);

    // What its user goes on with has the focus, as the button they pressed last has gone.
    useEffect(() => {
        if (['number', 'refused'].includes(shown?.stage)) first.current.focus();
    }, [shown?.stage]);

    const cancel = () => {
        letGo();
        setShown(null);
    };
    const send = (event) => {
        event.preventDefault();
        if (number.length !== DIGITS) return;
        setShown({ stage: 'sent' });
        preview.signInNumber(Number(number)).catch(refuse);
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
            {shown?.stage === 'code' && (
                <>
                    <div class="scan">
                        <QrCode text={shown.link} />
                        <div>
                            <p class="say">{t('Scan this with your phone.')}</p>
                            <p class="say">{t('Or open {page} and enter this code:', { page: shown.page.replace('https://', '') })}</p>
                            <div class="bigcode">{shown.code}</div>
                        </div>
                    </div>
                    <div class="actions">
                        <button type="button" class="btn" onClick={cancel}>{t('Cancel')}</button>
                    </div>
                </>
            )}
            {(shown?.stage === 'number' || shown?.stage === 'sent') && (
                <form onSubmit={send}>
                    <p class="say">{t('Type the number your phone shows. It gets one try.')}</p>
                    <input
                        ref={first}
                        class="field number"
                        aria-label={t('Number')}
                        inputMode="numeric"
                        autoComplete="off"
                        value={number}
                        onInput={(event) => setNumber(event.currentTarget.value.replace(/\D/g, '').slice(0, DIGITS))}
                    />
                    <div class="actions">
                        <button type="button" class="btn" onClick={cancel}>{t('Cancel')}</button>
                        <button type="submit" class="btn go" disabled={shown.stage === 'sent'}>{t('Sign in')}</button>
                    </div>
                </form>
            )}
            {shown?.stage === 'refused' && (
                <>
                    <p class="say warn">{shown.words}</p>
                    <div class="actions">
                        <button type="button" class="btn" onClick={cancel}>{t('Cancel')}</button>
                        <button ref={first} type="button" class="btn go" onClick={start}>{t('Start again')}</button>
                    </div>
                </>
            )}
        </Sheet>
    );
}
