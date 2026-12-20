import { createRemoteJWKSet, jwtVerify } from 'jose';

const publicKeys = {
    apple: createRemoteJWKSet(new URL('https://appleid.apple.com/auth/keys')),
    google: createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs')),
};

// The provider is selected by the server callback, never by a JWT header or claim.
export async function verifyIdToken(provider, token, now, keys = publicKeys) {
    try {
        const { payload } = await jwtVerify(token, keys[provider], {
            algorithms: ['RS256'], currentDate: new Date(now), requiredClaims: ['iss', 'aud', 'sub', 'iat', 'exp'],
        });
        return payload;
    } catch {
        throw new Error('The sign-in token could not be verified.');
    }
}
