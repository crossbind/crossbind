import fs from 'node:fs';
import zlib from 'node:zlib';

const MANIFEST = 'AndroidManifest.xml';
const ZIP_END = Buffer.from('PK\x05\x06', 'latin1');
const DEFLATED = 8;
// The chunks of a compiled manifest: its texts, in UTF-16 as aapt2 writes them, and an element's start.
const STRING_POOL = 0x0001;
const START_ELEMENT = 0x0102;
const CHUNK_HEADER = 8;
const APPLICATION_ID = /^[A-Za-z]\w*(\.\w+)+$/;

function zipEntry(zip, name) {
    const end = zip.lastIndexOf(ZIP_END);
    if (end < 0) throw new Error('it is no whole zip');
    let at = zip.readUInt32LE(end + 16);
    for (let left = zip.readUInt16LE(end + 10); left > 0; left -= 1) {
        const nameEnd = at + 46 + zip.readUInt16LE(at + 28);
        if (zip.toString('utf8', at + 46, nameEnd) === name) {
            const local = zip.readUInt32LE(at + 42);
            const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
            const data = zip.subarray(start, start + zip.readUInt32LE(at + 20));
            return zip.readUInt16LE(at + 10) === DEFLATED ? zlib.inflateRawSync(data) : data;
        }
        at = nameEnd + zip.readUInt16LE(at + 30) + zip.readUInt16LE(at + 32);
    }
    throw new Error(`it holds no ${name}`);
}

function textReader(xml, pool) {
    const offsets = pool + xml.readUInt16LE(pool + 2);
    const texts = pool + xml.readUInt32LE(pool + 20);
    return (index) => {
        const at = texts + xml.readUInt32LE(offsets + index * 4);
        return xml.toString('utf16le', at + 2, at + 2 + xml.readUInt16LE(at) * 2);
    };
}

// The package of <manifest>, the first element.
function packageOf(xml) {
    let textAt;
    let at = xml.readUInt16LE(2);
    while (xml.readUInt16LE(at) !== START_ELEMENT) {
        if (xml.readUInt16LE(at) === STRING_POOL) textAt = textReader(xml, at);
        at += Math.max(xml.readUInt32LE(at + 4), CHUNK_HEADER);
    }
    const first = at + 16 + xml.readUInt16LE(at + 24);
    const size = xml.readUInt16LE(at + 26);
    const attributes = Array.from({ length: xml.readUInt16LE(at + 28) }, (_, index) => first + index * size);
    const found = attributes.find((attribute) => textAt(xml.readUInt32LE(attribute + 4)) === 'package');
    return found && textAt(xml.readUInt32LE(found + 16));
}

// The id an APK installs under, from its own manifest: an APK may have left its build's folder, whose
// output-metadata.json names the id too.
export default function applicationIdOf(apk) {
    try {
        const id = packageOf(zipEntry(fs.readFileSync(apk), MANIFEST));
        if (!APPLICATION_ID.test(id)) throw new Error(`its ${MANIFEST} names no package`);
        return id;
    } catch (error) {
        throw new Error(`crossbind: ${apk} gives no app id, as an APK does: ${error.message}. Nothing was installed or removed.`, { cause: error });
    }
}
