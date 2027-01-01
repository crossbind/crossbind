import { useEffect, useState } from 'react';
import { t } from './i18n/index.js';
import QrCode from './QrCode.jsx';
import Sheet from './Sheet.jsx';

// A TV may have no browser: a link that leaves the app shows its address as a QR code there, for a phone to open.
export default function OutsideLink() {
    const [address, setAddress] = useState(null);
    useEffect(() => {
        const take = (event) => {
            const link = event.target.closest?.('a[href^="https:"]');
            if (!link) return;
            event.preventDefault();
            setAddress(link.href);
        };
        document.addEventListener('click', take);
        return () => document.removeEventListener('click', take);
    }, []);
    const close = () => setAddress(null);
    return (
        <Sheet isOpen={address !== null} label={t('Open on your phone')} onCancel={close}>
            <h2>{t('Open on your phone')}</h2>
            {address && <div class="scan"><QrCode text={address} /><p class="say">{address.replace('https://', '')}</p></div>}
            <div class="actions"><button type="button" class="btn go" onClick={close}>{t('Done')}</button></div>
        </Sheet>
    );
}
