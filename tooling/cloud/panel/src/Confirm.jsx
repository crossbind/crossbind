import { useCloudPasskey } from '../../worker/passkey-client.js';
import { session } from './storage.js';
import { useEffect, useState } from 'preact/hooks';
import Dialog from './Dialog.jsx';
import { keepAddress } from './return-address.js';
import { words } from './words.js';

const said = words.confirm;
const canUsePasskey = () => Boolean(window.PublicKeyCredential && navigator.credentials?.get);

async function post(op, data) {
    const response = await fetch(`/account/auth/confirm/${op}`, {
        method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data),
    });
    const body = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(body.error || said.failed);
    return body;
}

// "Confirm it's you" (worker/passwordless.js): the account's own passkey, else a code sent to its own email, else a
// sign-in with its own provider, which comes back to this page. Confirmed, the action that asked goes on by itself.
export default function Confirm({ onDone }) {
    const [way, setWay] = useState(null);
    const [failure, setFailure] = useState('');
    const [isBusy, setBusy] = useState(false);
    const attempt = async (task) => {
        setFailure('');
        setBusy(true);
        try {
            await task();
        } catch (error) {
            setFailure(error.message);
        } finally {
            setBusy(false);
        }
    };
    const start = (passkey) => attempt(async () => setWay(await post('start', { passkey })));
    useEffect(() => {
        start(canUsePasskey());
    }, []);
    // The way shows after the window opened, when the browser no longer moves the focus by itself.
    useEffect(() => {
        document.querySelector('dialog.confirm [autofocus]')?.focus();
    }, [way]);
    // Each try asks for a challenge of its own: a refused one is used up.
    const usePasskey = () => attempt(async () => {
        const { options } = await post('start', { passkey: true });
        const credential = await useCloudPasskey(options)
            .catch(() => Promise.reject(new Error(said.passkeyFailed)));
        await post('finish', { credential });
        onDone(true);
    });
    const enterCode = (event) => {
        event.preventDefault();
        const code = new FormData(event.currentTarget).get('code').trim();
        attempt(async () => {
            await post('finish', { code });
            onDone(true);
        });
    };

    return (
        <Dialog title={said.title} className="confirm" onClose={() => onDone(false)}>
            <p>{said.hint}</p>
            {!way && !failure && <p role="status">{said.checking}</p>}
            {way?.options && (
                <>
                    <p>{said.passkey}</p>
                    {failure && <p className="failure" role="alert">{failure}</p>}
                    <div className="answers">
                        <button type="button" disabled={isBusy} onClick={() => start(false)}>{said.another}</button>
                        <button type="button" className="primary" autoFocus disabled={isBusy} onClick={usePasskey}>{said.usePasskey}</button>
                    </div>
                </>
            )}
            {way?.sent && (
                <form className="confirm-code" onSubmit={enterCode}>
                    <p>{said.sent(way.to)}</p>
                    <label>{said.code}<input name="code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{8}" maxLength={8} required autoFocus /></label>
                    {failure && <p className="failure" role="alert">{failure}</p>}
                    <div className="answers"><button type="submit" className="primary" disabled={isBusy}>{said.yes}</button></div>
                </form>
            )}
            {way?.signIn && (
                <>
                    <p>{said.signIn}</p>
                    <div className="answers ways">
                        {way.signIn.map((provider) => (
                            <a key={provider} className="button" href={`/account/login/${provider}?next=dashboard`} onClick={() => keepAddress(session(), window.location.pathname)}>
                                {said.continueWith(said.providers[provider] ?? provider)}
                            </a>
                        ))}
                    </div>
                </>
            )}
            {!way && failure && (
                <>
                    <p className="failure" role="alert">{failure}</p>
                    <div className="answers"><button type="button" className="primary" disabled={isBusy} onClick={() => start(canUsePasskey())}>{said.again}</button></div>
                </>
            )}
        </Dialog>
    );
}
