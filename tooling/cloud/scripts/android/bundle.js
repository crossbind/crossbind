import { strFromU8, strToU8, unzipSync, zipSync } from 'fflate';
import { isolatedDocument } from '../../worker/app-source.js';

// Only read the fixed crossbind shell, never an uploaded archive. Preserve all
// unrelated AAPT2 fields, including those added by a newer Android toolchain.
// Schema: frameworks/base/tools/aapt2/Resources.proto.
function check(ok) {
    if (!ok) throw new Error('Unexpected Android template.');
}

const varint = (n) => n < 128 ? [n] : [128 | (n & 127), ...varint(n >>> 7)];
function message(bytes, transform) {
    let pos = 0;
    const read = () => {
        let value = 0;
        for (let shift = 0; shift <= 28; shift += 7) {
            check(pos < bytes.length);
            const b = bytes[pos++];
            value += (b & 127) * 2 ** shift;
            if (b < 128) return value;
        }
        throw new Error('Invalid Android field.');
    };
    const fields = [];
    while (pos < bytes.length) {
        const tag = read();
        const wire = tag & 7;
        check(wire === 0 || wire === 2);
        const n = read();
        const data = wire ? bytes.subarray(pos, pos += n) : n;
        check(pos <= bytes.length);
        fields.push({ tag, id: tag >>> 3, data });
    }
    const text = (key) => strFromU8(fields.find((f) => f.id === key)?.data ?? new Uint8Array());
    const out = [];
    for (const { tag, id, data } of fields) {
        const result = transform(id, data, text) ?? data;
        out.push(...varint(tag));
        if (typeof result === 'number') out.push(...varint(result));
        else {
            out.push(...varint(result.length));
            for (const byte of result) out.push(byte);
        }
    }
    return new Uint8Array(out);
}

export function assemble(shell, { appId, number, version, name, files, brand }) {
    const parts = unzipSync(shell);
    const manifest = 'base/manifest/AndroidManifest.xml';
    const resources = 'base/resources.pb';
    const page = 'base/assets/app/page/index.html';
    check(parts[manifest] && parts[resources] && parts[page] && !Object.keys(parts).some((p) => p.startsWith('META-INF/')));
    const values = new Map([['manifest.package', appId], ['manifest.versionCode', String(number)],
        ['manifest.versionName', version], ['application.label', name]]);
    let compiled = 0;
    function xml(field, data) {
        if (field !== 1) return;
        return message(data, (id, child, element) => {
            if (id === 5) return message(child, xml);
            if (id !== 4) return;
            return message(child, (tag, value, attr) => {
                const key = element(3) + '.' + attr(2);
                if (tag === 3 && values.has(key)) {
                    if (key === 'manifest.package') check(attr(3) === 'dev.crossbind.template');
                    const replacement = values.get(key);
                    values.delete(key);
                    return strToU8(replacement);
                }
                if (tag === 6 && key === 'manifest.versionCode') {
                    // Item.prim.int_decimal_value
                    compiled++;
                    const primitive = [48, ...varint(number)];
                    return new Uint8Array([58, primitive.length, ...primitive]);
                }
            });
        });
    }
    parts[manifest] = message(parts[manifest], xml);
    let packages = 0;
    parts[resources] = message(parts[resources], (id, pkg) => id === 2 ? message(pkg, (field, value) => {
        if (field === 2 && strFromU8(value) === 'dev.crossbind.template') {
            packages++;
            return strToU8(appId);
        }
    }) : pkg);
    check(packages === 1 && compiled === 1 && !values.size);
    for (const density of ['mdpi', 'hdpi', 'xhdpi', 'xxhdpi', 'xxxhdpi']) {
        const path = 'base/res/mipmap-' + density + '-v4/ic_launcher_foreground.png';
        check(parts[path]);
        if (brand) parts[path] = brand.icons[density];
    }
    parts[page] = strToU8(isolatedDocument(files, brand?.splash));
    return parts;
}

export function prepareShell(input) {
    const entries = unzipSync(input);
    for (const path of Object.keys(entries)) {
        if (path.startsWith('META-INF/')) delete entries[path];
    }
    return zipSync(entries, { mtime: new Date(2000, 0, 1) });
}
