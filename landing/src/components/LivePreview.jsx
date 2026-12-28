import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n/context.jsx';
import { previewUrl } from './previewUrl.js';
import './livePreview.css';

// A plain link still works before hydration and for modified clicks. Each
// studio loads only while open and supplies its own close and new-tab actions.
export default function LivePreview({ demo, platform = 'ios', menu = false, className = '', children }) {
    const { t, lang } = useI18n();
    const dialog = useRef(null);
    const studio = useRef(null);
    const [open, setOpen] = useState(false);
    const system = platform === 'macos' ? 'macOS' : 'iOS';
    const action = children ? t('Try {app} in your browser', { app: demo.name }) : `${t('Preview')} · ${demo.name}`;
    const label = `${action} · ${system}`;
    const url = (embed) => previewUrl({ demo, lang, platform, menu, embed });

    useEffect(() => {
        if (!open) return undefined;
        const receive = (event) => {
            if (event.origin !== window.location.origin || !event.source || event.source !== studio.current?.contentWindow) return;
            if (event.data?.type === 'crossbind:preview-close') dialog.current?.close();
            if (event.data?.type === 'crossbind:preview-fullscreen')
                dialog.current?.toggleAttribute('data-expanded', event.data.enabled === true);
        };
        window.addEventListener('message', receive);
        return () => window.removeEventListener('message', receive);
    }, [open]);

    function launch(event) {
        if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
        event.preventDefault();
        dialog.current.showModal();
        setOpen(true);
    }

    return (
        <>
            <a
                className={`live-launch ${className}`}
                href={url(false)}
                hreflang="en"
                target="_blank"
                rel="noopener"
                aria-haspopup="dialog"
                aria-label={label}
                title={label}
                onClick={launch}
            >
                {children}
                <span className="live-play">
                    <svg aria-hidden="true" width="10" height="12" viewBox="0 0 13 16">
                        <path d="M1 1.5v13L12 8Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="currentColor" />
                    </svg>
                    {children ? system : t('Preview')}
                </span>
            </a>
            <dialog
                ref={dialog}
                className="live-preview"
                aria-label={label}
                onClose={() => {
                    dialog.current?.removeAttribute('data-expanded');
                    setOpen(false);
                }}
                onClick={(event) => {
                    if (event.target === dialog.current) dialog.current.close();
                }}
            >
                {open && <iframe ref={studio} src={url(true)} title={label} />}
            </dialog>
        </>
    );
}
