# @crossbind/mta-sts

crossbind.dev's mail policy for other mail servers: [MTA-STS](https://www.rfc-editor.org/rfc/rfc8461) asks them to
deliver crossbind.dev's mail only over TLS, to the MX hosts it names, and
[TLS reporting](https://www.rfc-editor.org/rfc/rfc8460) has them say each day how that went. Without it, anyone between
two mail servers can strip their TLS and read the mail, such as a report sent to `security@crossbind.dev`.

`worker.js` serves the policy at https://mta-sts.crossbind.dev/.well-known/mta-sts.txt. `pnpm test` checks it, and that
it names every MX host crossbind.dev has (Google Workspace's five).

## Records

Beside the Worker, in crossbind.dev's DNS:

| Name         | Type | Value                                              |
| ------------ | ---- | -------------------------------------------------- |
| `_mta-sts`   | TXT  | `v=STSv1; id=20261224`                             |
| `_smtp._tls` | TXT  | `v=TLSRPTv1; rua=mailto:tls-reports@crossbind.dev` |

`mta-sts.crossbind.dev` itself needs no record: the Worker's custom domain makes it, with its certificate.
`tls-reports@crossbind.dev` is an alias in Google Workspace.

## Deploy

1. `pnpm --filter @crossbind/mta-sts run deploy`, which runs the tests first.
2. `curl -i https://mta-sts.crossbind.dev/.well-known/mta-sts.txt` answers 200 with the policy.
3. Only then the `_mta-sts` record: it tells senders a policy is there to fetch.

## Changing the policy

A sender keeps the policy it fetched for `max_age` seconds and fetches it again only when the `_mta-sts` record's `id`
changes. So every change is: edit `POLICY` in `worker.js` and its test, deploy, then give the record a new `id` (the
day, as `20261224`).

- **`mode: enforce`, since 24 Dec 2026:** a sender that cannot reach a named MX host over valid TLS keeps the mail rather
  than send it in the clear.
- **To stop enforcing**, when the TLS reports show failures: `mode: testing` and `max_age: 86400`.
- **Before mail moves to other MX hosts:** name the new hosts beside the old ones and deploy that a `max_age` ahead, or
  senders that cached the old policy refuse the new hosts.
