import { DISCUSSIONS_URL, PRIVACY_EMAIL } from '../data.js';

// /privacy/: what crossbind.dev, the playground and crossbind cloud keep, for how long, and how to
// delete it, and what the CLI (extensions/google-play/) and crossbind cloud, for a chat, do with a Google sign-in for
// Google Play, which Google asks the policy its consent screen links to say, and the CLI with an Ubuntu One one for the
// Snap Store (extensions/snap-store/). Every period here is one the code enforces; change them together.

export default {
    kind: 'document',
    slug: 'privacy',
    title: 'Privacy',
    description: 'What crossbind.dev, the playground and crossbind cloud keep about you, for how long, how to delete it, and where a Google sign-in for publishing stays.',
    lede: "crossbind.dev has no analytics and sets no tracking cookies. The playground and crossbind cloud keep what they need to run and to stop abuse: your email address, your GitHub id and name, or Apple's or Google's id for you, once you sign in, how much you used, the apps you make with an assistant, and a project's web build that you upload as a snapshot. No GitHub or Google token, nothing to pay with. Apple's token is kept encrypted, only to end your Sign in with Apple. The CLI's Google sign-in for publishing to Google Play stays on your machine; an upload from a chat uses its own once, and crossbind cloud does not keep it. Last changed 29 December 2026.",
    section: 'Privacy',
    path: '/privacy',
    href: '/privacy/',
    bindingInEnglish: true,
    blocks: [
        { type: 'h2', id: 'site', text: 'This site' },
        {
            type: 'p',
            text: 'The pages are static files served by Cloudflare. Your browser keeps your theme and your edits to the samples in the playground and the tutorial in its local storage; none of it leaves your browser.',
        },

        { type: 'h2', id: 'playground', text: 'The playground' },
        {
            type: 'ul',
            items: [
                'An unedited sample runs a module built along with this site and sends nothing. Once its native files, packages or imports change, Run sends the project to the playground compiler: `main.js`, the files under `native/` and the names of its packages. It builds them in a sandbox without network access, reads `main.js` only for its imports, and deletes them afterwards. The result, the module with its build log, is cached under a hash of the project for up to a week, or ten minutes when the build failed, so the same code compiles once.',
                'Compiles count per network (your IP address, or the /64 an IPv6 address belongs to) or per account, for the day. Without an account, Cloudflare Turnstile checks your browser before a compile.',
                "Signing in, with Apple, Google or GitHub, asks for your email address alone. It records that address, your GitHub id and name, and when GitHub made a GitHub account younger than 30 days, or Apple's or Google's id for you, and sets a cookie that keeps you signed in for 30 days or until you sign out.",
                'An account with no GitHub account linked, one made by signing in with Apple, Google or an email code, compiles 20 a day of its own, with no browser check, and has no cloud build minutes for its first 30 days, or until it links a GitHub account at least 30 days old. An account that a GitHub account younger than 30 days made, or was linked to, has the same until that GitHub account is 30 days old.',
                '`main.js` runs only in your browser, in a sandboxed frame.',
            ],
        },

        { type: 'h2', id: 'cloud', text: 'crossbind cloud' },
        {
            type: 'ul',
            items: [
                '`crossbind login` signs in as a device does, below: with a code you approve on crossbind cloud\'s device page, signed in there with Apple, Google or GitHub. crossbind cloud gives your machine a token of its own, which it keeps only as a hash and your machine keeps in `~/.crossbind/credentials.json`.',
                'A cloud build sends your native sources and build files to a runner of your own, a virtual machine that only your builds use. It reaches crates.io, ConanCenter and GitHub, and only to download. It is stopped and wiped a minute after your last step; the files a step produces come back to your machine.',
                'crossbind cloud records how long your runners were up, per month and toolchain image, against your monthly minutes; `crossbind usage` shows it.',
                'While `crossbind app preview` runs, crossbind cloud keeps its session on your account\'s list, for your own devices: the project\'s name, an id made from its name and folder, the dev server\'s address on your network, and the key that pairs a device with it. Only the crossbind app signed in to your account reads them. Stopping the preview deletes its session; one that ends without stopping, as when its machine sleeps, leaves your devices\' list within ten minutes, and is deleted within a day.',
                '`crossbind app preview --cloud` uploads your project\'s web build to crossbind cloud as a snapshot, which the crossbind app signed in to your account opens from anywhere: its files, kept at Cloudflare (R2), with the project\'s name, an id made from its name and folder, and the key that pairs a device with it. Only the crossbind app signed in to your account reads them. A snapshot is kept for 30 days after its last upload; a new upload replaces it, and removing it, in the crossbind app or with `crossbind app preview --cloud --remove`, or deleting your account, deletes it at once. Its files are looked at only to answer a report of abuse.',
                "Each time it starts, the crossbind app asks crossbind's server at Cloudflare whether there is an update of its page. The question names the platform and the app's build, not you or your account; as with any request, Cloudflare sees your IP address.",
                "An app that you make with an assistant connected to crossbind cloud, or on crossbind cloud's own pages, is kept there: the source of every version you save, its name, its store texts and a note of what changed, with who saved each version and when. It is kept until the app, or the account that owns its workspace, is deleted. The members of that workspace can read it, and so can an assistant you let read it.",
                "A connected assistant reads or changes only what you allow. crossbind cloud keeps which assistant it is, what you allowed and its tokens, as hashes, until you disconnect it or the connection ends, 30 days after you made it. What the assistant reads from your apps, their source included, also reaches the company that runs it, under that company's own privacy policy.",
                'No link opens the app to someone who is signed out. A version you open in the crossbind app is kept as a snapshot is, for your account alone, and deleting the app deletes it too.',
            ],
        },

        { type: 'h2', id: 'sign-ins', text: 'Your account\'s sign-ins' },
        {
            type: 'ul',
            items: [
                "Your account is crossbind's own. You sign in to it, on its page at [api.crossbind.dev/login](https://api.crossbind.dev/login), with an Apple ID, a Google account, a GitHub account or more than one of them: one of each can be linked to it, and one unlinked as long as another is left. A passkey you add, or a code sent to your email address, signs in too.",
                "Every account has one email address, which has to be verified: the one Apple, Google or GitHub gives when you sign in, or one you verify with a code. An account made without one takes it at its next sign-in with one of them. crossbind uses it to sign you in with a code and to write to you about your account, so whoever reads its mail can sign in to the account. You can change it on your account's page, not remove it; the one it replaces is handled as an unlinked sign-in is, below.",
                "No sign-in asks for a name; you can give your account one on its page. The members of an organization you join see your email address, and that name once you give it, and so does a person you invite. Anyone else, such as a person you share a preview with, sees that name, or without one your GitHub name or the last four digits of your account's id, and never your email address.",
                'A first sign-in with an Apple ID, a Google account or a GitHub account that crossbind does not know makes no account until you say so on that page. What the sign-in confirmed waits in your browser alone, for ten minutes.',
                "Sign in with Apple asks Apple for your email address, and for no name. Hide My Email gives crossbind an address of Apple's that forwards to yours. crossbind keeps Apple's id for you, which Apple makes for crossbind alone, and the token of your last sign-in, encrypted, only to end crossbind's access at Apple. To end it, unlink the Apple ID on your account's page or delete the account: crossbind then revokes the token, and Apple may email you about it.",
                "Sign in with Google asks Google for your email address, and for no name. crossbind keeps Google's id for you and no Google token: the one a sign-in gives goes unused and expires within the hour. To end it, unlink the Google account on your account's page or delete the account; to also remove crossbind from your Google Account, remove it under Your connections to third-party apps & services, on its Security page.",
                "Sign in with GitHub asks GitHub for permission to read your email addresses. crossbind keeps the primary one alone, beside your GitHub id and name, and no GitHub token: the one a sign-in gives is used for that sign-in alone. To end it, unlink the GitHub account on your account's page or delete the account.",
                'A passkey you add to your account is a key pair that stays on your device or in your password manager. crossbind keeps its public key, its name and when you added and last used it, and nothing that could sign in as you.',
                'A sign-in unlinked from an account that has used cloud build minutes this month stays with that account until the month ends, so that it cannot start a fresh month of minutes elsewhere: until then it signs in to nothing, and can be linked back. Unlinked from an account without them, it is deleted at once.',
                'A device that runs `crossbind login` signs in with a code. You enter the code on [api.crossbind.dev/device](https://api.crossbind.dev/device), signed in there, and approve it. The page shows what asked (the CLI and its version) and the country it asked from, as Cloudflare reads it from the device\'s address, and once you approve, a number that you type on the device. The code works for ten minutes, and what it recorded, what asked and its country among it, is deleted within a day.',
                "The crossbind app signs in through your system's browser: you sign in on crossbind cloud's page there, or continue as the account that browser is signed in to, and the browser hands the app a code that the app trades for a token of its own. What the app asked waits in your browser alone, for half an hour; the code works once and for two minutes, is kept only as a hash, and is deleted within a day.",
                'On a TV, which has no browser to sign in with, the crossbind app shows a code and its QR code. You approve it on your phone, in the crossbind app or on the page above, which show what asked and its country in the same way. Of the network the TV asked from, crossbind keeps only a keyed hash, never the address, so that a phone on the same network needs no number. It is deleted with the code, within a day.',
                'Your account\'s page lists the devices signed in to it, each machine of `crossbind login` and each crossbind app, by what asked and when each signed in and was last used: Sign out ends one, and Sign out everywhere ends them all, every browser included.',
            ],
        },

        { type: 'h2', id: 'stores', text: 'Publishing to the app stores' },
        {
            type: 'ul',
            items: [
                '`crossbind upload` and `crossbind release` send your app from your machine, or from your CI, straight to Google Play, App Store Connect, the Microsoft Store, the Meta Horizon Store, the Snap Store or GitHub Releases, with your own accounts. None of it passes through crossbind.dev or crossbind cloud, and crossbind runs no server for it.',
                "To publish to Google Play, the CLI can sign in with your Google account, in your browser, on Google's own page. It asks for one permission alone, to view and manage your Google Play Developer account (`androidpublisher`): not your email, your profile or anything else. Google sends your browser back to your own machine, and the CLI takes its tokens from Google directly.",
                'Your machine keeps that sign-in in its own keychain: the macOS Keychain, a file only your Windows account can decrypt, or the Secret Service on Linux. An upload keeps the short-lived token it makes from it in memory alone.',
                "The CLI uses the sign-in only for an upload you run: to read the version codes your app's tracks hold, upload the bundle and its native debug symbols, put the release on the track you name, and update your app's store listing from the files your project holds for it. It shares it with no one and uses it for nothing else.",
                'To end it, remove crossbind under Your connections to third-party apps & services, on the Security page of your Google Account, or run `crossbind config delete GOOGLE_PLAY_SIGN_IN` in a project that uses Google Play to remove the stored sign-in from this machine. Earlier versions used the keychain entries `crossbind google-play` and `crossbind google play`. Delete those entries too if you have them.',
                'To publish to App Store Connect, the CLI uses the account Xcode is signed in to, or an App Store Connect API key you give it, which stays on your machine.',
                "To publish to the Microsoft Store, the CLI uses the Microsoft Entra ID application you give it. The application's key stays in your machine's keychain, and its tenant and client ids in crossbind's settings on your machine: `crossbind config delete MICROSOFT_STORE_CLIENT_SECRET` in a project that uses the Microsoft Store removes the key. With the key the CLI takes a short-lived token from Microsoft, which it keeps in memory alone.",
                "To publish to the Meta Horizon Store, the CLI uses the token you make in Meta's dashboard, and keeps it in your machine's keychain: `crossbind config delete META_HORIZON_STORE_TOKEN` in a project that uses the Meta Horizon Store removes it. It gives the token to Meta's own upload program on its command line, where other users of your machine can see it while the program runs.",
                "To publish to the Snap Store, the CLI signs in with your Ubuntu One account, in your browser, on Ubuntu One's own page, and never sees your password. The sign-in it gets carries your account's name and e-mail address, lasts a year and stays in your machine's keychain, as Google's does: `crossbind config delete SNAP_STORE_CREDENTIALS` in a project that uses the Snap Store removes it.",
                "To publish to GitHub Releases, the CLI uses the token you give it in `GH_TOKEN` or `GITHUB_TOKEN`, or the sign-in of the GitHub CLI, only for a release you publish: to find or make the release of your app's version, upload its files and put it out. It keeps no token of its own and passes none to your app's build.",
                "You can also send an app that you made with an assistant connected to crossbind cloud to Google Play from the chat, through crossbind cloud. You sign in with your Google account on Google's own page, which asks for the same one permission. crossbind cloud uses the token it gets for that upload alone, to put the bundle on your app's internal testing track. It never stores the token and asks for no lasting access; the token expires within the hour.",
                "crossbind cloud makes such an app's upload key and signs with it. It keeps the key encrypted, to sign the next versions you send. You can download the key or remove it on the app's Publish page, and deleting the app or your account deletes it.",
            ],
        },

        { type: 'h2', id: 'how-long', text: 'How long it stays' },
        {
            type: 'table',
            head: ['What', 'Kept'],
            rows: [
                ['Playground sources', 'Until the compile ends'],
                ['Compile results and build logs', 'Up to a week, under a hash of the sources'],
                ['Compile counts per network and per account', 'A day or two'],
                ['Your GitHub id, name and sign-in times, and when GitHub made a GitHub account younger than 30 days', 'Until you delete your account'],
                ['Your email address', 'Until you change it or delete your account'],
                ['The name you give your account', 'Until you change it or delete your account'],
                ["Apple's id for you", 'Until you unlink it or delete your account'],
                ["Google's id for you", 'Until you unlink it or delete your account'],
                ["A passkey's public key, name and times", 'Until you remove it or delete your account'],
                ['A sign-in unlinked from an account with build minutes this month', 'Until the month ends'],
                ['A first sign-in waiting for your answer', 'Ten minutes, in your browser alone'],
                ["Apple's token of your last sign-in, encrypted", 'Until you unlink it or delete your account'],
                ["Google's tokens", 'None: each expires within the hour'],
                ['A code sent to your email address, as a hash, with the address', 'It works ten minutes, and is deleted within a day'],
                ['How many emails an address got and a network asked for, under a hash', 'Up to 31 days'],
                ['An email address that a team invites', 'Up to two days; if the invitation is accepted, until a day after the member leaves the team'],
                ["A device's sign-in code, with what asked and its country", 'It works ten minutes, and is deleted within a day'],
                ['What the crossbind app asked, while you sign it in', 'Half an hour, in your browser alone'],
                ["The crossbind app's sign-in code, as a hash", 'It works two minutes and once, and is deleted within a day'],
                ['Tokens of the CLI and the crossbind app, as hashes', 'Until you sign out, or 90 days unused'],
                ["A preview's session: the project's name and id, the dev server's address, the key that pairs a device", 'Until the preview stops; within ten minutes if it ends without stopping, and deleted within a day'],
                ["A snapshot: your project's web build, its name and id, the key that pairs a device", '30 days after its last upload, or until a new upload replaces it or you remove it'],
                ['An app you make with an assistant: the source of each version, its name, store texts and notes', 'Until the app, or the account that owns its workspace, is deleted'],
                ['An assistant you connect: which one, what you allowed, and its tokens as hashes', 'Until you disconnect it, or 30 days'],
                ["A workspace's activity: who did what, and when", '90 days'],
                ["The CLI's Google sign-in for Google Play", "In your machine's keychain alone, until you end it"],
                ['The upload key of an app you send to Google Play from a chat, encrypted', 'Until you remove it, or delete the app or your account'],
                ["What you sent to Google Play from a chat: the app's ID and version, when, and how it ended", 'Until you delete the app or your account'],
                ['Cloud build minutes per month and image', 'The current month and the three before it'],
                ['Files on your cloud runner', 'Until it stops, a minute after your last step'],
                ['Service logs: what happened, with your account id or network', 'Seven days, at Cloudflare'],
            ],
        },
        {
            type: 'p',
            text: 'Totals for everyone together, which name no one, are kept to cap what a day and a month may cost.',
        },

        { type: 'h2', id: 'delete', text: 'Delete your account' },
        {
            type: 'p',
            text: "Sign in on [your account's page](https://api.crossbind.dev/login) and choose Delete account. In the crossbind app, open Settings, press Delete account… and type `delete`. From a machine signed in with `crossbind login`, run:",
        },
        { type: 'code', file: 'shell', code: 'crossbind account delete --yes' },
        {
            type: 'p',
            text: "Each of these deletes your account, with the sessions of its previews and its snapshots, and signs out every machine at once. Two things stay after it, under your account's id with its email address and the Apple ID, Google account or GitHub account it signed in with: this month's build minutes, until the month ends, so that signing in again does not bring a fresh month; and, for an account blocked for abuse, the block. To also remove crossbind from your GitHub account, revoke it under Settings, Applications, Authorized OAuth Apps.",
        },

        { type: 'h2', id: 'who', text: 'Who runs it' },
        {
            type: 'p',
            text: `crossbind and crossbind cloud are run by the crossbind open-source project, on Cloudflare (hosting, the compiler and the runners, email, Turnstile, logs) with Apple, Google and GitHub for signing in; each handles what passes through it under its own privacy policy. For anything about your data, write to [${PRIVACY_EMAIL}](mailto:${PRIVACY_EMAIL}). General questions go to [GitHub Discussions](${DISCUSSIONS_URL}), without personal details there.`,
        },
    ],
};
