import { useEffect, useState } from 'react';
import { licenses } from 'crossbind/licenses';
import {
    ABOUT, PRIVACY_URL, PROTOCOLS, protocolLine,
} from './parts.js';

// Settings: what the app is, the crossbind it was built with and the preview protocol it takes, for a support
// question; its open-source licenses; and the privacy page, which opens outside as a link its user clicks.

function Licenses({ onBack }) {
    const [listed, setListed] = useState({ components: null, failure: null });
    useEffect(() => {
        licenses().then((components) => setListed({ components, failure: null }), (error) => setListed({ components: null, failure: error.message }));
    }, []);
    return (
        <div class="page">
            <div class="crumb"><button type="button" onClick={onBack}>‹ Settings</button></div>
            <div class="head"><h1>Licenses</h1></div>
            {listed.failure && <p class="hint">{listed.failure}</p>}
            <div class="rows">
                {(listed.components ?? []).map((component) => (
                    <details key={`${component.name}@${component.version}`} class="license">
                        <summary class="row">
                            <span class="main">{component.name}<span class="sub">{[component.version, component.license].filter(Boolean).join(' · ')}</span></span>
                        </summary>
                        {Object.entries(component.text ?? {}).map(([file, body]) => <pre key={file}>{body}</pre>)}
                    </details>
                ))}
            </div>
        </div>
    );
}

export default function Settings() {
    const [isListing, setListing] = useState(false);
    if (isListing) return <Licenses onBack={() => setListing(false)} />;
    return (
        <div class="page">
            <div class="head"><h1>Settings</h1></div>
            <div class="label">About</div>
            <div class="rows">
                <div class="about">
                    {`crossbind ${__APP_VERSION__}`}
                    <p class="line">{ABOUT}</p>
                    <div class="sub">{`Built with crossbind ${__CROSSBIND_VERSION__}`}<br />{protocolLine(PROTOCOLS)}</div>
                </div>
                <button type="button" class="row" onClick={() => setListing(true)}><span class="main">Licenses</span></button>
                <a class="row" href={PRIVACY_URL} target="_blank" rel="noreferrer"><span class="main">Privacy</span></a>
            </div>
        </div>
    );
}
