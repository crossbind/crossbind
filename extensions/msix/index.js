import { makePackage, msixVersion, packageName } from './src/package.js';
import { commonName, certificateFor as signingCertificate, windowsPublisher } from './src/publisher.js';
import { WINDOWS_KEY, windowsSigner } from '@crossbind/extension-windows/signing';

const NO_KEY = "crossbind: Windows installs no MSIX package that is not signed, and CROSSBIND_WINDOWS_SIGNING_STORETYPE names no key: set it and the key it names.";

// The app's id and the subject of the certificate that signs it, which Windows holds the package's publisher to.
function identityOf(context, signer) {
    const { subject } = signingCertificate(context, signer);
    return { name: packageName(context.product.id, "the app's id"), publisher: windowsPublisher(subject), publisherDisplayName: commonName(subject) };
}

// The packager of a Windows app as the MSIX package its developer hands out, signed with the app's key.
export default function msix() {
    return {
        name: 'msix',
        contract: 13,
        root: import.meta.dirname,
        options: {},
        settings: WINDOWS_KEY,
        packager: {
            from: { windows: 'app' },
            makes: 'msix',
            needs: {
                id: { why: 'an MSIX package is named by the app\'s id' },
                icon: { why: 'an MSIX package shows the app by logos made from its icon' },
            },
            check(context) {
                msixVersion(context.product.version);
                const signer = windowsSigner(context.settings);
                if (!signer) return { missing: [NO_KEY] };
                identityOf(context, signer);
                return {};
            },
            make(context) {
                const signer = windowsSigner(context.settings);
                const output = makePackage(context, `${context.work}/${context.name}.msix`, identityOf(context, signer));
                context.run(['sh', signer.script, output], signer.options);
                return [output];
            },
        },
    };
}
