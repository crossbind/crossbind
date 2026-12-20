import { useEffect, useState } from 'preact/hooks';
import { studio } from './api.js';
import CommandLine from './CommandLine.jsx';
import Dialog from './Dialog.jsx';
import { now as serverNow } from './clock.js';
import { left } from './format.js';
import QrCode from './QrCode.jsx';
import { words } from './words.js';

const { share: text } = words;
const SECOND = 1000;
// The links this page made. The server keeps only a hash of one, so a reloaded page cannot show it again.
const made = new Map();

// Draws again each second, with the time of that drawing.
function useNow() {
    const [, tick] = useState(0);
    useEffect(() => {
        const timer = setInterval(() => tick((count) => count + 1), SECOND);
        return () => clearInterval(timer);
    }, []);
    return serverNow();
}

function Link({ link, time }) {
    return (
        <>
            <div className="scan">
                <QrCode text={link.url} label={text.scan} />
                <div>
                    <b>{text.scan}</b>
                    <p>{text.scanHint}</p>
                </div>
            </div>
            <CommandLine label={text.link} text={link.url} />
            <p>{text.shows(link.version, time)}</p>
            {link.screenshots && <a href={link.screenshots} target="_blank" rel="noopener noreferrer">{text.screenshots} <span aria-hidden="true">↗</span></a>}
        </>
    );
}

// A link to the version on the screen, which the page saved before it opened this window.
export default function Share({ workspace, project, version, shared, onChange, onClose }) {
    const now = useNow();
    // A link made here counts while the server still holds it: one made since, by an assistant or a teammate, or turned
    // off, takes its place.
    const [link, setLink] = useState(() => {
        const kept = made.get(project.id);
        if (kept && shared?.expires === kept.expires) return kept;
        made.delete(project.id);
        return null;
    });
    const [isOff, setIsOff] = useState(false);
    const [isBusy, setIsBusy] = useState(false);
    const [failure, setFailure] = useState('');
    const isCurrent = link?.version === version && link.expires > now;
    const other = !link && shared?.expires > now ? shared : null;

    const run = async (operation, data) => {
        setIsBusy(true);
        setFailure('');
        try {
            const result = await studio(workspace.id, operation, { app: project.id, ...data });
            onChange();
            return result;
        } catch (error) {
            setFailure(error.message);
            return null;
        } finally {
            setIsBusy(false);
        }
    };
    const make = async () => {
        const result = await run('start_preview', { version });
        if (!result) return;
        const { url, screenshots, expires } = result;
        made.set(project.id, { url, screenshots, version, expires });
        setLink({ url, screenshots, version, expires });
        setIsOff(false);
    };
    const turnOff = async () => {
        if (!await run('stop_preview')) return;
        made.delete(project.id);
        setLink(null);
        setIsOff(true);
    };
    useEffect(() => {
        // A link to another version gives way to this one; a live one the page cannot show is left to the person.
        if (!isCurrent && !other) make();
    }, []);

    const live = (isCurrent && link) || (!isOff && other);
    return (
        <Dialog title={text.title(project.name)} className="share" onClose={onClose}>
            {isCurrent && <Link link={link} time={left(link.expires - now)} />}
            {!isCurrent && other && !isOff && <p>{text.live(other.version, left(other.expires - now))}</p>}
            {!live && !isBusy && !failure && <p>{isOff ? text.offDone : text.ended}</p>}
            {!live && isBusy && <p role="status">{text.making}</p>}
            {failure && <p className="failure" role="alert">{failure}</p>}
            <div className="answers">
                {live && <button type="button" className="danger" disabled={isBusy} onClick={turnOff}>{text.off}</button>}
                {!isCurrent && <button type="button" className="primary" disabled={isBusy} onClick={make}>{text.fresh}</button>}
            </div>
        </Dialog>
    );
}
