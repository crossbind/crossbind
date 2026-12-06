import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// The deploy's gate on crossbind.dev/.well-known/security.txt. The build signs the file only when it is given the key,
// which the deploy job alone holds, and checks the signature against the published key as it signs; a build without
// the key writes the file unsigned, so an unsigned file here means the key never reached the build.

export function securityTxtFailure(dist) {
    const file = path.join(dist, '.well-known', 'security.txt');
    if (!fs.existsSync(file)) return `${dist} has no .well-known/security.txt`;
    const text = fs.readFileSync(file, 'utf8');
    const isSigned = text.startsWith('-----BEGIN PGP SIGNED MESSAGE-----\n') && text.includes('\n-----BEGIN PGP SIGNATURE-----\n');
    if (!isSigned) return `${file} is not signed: give the build the signing key in CROSSBIND_SITE_SECURITY_TXT_KEY`;
    return null;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const failure = securityTxtFailure(path.resolve(process.argv[2] ?? 'dist'));
    if (failure) {
        process.stderr.write(`${failure}\n`);
        process.exit(1);
    }
    process.stdout.write('security.txt is signed.\n');
}
