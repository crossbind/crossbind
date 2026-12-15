import path from 'node:path';

// crossbind's installer of a Linux app as one archive beside its folder, which unpacks anywhere its user can write and
// registers nothing: a Linux app that lists updater() updates itself from it. macOS's tar adds no AppleDouble files of
// extended attributes with COPYFILE_DISABLE, and no pax headers of them with --no-xattrs, which GNU tar warns about on
// every file it unpacks.
export default function tarGz() {
    return {
        name: 'tar-gz',
        contract: 13,
        root: import.meta.dirname,
        options: {},
        packager: {
            from: { linux: ['app', 'executable'], linuxmusl: 'executable', macos: 'executable' },
            makes: 'tar.gz',
            make({ file, name, work, run }) {
                const archive = `${work}/${name}.tar.gz`;
                // On this machine: no image is needed for it.
                run(['tar', '--no-xattrs', '-czf', archive, '-C', path.dirname(file), path.basename(file)], { image: null, env: { COPYFILE_DISABLE: '1' } });
                return [archive];
            },
        },
    };
}
