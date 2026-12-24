const GUIDELINES = 'https://developer.apple.com/app-store/review/guidelines/';
const COMPLETE_REVIEW = 'https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review';
const CHINA = 'https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information';

const NOTES = `Field Notes keeps short notes with a picture,
a sound and a place. For people who work outdoors. Free.

To sign in: tap Sign in and enter the demo account's
user name. Its password is the six-digit code. No email
is sent for this account.

Permissions:
- Camera: open a note, tap Picture.
- Microphone: open a note, tap Sound.
- Location: open a note, tap Place.

To delete an account: Settings, Account, Delete account.
Please try it with an account of your own.

Services: our own server keeps the notes. Apple and
Google sign people in.
Tested on: iPhone 17 (iOS 27.2), iPad Air (iPadOS 27.2).
The app is the same in every country.`;

export default {
    slug: 'first-app-store-release',
    title: 'Your first App Store release',
    description: 'Take a new iOS or macOS app from its first upload to App Review: what to decide first, what crossbind sends, what you answer yourself and what a reviewer needs.',
    lede: "A first release has steps no later one has, and some of them only you can do, in App Store Connect. This page puts them in order. The [App Store](/guide/app-store/) page has each command, file and limit.",
    blocks: [
        {
            type: 'table',
            head: ['Step', 'Who does it'],
            rows: [
                ['[Decide what stays](#decide): the app ID and the name', 'You'],
                ['[Upload a build](#upload) and create the app in App Store Connect', 'crossbind uploads, you fill in one form'],
                ['[Write the store page](#store-page)', 'You write files, crossbind sends them'],
                ["[Answer App Store Connect's questions](#questions): price, privacy, rights", 'You, on its site'],
                ['[Prepare App Review](#review): a demo account, notes, a recording', 'You write files, crossbind sends them'],
                ['[Try the TestFlight build](#try) as the reviewer will', 'You, on a real device'],
                ['[Submit](#submit)', 'crossbind, when you run the command'],
            ],
        },

        { type: 'h2', id: 'decide', text: 'Decide what stays' },
        {
            type: 'ul',
            items: [
                "**The app ID**, `app({ id })`. App Store Connect keeps it for good. Sign in with Apple and the links that open your app are tied to it too, so settle it before you set those up. Use a domain you own, reversed: `com.example.myapp`.",
                "**The name in the store**, at most 30 characters. No other app may have it in the same language.",
                "**The name under the icon**, `app({ name })`. iOS shortens one that does not fit, and may drop its space. Look at it on a phone.",
            ],
        },
        {
            type: 'p',
            text: `Then check the app against the [App Review Guidelines](${GUIDELINES}). Start with these four:`,
        },
        {
            type: 'ul',
            items: [
                'The app is finished: no demo, no beta, no placeholder text, no dead link (2.1, 2.2).',
                'An app that lets people create an account lets them delete it too, inside the app (5.1.1).',
                "An app that signs people in with Google or another company's account also offers a login that lets them hide their email address, such as Sign in with Apple (4.8).",
                'The privacy policy is linked in the app as well as on its store page (5.1.1).',
            ],
        },

        { type: 'h2', id: 'upload', text: 'Upload a build and create the app' },
        {
            type: 'p',
            text: 'Upload first, as the upload registers the app ID with Apple, and the form for a new app lists only registered ones:',
        },
        { type: 'code', file: 'shell', code: 'crossbind upload app-store -p ios,macos   # or ios alone' },
        {
            type: 'p',
            text: 'Run it in a terminal. It stops at the missing app and opens App Store Connect. Choose **Apps › + › New App**, tick iOS, and macOS if the app goes there too, and pick your app ID as the bundle ID. The SKU is a name for your own records, which nobody else sees: the app ID will do. Then press Enter in the terminal, and the upload goes on without building again.',
        },

        { type: 'h2', id: 'store-page', text: 'Write the store page' },
        {
            type: 'p',
            text: 'The page is a folder of files in your project, `store/app-store` ([its files](/guide/app-store/#listing)). A first release needs a description, keywords, a support address, a privacy policy address, a category, the age rating, a copyright line and screenshots.',
        },
        {
            type: 'ul',
            items: [
                "**Screenshots**: one set for the large iPhone (`APP_IPHONE_67`), one for the 13-inch iPad (`APP_IPAD_PRO_3GEN_129`) and one for the Mac (`APP_DESKTOP`). App Store Connect scales the iPhone's down for smaller ones: their tabs show the pictures faded, with 0 of 10, and that is fine. Show the app in use.",
                '**Copyright**: the year and the person or company that owns the app, as `2026 Example Ltd.` Apple adds the © sign.',
            ],
        },
        {
            type: 'code',
            file: 'shell',
            code: `crossbind store app-store          # checks the files
crossbind store app-store --send   # sends them, not to review`,
        },
        {
            type: 'p',
            text: 'Then look at the page in App Store Connect. Change what you do not like in the files and send again: the next send replaces what you type there. The icon shows once a build is attached, which the release does.',
        },

        { type: 'h2', id: 'questions', text: "Answer App Store Connect's questions" },
        {
            type: 'p',
            text: 'Apple takes these on its site alone. crossbind cannot see all of them, so go through the list yourself:',
        },
        {
            type: 'ul',
            items: [
                '**Pricing and Availability**: the price, 0 for a free app, and the countries.',
                '**App Privacy**: each kind of data that the app, your server and the code you use collect. Then press **Publish**: answers that are only saved do not count.',
                "**App Information › Content Rights**: whether the app has or shows other people's content, and that you may use it.",
                "**Business**: the agreements Apple asks you to accept, and whether you are a trader under European Union law. A trader's address, phone and email show on the store page there.",
                `**App Compliance**: for China mainland, whether the app makes content with AI or needs a security assessment. An open answer holds the app back there alone ([Apple's page](${CHINA})).`,
                "**App Store Version Release**, on the version's own page: whether an approved version goes out by itself or waits for you. By itself means that nobody asks you again.",
            ],
        },

        { type: 'h2', id: 'review', text: 'Prepare App Review' },
        {
            type: 'p',
            text: `A person at Apple opens the app with nothing but what you send. Apple rejects a submission that leaves something out ([its list](${COMPLETE_REVIEW})). Everything goes in \`store/app-store/review_information/\`:`,
        },
        {
            type: 'ul',
            items: [
                '**Your contact details**, in `private.json`: name, phone and email. Keep this file out of Git.',
                '**A demo account**, in `private.json` too, if the app has a login. It has to work every time, on several devices, until the review ends. A code sent by email or text message never reaches the reviewer, so give this one account a fixed code, and keep nothing of value in it.',
                '**Something to look at**: put sample content in that account, enough to reach every feature and every permission the app asks for.',
                '**Notes**, in `notes.txt`: what the app is, how to sign in, where each permission is asked for, which services it uses and what you tested it on.',
                "**A screen recording**, in `attachments/`: a minute that shows the main use and the permissions, one for iOS and one for macOS. Apple requires a video only of an app that needs other hardware, filmed with a camera. For any other app a recording helps where the main use takes more than opening it. Check it for your own location, messages and notifications.",
            ],
        },
        { type: 'code', file: 'review_information/notes.txt', code: NOTES },
        {
            type: 'p',
            text: '`crossbind store app-store --send` sends these too. Where the iOS and macOS apps differ, give each [its own notes and files](/reference/app/stores/#store-metadata-files).',
        },

        { type: 'h2', id: 'try', text: 'Try the TestFlight build' },
        {
            type: 'p',
            text: 'The build TestFlight has is the one the reviewer gets. Install it on a real device, not a simulator, and follow your own notes line by line:',
        },
        {
            type: 'ul',
            items: [
                'Sign out, then sign in with the demo account.',
                'Create a new account, and delete it.',
                'Allow each permission, then refuse it: the app says what is missing and goes on.',
                'Open every link of the store page and of the app.',
            ],
        },
        {
            type: 'p',
            text: 'A fault you find here costs you an upload. The same fault costs a rejection once the reviewer finds it.',
        },

        { type: 'h2', id: 'submit', text: 'Submit' },
        { type: 'code', file: 'shell', code: 'crossbind release app-store -p ios,macos' },
        {
            type: 'p',
            text: 'This attaches the newest TestFlight build, sends the page and hands each version to App Review. Apple reviews iOS and macOS apart, so one may go out before the other. It asks nothing first: when an agent works for you, have it wait for your word before this command.',
        },
        {
            type: 'p',
            text: 'While a version waits or is in review, its build and its screenshots stay as they are, and so do the name, the subtitle, the privacy policy address, the categories and the age rating, which both platforms share. Keep your server up, and leave the demo account and its content alone.',
        },
        {
            type: 'p',
            text: "To take it back, choose **App Review** in App Store Connect's sidebar, then the submission, then **Cancel Submission**. A later release starts the review over.",
        },

        { type: 'h2', id: 'answer', text: "After Apple's answer" },
        {
            type: 'ul',
            items: [
                '**Approved**: the version goes out by itself, or once you press **Release This Version**. Allow a day for it to show in every country. Then turn off the fixed code of the demo account, and put the store link on your site.',
                '**Rejected, and the reviewer missed something**: answer with **Reply to App Review**, on the App Review page. Say where to tap, or attach a recording. This needs no new build.',
                "**Rejected, and the text or a picture is at fault**: cancel the submission, correct the files and run `crossbind release app-store` again.",
                "**Rejected, and the app is at fault**: correct it, cancel the submission, upload a new build, try it, and release again. The version number may stay: each upload takes the next build number.",
            ],
        },
    ],
};
