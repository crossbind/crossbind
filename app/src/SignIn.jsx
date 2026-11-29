import { useEffect, useRef, useState } from 'react';
import { writeText } from '@crossbind/extension-clipboard';
import { preview } from '@crossbind/extension-preview';
import Sheet from './Sheet.jsx';

const SECONDS_IN_A_MINUTE = 60;
const NO_DIGITS = Object.freeze(['', '']);
const worksFor = (seconds) => {
    const minutes = Math.max(1, Math.round(seconds / SECONDS_IN_A_MINUTE));
    return `Enter this code on the page that opens. It works for ${minutes} ${minutes === 1 ? 'minute' : 'minutes'}.`;
};

// The two digits the cloud's page shows, a box each, as its user types or pastes them.
function Digits({ digits, onDigits }) {
    const boxes = [useRef(null), useRef(null)];
    const typed = (at, text) => {
        const found = text.replace(/\D/g, '');
        const next = at === 0 && found.length > 1 ? [found[0], found[1]] : digits.map((digit, each) => (each === at ? found.slice(-1) : digit));
        onDigits(next);
        if (at === 0 && next[0]) boxes[1].current?.focus();
    };
    return (
        <div class="digits">
            {['First digit', 'Second digit'].map((label, at) => (
                <input
                    key={label}
                    ref={boxes[at]}
                    aria-label={label}
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    value={digits[at]}
                    onInput={(event) => typed(at, event.currentTarget.value)}
                    onKeyDown={(event) => at === 1 && event.key === 'Backspace' && !digits[1] && boxes[0].current?.focus()}
                />
            ))}
        </div>
    );
}

// The device sign-in, one for the page: the code its user enters on the cloud's page, which Copy code and open page puts
// on the clipboard as it opens that page; then the two digits that page shows, sent once; or why it ended, with Start
// again. Its Cancel, Escape and Back end the sign-in under way, and a sign-in let go so shows none of what it rejects
// with. The sheet comes with the code, or with the words of a sign-in that could not start.
export default function SignIn({ attempt, onSignedIn }) {
    const [shown, setShown] = useState(null);
    const [digits, setDigits] = useState(NO_DIGITS);
    const [isSent, setSent] = useState(false);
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
        setDigits(NO_DIGITS);
        setSent(false);
        const isMine = () => running.current === signal;
        preview.signIn({
            signal: signal.signal,
            onMessage: (message) => {
                if (!isMine()) return;
                if (message.code) setShown({ stage: 'code', code: message.code, expiresIn: message.expiresIn });
                else if (message.number) setShown({ stage: 'number' });
            },
        }).then((answer) => {
            if (!isMine()) return;
            running.current = null;
            setShown(null);
            onSignedIn(answer);
        }, (error) => {
            if (!isMine()) return;
            running.current = null;
            setShown({ stage: 'refused', words: error.message });
        });
    };
    useEffect(() => {
        if (attempt > 0) start();
        return letGo;
    }, [attempt]);

    const cancel = () => {
        letGo();
        setShown(null);
    };
    const refuse = (error) => {
        letGo();
        setShown({ stage: 'refused', words: error.message });
    };
    const openPage = async () => {
        try {
            await writeText(shown.code);
            await preview.openSignInPage();
        } catch (error) {
            refuse(error);
        }
    };
    const send = () => {
        if (isSent || !digits.every(Boolean)) return;
        setSent(true);
        preview.signInNumber(Number(digits.join(''))).catch(refuse);
    };

    return (
        <Sheet isOpen={attempt > 0 && shown !== null} label="Sign in" onCancel={cancel}>
            <h2>Sign in</h2>
            {shown?.stage === 'code' && (
                <>
                    <div class="bigcode">{shown.code}</div>
                    <p class="say">{worksFor(shown.expiresIn)}</p>
                    <div class="actions">
                        <button type="button" class="btn slim" onClick={cancel}>Cancel</button>
                        <button type="button" class="btn go" onClick={openPage}>Copy code and open page</button>
                    </div>
                </>
            )}
            {shown?.stage === 'number' && (
                <>
                    <p class="say">Type the number the page shows. One try.</p>
                    <Digits digits={digits} onDigits={setDigits} />
                    <div class="actions">
                        <button type="button" class="btn" onClick={cancel}>Cancel</button>
                        <button type="button" class="btn go" onClick={send}>Sign in</button>
                    </div>
                </>
            )}
            {shown?.stage === 'refused' && (
                <>
                    <p class="say warn">{shown.words}</p>
                    <div class="actions">
                        <button type="button" class="btn" onClick={cancel}>Cancel</button>
                        <button type="button" class="btn go" onClick={start}>Start again</button>
                    </div>
                </>
            )}
        </Sheet>
    );
}
