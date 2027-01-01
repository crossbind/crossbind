import { useEffect, useState } from 'react';
import { preview } from '@crossbind/extension-preview/page';
import { i18n, t } from './i18n/index.js';
import Sheet from './Sheet.jsx';

const countryOf = (code) => (/^[A-Z]{2}$/.test(code) ? new Intl.DisplayNames([i18n.lang], { type: 'region' }).of(code) : '');

// A TV's sign-in, approved on this phone: its QR code opened the app with the code it shows. The app looks up what asks with
// the account in use, its user chooses one of the accounts signed in, and the answer is a number to type on the TV where
// the two are on different networks. Signed out, it asks to sign in first.
export default function TvApproval({ code, state, onSignIn, onRefused, onClose }) {
    const [shown, setShown] = useState({ stage: 'looking' });
    const [chosen, setChosen] = useState(null);
    const inUse = state?.account?.id;
    const account = state?.accounts.find(({ id }) => id === chosen)?.id ?? inUse;
    const refuse = (error) => {
        setShown({ stage: 'refused', words: t(error.message) });
        onRefused().catch(globalThis.reportError);
    };

    useEffect(() => {
        if (!code || !inUse) return undefined;
        let isOver = false;
        setShown({ stage: 'looking' });
        preview.lookUpTv(code, inUse).then(
            (asks) => !isOver && setShown({ stage: 'asked', asks }),
            (error) => !isOver && refuse(error),
        );
        return () => { isOver = true; };
    }, [code, inUse]);

    const decide = async (isApproved) => {
        setShown({ ...shown, stage: 'deciding' });
        try {
            const { number } = await preview.decideTv(code, account, isApproved);
            if (isApproved) setShown({ stage: 'approved', number });
            else onClose();
        } catch (error) {
            refuse(error);
        }
    };

    const { stage, asks, number } = shown;
    const isAsking = stage === 'asked' || stage === 'deciding';
    return (
        <Sheet isOpen={Boolean(code && state)} label={t('Sign in on your TV')} onCancel={onClose}>
            <h2>{t('Sign in on your TV')}</h2>
            {!inUse && (
                <>
                    <p class="say">{t('Sign in here first, then approve your TV.')}</p>
                    <div class="actions">
                        <button type="button" class="btn" onClick={onClose}>{t('Cancel')}</button>
                        <button type="button" class="btn go" onClick={onSignIn}>{t('Sign in')}</button>
                    </div>
                </>
            )}
            {inUse && stage === 'looking' && <p class="say dim">{t('Checking…')}</p>}
            {inUse && isAsking && (
                <>
                    <div class="bigcode">{asks.code}</div>
                    <p class="say dim">{[asks.label, countryOf(asks.country)].filter(Boolean).join(' · ')}</p>
                    <p class="say">{t('Approve only if your TV shows this code and you started this yourself.')}</p>
                    <dl class="kv">
                        <dt>{t('Account')}</dt>
                        <dd>
                            {state.accounts.length === 1 ? state.account.name : (
                                <span class="pick">
                                    <select aria-label={t('Account')} value={account} onChange={(event) => setChosen(event.currentTarget.value)}>
                                        {state.accounts.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
                                    </select>
                                    <i>▾</i>
                                </span>
                            )}
                        </dd>
                    </dl>
                    <div class="actions">
                        <button type="button" class="btn" disabled={stage === 'deciding'} onClick={() => decide(false)}>{t('Deny')}</button>
                        <button type="button" class="btn go" disabled={stage === 'deciding'} onClick={() => decide(true)}>{t('Approve')}</button>
                    </div>
                </>
            )}
            {inUse && stage === 'approved' && (
                <>
                    {number && <div class="bigcode">{number}</div>}
                    <p class="say">{number ? t('Type this number on your TV. It gets one try.') : t('Approved. Your TV signs in now.')}</p>
                    <div class="actions"><button type="button" class="btn go" onClick={onClose}>{t('Done')}</button></div>
                </>
            )}
            {inUse && stage === 'refused' && (
                <>
                    <p class="say warn">{shown.words}</p>
                    <div class="actions"><button type="button" class="btn go" onClick={onClose}>{t('Done')}</button></div>
                </>
            )}
        </Sheet>
    );
}
