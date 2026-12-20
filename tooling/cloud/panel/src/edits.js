import { names } from '../../../signing-kit/shared/app-source.js';

// A draft is the files its person changed, over the version they began from: { base, files }. The rest of the app stays the
// saved version's, so a draft kept over another's save takes back nothing its person never touched.
export const shownOver = (draft, files) => (draft ? { ...files, ...draft.files } : files);
export const isOver = (draft, files) => Boolean(draft) && Object.entries(draft.files).some(([name, text]) => text !== files[name]);

// What of `shown` is not in `files` yet; null where nothing is.
export function draftOf(base, shown, files) {
    const changed = names.filter((name) => shown[name] !== files[name]);
    return changed.length === 0 ? null : { base, files: Object.fromEntries(changed.map((name) => [name, shown[name]])) };
}
