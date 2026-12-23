// crossbind.dev's MTA-STS policy (RFC 8461). A sender that finds the _mta-sts TXT record fetches it here, on
// mta-sts.crossbind.dev, and then delivers crossbind.dev's mail only over TLS to the MX hosts it names, Google
// Workspace's. A changed policy needs a new id in that record: README.md has the records and the step back to testing.
export const POLICY = ['version: STSv1', 'mode: enforce', 'mx: aspmx.l.google.com', 'mx: *.aspmx.l.google.com', 'max_age: 1209600', ''].join('\r\n');

export default {
    fetch(request) {
        if (new URL(request.url).pathname !== '/.well-known/mta-sts.txt') return new Response('Not found\n', { status: 404 });
        return new Response(POLICY, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
    },
};
