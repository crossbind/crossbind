import fs from 'node:fs';
import path from 'node:path';

// embind-rs, Rust's producer of crossbind's flat binding ABI, ships in this extension, in crate/.
const ROOT = path.join(import.meta.dirname, '..');

const resolveEmbindRustRoot = () => ROOT;

export default resolveEmbindRustRoot;

// The package version, stamped into generated bridge manifests for debuggability.
export function embindRustVersion() {
    try {
        return JSON.parse(fs.readFileSync(`${ROOT}/package.json`, 'utf8')).version ?? 'unknown';
    } catch (e) {
        return 'unknown';
    }
}
