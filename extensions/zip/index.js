import fs from 'node:fs';
import path from 'node:path';

// crossbind's installer of a Windows app as one zip beside its folder, of the app as signed, which the windows image
// makes. It registers nothing.
export default function zip() {
    return {
        name: 'zip',
        contract: 13,
        root: import.meta.dirname,
        options: {},
        packager: {
            from: { windows: ['app', 'executable'] },
            makes: 'zip',
            make({ file, name, work, run }) {
                const archive = `${work}/${name}.zip`;
                fs.rmSync(archive, { force: true });
                run(['zip', '-q', '-r', '-X', archive, path.basename(file)], { in: path.dirname(file) });
                return [archive];
            },
        },
    };
}
