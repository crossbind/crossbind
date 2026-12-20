import { names } from '../../../signing-kit/shared/app-source.js';
import { isOver } from './edits.js';

// The edits a person has not saved, kept in their browser from the first keystroke, so that a reload, another page or an
// ended session loses none. A key holds whose and of which project: `<prefix><user>.<project>`.
const PREFIX = 'crossbind.cloud.draft.';

const isDraft = (value) => {
    const files = Object.entries(value?.files ?? {});
    return Number.isSafeInteger(value?.base) && files.length > 0 && files.every(([name, text]) => names.includes(name) && typeof text === 'string');
};
// A browser may refuse its storage, or have no room left.
const attempt = (run, otherwise) => {
    try {
        return run();
    } catch {
        return otherwise;
    }
};

export function drafts(storage, user) {
    const own = `${PREFIX}${user}.`;
    const projects = () => attempt(() => Array.from({ length: storage.length }, (_, i) => storage.key(i))
        .filter((key) => key.startsWith(own)).map((key) => key.slice(own.length)), []);
    const drop = (project) => attempt(() => storage.removeItem(own + project));
    return {
        projects,
        drop,
        read: (project) => attempt(() => {
            const value = JSON.parse(storage.getItem(own + project));
            return isDraft(value) ? value : null;
        }, null),
        // Whether the browser kept it.
        keep: (project, { base, files }) => attempt(() => {
            storage.setItem(own + project, JSON.stringify({ base, files }));
            return true;
        }, false),
        clear: () => projects().forEach(drop),
        // Another window of this browser changed it: they all hold the one draft.
        watch: (project, changed) => {
            const listen = ({ key }) => { if (key === own + project || key === null) changed(); };
            window.addEventListener('storage', listen);
            return () => window.removeEventListener('storage', listen);
        },
    };
}

export const sameDraft = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// The projects whose drafts still hold edits. One a version saved since holds already, from another device or by
// another hand, goes, as does one of a project this account no longer opens; one that could not be read stays.
async function isLive(draft, project, { readHead, readSource }) {
    if (!draft) return false;
    try {
        const { version } = await readHead(project);
        return version === draft.base || isOver(draft, (await readSource(project, version)).files);
    } catch (error) {
        return error.status !== 404;
    }
}

export async function liveDrafts(kept, readers) {
    const projects = kept.projects();
    const checked = projects.map(kept.read);
    const live = await Promise.all(projects.map((project, i) => isLive(checked[i], project, readers)));
    // Another tab can change or create drafts during any of those reads.
    projects.forEach((project, i) => {
        if (!live[i] && sameDraft(checked[i], kept.read(project))) kept.drop(project);
    });
    return kept.projects();
}
