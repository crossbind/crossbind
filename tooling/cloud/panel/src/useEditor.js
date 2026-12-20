import { local } from './storage.js';
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { readHead, studio } from './api.js';
import { drafts, sameDraft } from './drafts.js';
import { draftOf, isOver, shownOver } from './edits.js';
import { leaving } from './leaving.js';
import { words } from './words.js';

const LOOK_AGAIN = 10_000;

// Another person or an assistant may save the same app: while the page is in view it asks for the last version's number.
function useNewer(project, version, refresh) {
    useEffect(() => {
        let pending;
        const look = () => {
            if (document.hidden) {
                pending?.abort();
                return;
            }
            if (pending && !pending.signal.aborted) return;
            const reading = new AbortController();
            pending = reading;
            readHead(project, reading.signal).then((head) => !reading.signal.aborted && head.version !== version && refresh()).catch(() => {
                // A page offline or past its limit asks again at the next turn; a save says what went wrong.
            }).finally(() => {
                if (pending === reading) pending = null;
            });
        };
        const timer = setInterval(look, LOOK_AGAIN);
        document.addEventListener('visibilitychange', look);
        return () => {
            pending?.abort();
            clearInterval(timer);
            document.removeEventListener('visibilitychange', look);
        };
    }, [project, version, refresh]);
}

// Edits the browser could not keep are on this project's pages alone: leaving them, for another site or another page of
// the panel, asks first.
function useLeaving(isAsking, project) {
    useEffect(() => {
        if (!isAsking) return undefined;
        const ask = (event) => event.preventDefault();
        window.addEventListener('beforeunload', ask);
        const home = `/p/${project}`;
        const release = leaving.hold(words.app.leave, (path) => path === home || path.startsWith(`${home}/`));
        return () => {
            window.removeEventListener('beforeunload', ask);
            release();
        };
    }, [isAsking, project]);
}

// The open app's files as the person sees them: the last version, under their draft. A draft whose version is no longer the
// last is `behind`, and its person chooses which edits to keep before it is saved.
export function useEditor({ self, workspace, project, version: read, files: readFiles }, refresh) {
    const kept = useMemo(() => drafts(local(), self.id), [self.id]);
    const [draft, setDraft] = useState(() => kept.read(project.id));
    const [isKept, setIsKept] = useState(true);
    const persisted = useRef(draft);
    const [isSaving, setIsSaving] = useState(false);
    const [failure, setFailure] = useState('');
    // The version this page saved last, which stands until the page has been read again with it.
    const [made, setMade] = useState(null);
    const { version, files } = made?.version > read ? made : { version: read, files: readFiles };
    // What a key pressed before the next drawing acts on.
    const live = useRef({ isSaving: false });
    Object.assign(live.current, { draft, files, version });
    useNewer(project.id, read, refresh);

    const show = (next) => {
        live.current.draft = next;
        setDraft(next);
    };
    const put = (next) => {
        show(next);
        if (next) {
            const stored = kept.keep(project.id, next);
            if (stored) persisted.current = next;
            setIsKept(stored);
        } else {
            if (sameDraft(kept.read(project.id), persisted.current)) kept.drop(project.id);
            persisted.current = null;
        }
    };
    const choose = (next) => {
        setFailure('');
        put(next);
    };
    const isDirty = isOver(draft, files);
    // A draft that came to be the saved version, here or on another device, is no draft any more.
    const isSpent = Boolean(draft) && !isDirty;
    useEffect(() => {
        if (isSpent) put(null);
    }, [isSpent]);
    useLeaving(isDirty && !isKept, project.id);
    useEffect(() => kept.watch(project.id, async () => {
        const next = kept.read(project.id);
        // Saved or given up in the other window: the page is read first, so that the old text does not come back between.
        if (!next || next.base > live.current.version) {
            await refresh().catch(() => {
                // The next look at the last version reads the page again.
            });
        }
        if (!sameDraft(live.current.draft, persisted.current)) return;
        persisted.current = kept.read(project.id);
        show(persisted.current);
    }), [kept, project.id, refresh]);

    // Why the last save could not be made, for saveFirst.
    const refuse = (why) => {
        live.current.why = why;
        return null;
    };
    // The version that holds what is on the screen, saved first if it was not; null where it could not be.
    const save = async () => {
        const { draft: sent, files: before, version: last, isSaving: isBusy } = live.current;
        if (isBusy) return refuse(words.conflict.busy);
        if (!isOver(sent, before)) return last;
        if (sent.base < last) return refuse(words.conflict.first);
        const hold = (value) => {
            live.current.isSaving = value;
            setIsSaving(value);
        };
        hold(true);
        setFailure('');
        try {
            const saved = await studio(workspace.id, 'apply_changes', { app: project.id, base: sent.base, files: sent.files });
            const mine = { version: saved.version, files: shownOver(sent, before) };
            const now = live.current;
            const head = now.version > mine.version ? now : mine;
            // What was typed while it was being saved stays a draft, over the version just made.
            const latest = kept.read(project.id);
            if (!sameDraft(latest, persisted.current) && sameDraft(now.draft, persisted.current)) {
                persisted.current = latest;
                show(latest);
            } else {
                put(now.draft === sent ? null : draftOf(mine.version, shownOver(now.draft, now.files), head.files));
            }
            Object.assign(live.current, { version: head.version, files: head.files });
            setMade(mine);
            await refresh().catch(() => {
                // Saved all the same; the next look at the last version reads the page again.
            });
            return mine.version;
        } catch (error) {
            // Another save came first: the page reads it, and shows whose it is in place of an error.
            const isShown = error.status === 409 && await refresh().then(Boolean, (reason) => reason.name === 'AbortError');
            if (!isShown) setFailure(error.message);
            return refuse(isShown ? words.conflict.first : error.message);
        } finally {
            hold(false);
        }
    };
    // What acts on the version on the screen saves it first, and where it could not, says why.
    const saveFirst = async () => (await save()) ?? Promise.reject(new Error(live.current.why));
    return {
        version, shown: shownOver(draft, files), isDirty, isKept, isSaving, failure, save, saveFirst,
        isBehind: isDirty && draft.base < version,
        edit: (name, value) => choose(draftOf(isDirty ? draft.base : version, { ...shownOver(draft, files), [name]: value }, files)),
        keepMine: () => choose({ ...draft, base: version }),
        useTheirs: () => choose(null),
    };
}
