import { names } from '../../../signing-kit/shared/app-source.js';
import { words } from './words.js';

const { backup: text } = words.projectSettings;
const MOST_BYTES = 150_000;

const digestOf = async (source) => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(source))), (byte) => byte.toString(16).padStart(2, '0')).join('');

// A version as a file of the person's own: its code, its store page as it was written, and the server's digest of both.
export function writeBackup({ project, version, files, stored, digest }) {
    return JSON.stringify({ app: project.id, version, files, listing: stored, digest });
}

export async function readBackup(source, project) {
    if (source.length > MOST_BYTES) throw new Error(text.large);
    let data = null;
    try {
        data = JSON.parse(source);
    } catch {
        // Said below, as any other file that is no backup.
    }
    if (!names.every((name) => typeof data?.files?.[name] === 'string')) throw new Error(text.unknown);
    if (data.app !== project) throw new Error(text.other);
    // The digest is of the version as the server stores it, the store page as one more file (worker/studio.js).
    const stored = { ...data.files, ...(data.listing && { 'store.json': JSON.stringify(data.listing) }) };
    if (await digestOf(JSON.stringify(stored)) !== data.digest) throw new Error(text.changed);
    return { files: data.files, listing: data.listing };
}
