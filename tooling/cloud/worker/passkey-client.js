// Shared by the panel and the standalone account script. Keep this function
// self-contained so the Worker can include it in /account.js without another request.
export async function useCloudPasskey(options, register = false) {
    // Object methods stay self-contained when the bundler preserves function names.
    const { decode, encode } = {
        decode(value) {
            return Uint8Array.from(atob(value.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
        },
        encode(bytes) {
            return btoa(Array.from(new Uint8Array(bytes), (n) => String.fromCharCode(n)).join(''))
                .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
        },
    };
    const parse = register ? PublicKeyCredential.parseCreationOptionsFromJSON : PublicKeyCredential.parseRequestOptionsFromJSON;
    let publicKey;
    if (parse) {
        publicKey = parse.call(PublicKeyCredential, options);
    } else {
        // WebAuthn predates the JSON helpers. Convert the binary fields Cloud sends.
        publicKey = { ...options, challenge: decode(options.challenge) };
        if (register) publicKey.user = { ...options.user, id: decode(options.user.id) };
        const list = register ? 'excludeCredentials' : 'allowCredentials';
        if (options[list]) publicKey[list] = options[list].map((key) => ({ ...key, id: decode(key.id) }));
    }
    const credential = register ? await navigator.credentials.create({ publicKey }) : await navigator.credentials.get({ publicKey });
    if (!credential) throw new DOMException('Passkey request canceled.', 'NotAllowedError');
    if (credential.toJSON) return credential.toJSON();
    const { id, rawId, type, response } = credential;
    const fields = register ? {
        attestationObject: encode(response.attestationObject), transports: response.getTransports?.() ?? [],
    } : {
        authenticatorData: encode(response.authenticatorData), signature: encode(response.signature),
        userHandle: response.userHandle ? encode(response.userHandle) : undefined,
    };
    return {
        id, rawId: encode(rawId), type, clientExtensionResults: credential.getClientExtensionResults(),
        response: { clientDataJSON: encode(response.clientDataJSON), ...fields },
    };
}
