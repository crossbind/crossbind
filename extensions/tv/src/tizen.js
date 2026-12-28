import fs from 'node:fs';
import path from 'node:path';
import { DOMParser, onWarningStopParsing } from '@xmldom/xmldom';

const widgets = 'http://www.w3.org/ns/widgets';
const tizen = 'http://tizen.org/ns/widgets';

function validate(text, requireFile, addIcon) {
    let doc;
    try {
        doc = new DOMParser({ onError: onWarningStopParsing }).parseFromString(text, 'application/xml');
    } catch (cause) {
        throw new Error('Invalid Tizen config.xml.', { cause });
    }
    const root = doc.documentElement;
    if (doc.doctype || root.localName !== 'widget' || root.namespaceURI !== widgets) throw new Error('Invalid Tizen config.xml.');
    function child(namespace, tag) {
        const found = root.getElementsByTagNameNS(namespace, tag);
        if (found.length !== 1 || found[0].parentNode !== root) throw new Error('Expected one Tizen widget ' + tag + '.');
        return found[0];
    }
    const app = child(tizen, 'application');
    const id = app.getAttribute('package');
    const application = /^([a-zA-Z0-9]{10})\.[a-zA-Z0-9][\w-]*$/.exec(app.getAttribute('id'));
    if (!application || application[1] !== id) throw new Error('Invalid Tizen TV application identity.');
    if (!['tv-samsung', 'tv'].includes(child(tizen, 'profile').getAttribute('name'))) throw new Error('Expected a Tizen TV profile.');
    requireFile(child(widgets, 'content').getAttribute('src'));
    addIcon(child(widgets, 'icon').getAttribute('src'), 117);
}

export function widget(archive) {
    if (typeof archive !== 'string' || !/^[\w][\w-]*\.wgt$/.test(archive) || /^(aux|con|nul|prn|com[1-9]|lpt[1-9])\./i.test(archive)) {
        throw new Error('Invalid unsigned Tizen .wgt filename.');
    }
    return ({ directory, context: { work, run }, text, members, requireFile, addIcon }) => {
        validate(text, requireFile, addIcon);
        if (members.some(file => /^(author-signature\.xml|signature\d+\.xml|.*\.wgt)$/i.test(file))) {
            throw new Error('An unsigned widget cannot contain signatures or a previous widget.');
        }
        // localPage recreated this directory, so zip never updates a stale widget.
        const entries = members.sort();
        const result = path.join(directory, archive);
        const options = { in: directory, image: null, env: { ZIPOPT: '', UNZIPOPT: '', UNZIP: '', ZIPINFO: '', ZIPINFOOPT: '' } };
        let packed;
        try {
            run(['zip', '-qX', archive, ...entries], options);
            if (!fs.lstatSync(result, { throwIfNoEntry: false })?.isFile()) throw new Error('Missing ' + archive);
            run(['unzip', '-tqq', archive], options);
            packed = run(['unzip', '-Z1', archive], { ...options, isRead: true }).trim().split(/\r?\n/).sort();
        } catch (cause) {
            throw new Error('The unsigned Tizen widget needs working zip and unzip commands on PATH.', { cause });
        }
        if (entries.join('\n') !== packed.join('\n')) throw new Error('Unexpected files in ' + archive);
        fs.renameSync(result, path.join(work, archive));
        return { [archive]: archive };
    };
}
