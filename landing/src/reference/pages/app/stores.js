export default {
    slug: 'app/stores',
    title: 'Stores',
    description: 'What each store takes, its keys and listing files, and publishing from CI.',
    lede: 'The stores an app is published to: what each takes, the keys and listing files it reads, and how to publish from CI.',
    blocks: [
        {
            type: 'p',
            text: '`crossbind upload <store>` builds the app and sends it to the testers of the store it names first, before any option of Vite\'s: `google-play` puts its bundle out to the testers of a Google Play testing track, `app-store` the iOS and the macOS app to App Store Connect, whose TestFlight hands them to testers, `microsoft-store` a Windows app\'s MSIX packages into a submission it leaves for the release, `snap-store` a Linux app\'s snaps to a testing channel of the Snap Store, `meta-horizon-store` a Quest app\'s APK to a testing channel of the Meta Horizon Store, and `github` a desktop app\'s installers and update into a draft GitHub release. An upload changes nothing the store shows its users: `crossbind release` puts out what the testers have, with no build (see [Releasing to everyone](/reference/app/stores/#releasing-to-everyone)). `-p` names the platforms in the order they go, as `-p ios,macos` for both apps of `app-store`. Without `-p` go those of `CROSSBIND_PLATFORM`, else of `platforms` in `crossbind.config.js`, where `host` is the platform of this machine: with `host` alone on a Mac, `crossbind upload app-store` sends the macOS app and `crossbind upload google-play` stops. An upload of more than one platform checks what each needs before its first build, and where one fails after another went to the store, its error says which went and the `-p` that publishes the rest.',
        },
        {
            type: 'p',
            text: 'Each store\'s section below says what its own site takes once, by hand, before the first upload, as `crossbind store <store>` does: App Store Connect and Play Console make no app through their APIs, so the app is created there first, with `app({ id })` as its bundle ID or package name. An `app-store` upload runs on a Mac with Xcode, for the team of `app({ team })`.',
        },
        {
            type: 'p',
            text: 'Without a store, `crossbind upload`, `crossbind release` and `crossbind store` go to each store `stores` names in `crossbind.config.js`, in its order, or to those of them that take the platform `-p` names; without `stores`, the command stops and asks for a store.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `import app from '@crossbind/extension-app';
import googlePlay from '@crossbind/extension-google-play';
import appStore from '@crossbind/extension-app-store';

export default {
    stores: ['google-play', 'app-store'],
    extensions: [app(), googlePlay(), appStore()],
};`,
        },
        {
            type: 'p',
            text: 'Each store is a publisher, as an extension adds one: [Publishers](/reference/extension-api/publishers/#publishers) says how to write one, and an extension listed under the name of one of these six replaces it. A store\'s options go after its name, and one of another store\'s is refused.',
        },
        {
            type: 'p',
            text: 'A store\'s page, the listing, screenshots and settings `store/` holds, goes with a release, or alone with `crossbind store --send`, with no build (see [What each store takes](/reference/app/stores/#what-each-store-takes)), so a build for testers changes no page the store shows. An upload to Google Play sends the bundle and its release notes alone.',
        },

        { type: 'h2', id: 'releasing-to-everyone', text: 'Releasing to everyone' },
        {
            type: 'p',
            text: '`crossbind release [store]` puts out to everyone what the store\'s testers have, with no build, and sends the page `store/<store>` holds with it, as `--send` would. Each store does it its own way:',
        },
        {
            type: 'ul',
            items: [
                'Google Play puts on the production track the newest release its testing tracks have out to testers, with its name and release notes.',
                'App Store Connect hands App Review the version of `package.json`\'s number, with the newest build of it TestFlight\'s testers have; App Review puts it out once approved. A build still processing, or none, stops the release.',
                'The Microsoft Store submits the submission an upload left for certification, after which Partner Center signs the packages and puts them out.',
                'The Snap Store puts on its `stable` channel the newest snap its testing channels have for each architecture, and a release with a higher `--rollout`, or none, raises the share.',
                'The Meta Horizon Store copies the newest build of its testing channels to the store\'s own. Meta reviews a new app once you submit it in its dashboard; an approved app\'s build goes out to everyone at once.',
                'GitHub puts the version\'s draft release out, which GitHub makes the latest unless it has a newer version out.',
            ],
        },
        {
            type: 'p',
            text: '`--rollout 10`, or `10%`, starts with that share of the users: Google Play stages the release and the Microsoft Store rolls its packages out gradually, each raising the share later in Play Console or Partner Center, and App Store Connect releases the version in its own phases over 7 days once approved. `--rollout 100` reaches every user at once, as no `--rollout` does. GitHub reaches every user at once, so a release that goes to it takes no `--rollout` below 100, and stops before any store releases.',
        },
        {
            type: 'code',
            file: 'shell',
            code: `crossbind upload                 # each store stores names, to its testers
crossbind release --rollout 10   # then to everyone, starting with a tenth of the users`,
        },

        { type: 'h2', id: 'what-each-store-takes', text: 'What each store takes' },
        {
            type: 'p',
            text: 'A project\'s `store/` folder holds what the stores show of the app, a folder per store: `store/google-play`, `store/app-store`, for the iOS app and the macOS one alike, and `store/microsoft-store`. In each, a folder per language holds the listing\'s texts and images, by the names the sections below give, and the files beside them the app\'s settings, in that store\'s own terms. `crossbind store --send`, and a release, send what the store\'s API takes, and stop before anything goes at what the store would refuse: a text longer than it takes, an image of another size, or a PNG with transparency where it takes none.',
        },
        {
            type: 'p',
            text: 'The Snap Store shows an app\'s page in one language, so `store/snap-store` holds its files with no language folder: `store.json` (`title`, `summary`, `website`, `contact`, `categories`), `description.txt`, `icon.png`, `banner.png` and `screenshots/`.',
        },
        {
            type: 'p',
            text: '`store/meta-horizon-store` holds `release_notes.txt` alone, the notes an upload sends with the build: Meta takes [the app\'s page](/guide/meta-horizon-store/#page) in its dashboard.',
        },
        {
            type: 'p',
            text: '`crossbind store` says, of each store or the one it names, what an upload sends, what a release puts out, what `--send` sends, what to fix first, the steps only the store\'s own site takes, once for the app, each with the page, the value and the file to enter there, and what the store has now:',
        },
        {
            type: 'code',
            file: 'text',
            code: `$ crossbind store google-play
Google Play · Geosmith 1.0.0

crossbind upload google-play sends:
  ✓ the bundle, signed with the upload key, with its native debug symbols, on a testing track: internal, or the one --track names

crossbind release google-play puts out:
  ✓ the newest release the testing tracks have out to testers, on production, to the share of users --rollout gives at first
  ✓ with it, the page --send sends

crossbind store google-play --send sends:
  ✓ store/google-play/en-US: full description, short description, title; icon, feature graphic, 5 phone screenshots

By hand in Play Console, once for the app:
  1. Create the app, with dev.geosmith.app as its package name, as Play's API makes none.
     https://play.google.com/console
  …

Google Play has now:
  internal: versionCode 1000001 (1.0.0), a draft`,
        },
        {
            type: 'p',
            text: 'It builds nothing and asks for nothing, so it runs on any machine, and it exits with 1 at a problem, as a check of the listing in CI would. What a store has it tells with the credentials an upload takes where they are at hand, as the Google sign-in the keychain keeps, and else how to see it. `crossbind store --send`, or `crossbind store <store> --send`, sends the page with no build: on a terminal it asks for what is missing, as an upload does, and without one it names every missing piece at once. `-p` sends one platform\'s page, as `-p ios` App Store Connect\'s iOS one.',
        },

        { type: 'h2', id: 'store-metadata-files', text: 'Store metadata files' },
        {
            type: 'p',
            text: 'Put settings in `store/<store>/store.json` and localized short fields in `store/<store>/<locale>/listing.json`. Keep long descriptions, release notes, screenshots and artwork in the files listed in each store\'s section below. Both JSON files are optional. Each field has one source. To migrate a field, move its value into JSON and remove its old file in the same change. crossbind rejects the old per-field metadata files, including when the JSON file is absent. For example, move Google Play’s `en-US/title.txt` to the `title` property in `en-US/listing.json`. crossbind reports unknown keys, wrong types, duplicate sources and store limits before sending the affected listing. An omitted field preserves the store\'s value. An explicit `false` updates a boolean.',
        },
        {
            type: 'table',
            head: ['Store', 'Keys in `store.json`', 'Keys in each locale\'s `listing.json`'],
            rows: [
                [
                    '`app-store`',
                    '`copyright`, `primaryCategory`, `secondaryCategory`, `ageRating`, `review`, `platforms`',
                    '`name`, `subtitle`, `keywords`, `promotionalText`, `privacyPolicyUrl`, `supportUrl`, `marketingUrl`, `creativeAssets`',
                ],
                [
                    '`google-play`',
                    '`contactEmail`, `contactPhone`, `contactWebsite`, `privacyUrl`, `category`',
                    '`title`, `shortDescription`, `video`',
                ],
                [
                    '`microsoft-store`',
                    '`category`, `privacyUrl`, `websiteUrl`, `supportContact`',
                    '`title`, `shortDescription`, `devStudio`, `copyrightAndTrademarkInfo`, `keywords`, `features`',
                ],
            ],
        },
        {
            type: 'p',
            text: 'Use arrays of strings for keywords and features. Keep Google\'s Data safety CSV and Microsoft\'s certification notes, license terms and screenshot captions in their existing files. The store sections below describe which fields are uploaded and which appear as instructions for the store console.',
        },
        {
            type: 'p',
            text: 'For example, an Apple `store.json` can disable review sign-in on both platforms and set a copyright only for iOS.',
        },
        {
            type: 'code',
            file: 'JSON',
            code: `{
  "primaryCategory": "UTILITIES",
  "review": { "signInRequired": false },
  "platforms": { "ios": { "copyright": "2026 Example Ltd." } }
}`,
        },
        {
            type: 'p',
            text: '`platforms.ios` and `platforms.macos` can override `copyright` and `review.signInRequired`. Categories and age rating apply to the app. Move the contents of an earlier `age_rating.json` into `ageRating`. Put reviewer contact details and demo credentials in a Git-ignored `review_information/private.json`. Its optional string fields are `contactFirstName`, `contactLastName`, `contactEmail`, `contactPhone`, `demoAccountName` and `demoAccountPassword`. Supply both demo fields together. They imply required sign-in. Omit both when setting `signInRequired` to `false`. Put longer review instructions in `review_information/notes.txt`.',
        },
        {
            type: 'p',
            text: 'App Review reviews the iOS and macOS versions apart, so each can have its own notes and files, as a screen recording:',
        },
        {
            type: 'code',
            file: 'text',
            code: `store/app-store/review_information/
├── private.json        contacts and demo credentials, Git-ignored
├── notes.txt           every version's notes, at most 4000 characters
├── attachments/        files every version's App Review gets
├── ios/
│   ├── notes.txt       the iOS version's notes, in place of notes.txt
│   └── attachments/    the iOS version's files, beside those of attachments/
└── macos/
    ├── notes.txt
    └── attachments/`,
        },
        {
            type: 'p',
            text: '`--send` and a release give a version\'s App Review Information exactly the files its folders hold: App Store Connect keeps one of the same name and contents, and the others go. Without an `attachments/` folder for the version, App Store Connect\'s files stay as they are. Two files of one name for one version, or an empty file, stop the send. Large recordings can stay out of Git, as `private.json` does.',
        },
        {
            type: 'p',
            text: 'An Apple locale can use `"creativeAssets": { "header": { "assetId": "<image UUID>" } }` in `listing.json` to reuse a library image. Supported roles are `header`, `searchResults` and `universal`. crossbind discovers local artwork by filename in `creative-assets/`.',
        },
        {
            type: 'p',
            text: 'Extension authors can read the same normalized listings used by the publishers. Import `readAppStoreListing(project)` and `readAppStoreSettings(project, platform)` from `@crossbind/core-store-kit` (`platform` is `ios` or `macos`, default `ios`), `readPlayListing` and `readPlaySettings` from `@crossbind/extension-google-play/listing`, or `readStoreListing` and `readStoreSettings` from `@crossbind/extension-microsoft-store/listing`. Reading these files requires no store credentials or network access.',
        },

        { type: 'h2', id: 'from-ci', text: 'From CI' },
        {
            type: 'p',
            text: 'A CI job publishes as an upload without a terminal does: it asks nothing. So upload once on your own machine first, where the upload asks for the app\'s settings and writes them into `crossbind.config.js`, and commit them. CI has no Xcode account and no one to sign in to Google, so it needs these besides, as the repository\'s secrets and variables:',
        },
        {
            type: 'ul',
            items: [
                '**Google Play**: The upload key as a base64 secret, which `base64 < <keystore>` prints, with its alias and its password, which `crossbind key create android --show-password` prints. A service account invited in Play Console (see [Google Play](/guide/google-play/)), through Workload Identity Federation with no key, or its JSON key.',
                '**App Store Connect**: `app({ team })` in `crossbind.config.js`, as this machine\'s `XCODE_DEVELOPMENT_TEAM` stays behind. An App Store Connect API key, its `.p8` as a secret: an Admin key, whose uploads Apple signs in the cloud and whose secret can do all an Admin can, or a key of another role with an Apple Distribution certificate imported into the runner\'s keychain before the upload. The archive is unsigned, so the runner needs no development certificate or device.',
                '**Mac App Store**: A macOS runner, `app({ team })` and an Admin App Store Connect API key, as for App Store Connect, whose uploads Apple signs in the cloud: the app and its installer package alike, so the runner\'s keychain needs no certificate.',
                '**GitHub Releases**: The workflow\'s own token, given as `GITHUB_TOKEN: ${{ github.token }}` with `permissions: contents: write`, and with `updater()` its private key as a secret in `CROSSBIND_UPDATER_PRIVATE_KEY`.',
                '**Microsoft Store**: The Entra ID application\'s tenant and client ids, as `CROSSBIND_MICROSOFT_STORE_TENANT_ID` and `CROSSBIND_MICROSOFT_STORE_CLIENT_ID`, and its key as a secret in `CROSSBIND_MICROSOFT_STORE_CLIENT_SECRET`. Until the account has the application\'s tenant, Partner Center answers `400 Unauthorized`, and `401` until the application has the Manager role. The Windows app builds in crossbind\'s windows image, so a Linux runner with Docker publishes it.',
                '**Snap Store**: The sign-in [snapcraft exports](/guide/snap-store/#ci), as a secret in `CROSSBIND_SNAP_STORE_CREDENTIALS`. The snaps build in crossbind\'s linux image, so a Linux runner with Docker publishes them.',
                '**Meta Horizon Store**: The [token](/guide/meta-horizon-store/#token) of a Meta account, as a secret in `CROSSBIND_META_HORIZON_STORE_TOKEN`, Meta\'s program on the `PATH`, and the release key, as for Google Play.',
            ],
        },
        {
            type: 'p',
            text: 'Each key goes in as its secret\'s text, the upload key\'s as base64, so no step writes it to a file: where a tool takes a file, crossbind writes one only the job\'s user reads, and removes it when the upload ends.',
        },
        { type: 'p', text: 'For GitHub Actions, with npm, publishing to Google Play:' },
        {
            type: 'code',
            file: 'YAML',
            code: `name: Publish to Google Play
on: workflow_dispatch
jobs:
  publish:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      id-token: write
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 26
          cache: npm
      - run: npm ci
      - id: google
        uses: google-github-actions/auth@v3
        with:
          workload_identity_provider: \${{ vars.GOOGLE_WORKLOAD_IDENTITY_PROVIDER }}
          service_account: \${{ vars.GOOGLE_PLAY_SERVICE_ACCOUNT }}
          token_format: access_token
          access_token_scopes: https://www.googleapis.com/auth/androidpublisher
          create_credentials_file: false
      - run: npx crossbind upload google-play -p android
        env:
          CROSSBIND_GOOGLE_PLAY_TOKEN: \${{ steps.google.outputs.access_token }}
          CROSSBIND_ANDROID_KEYSTORE: \${{ secrets.ANDROID_UPLOAD_KEY }}
          CROSSBIND_ANDROID_KEY_ALIAS: upload
          CROSSBIND_ANDROID_KEYSTORE_PASSWORD: \${{ secrets.ANDROID_UPLOAD_KEY_PASSWORD }}`,
        },
        {
            type: 'p',
            text: 'Workload Identity Federation lets the repository\'s jobs act as the service account, with no key anywhere; [google-github-actions/auth](https://github.com/google-github-actions/auth) says how to set it up, with `roles/iam.workloadIdentityUser` on the service account for the pool. The pool\'s provider trusts the tokens GitHub gives every repository\'s jobs, so give it an attribute condition that admits only yours, as `assertion.repository_id == \'<id>\'` with the id `gh api repos/<owner>/<repo> --jq .id` prints. The token lasts an hour, so the upload\'s own job makes it, and it asks for the androidpublisher scope, as the action\'s default, cloud-platform, does not cover Google Play. With a JSON key instead, give its text, from a secret, in `CROSSBIND_GOOGLE_PLAY_KEY`.',
        },
        {
            type: 'p',
            text: 'Publishing to TestFlight takes one job on a hosted macOS runner. The runner has no Docker and needs none: on a Mac, crossbind makes a macOS or iOS build\'s bridges with `@crossbind/bridge-tools`, which npm installs with crossbind there.',
        },
        {
            type: 'code',
            file: 'YAML',
            code: `name: Publish to TestFlight
on: workflow_dispatch
jobs:
  publish:
    runs-on: macos-latest
    env:
      CROSSBIND_RUNNER: local
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 26
          cache: npm
      - run: npm ci
      - uses: actions/cache@v6
        with:
          path: ~/.crossbind/cache/hermes
          key: hermes-\${{ hashFiles('package-lock.json') }}
      - run: npx crossbind upload app-store -p ios
        env:
          CROSSBIND_APPLE_API_KEY: \${{ secrets.APPLE_API_KEY }}
          CROSSBIND_APPLE_API_KEY_ID: \${{ vars.APPLE_API_KEY_ID }}
          CROSSBIND_APPLE_API_ISSUER: \${{ vars.APPLE_API_ISSUER }}`,
        },
        {
            type: 'p',
            text: '`CROSSBIND_RUNNER: local` keeps the build\'s other steps, such as a Rust crate\'s, on the runner and its Xcode. The cache keeps Hermes and its dSYM, which every upload carries, from downloading again at each run.',
        },
        {
            type: 'p',
            text: 'A release is a job of its own, run once the testers have had the build, as `npx crossbind release google-play` or `npx crossbind release app-store -p ios --rollout 10` with the upload\'s credentials. It builds nothing, so it runs on any runner, with no upload key, Xcode or Docker.',
        },
    ],
};
