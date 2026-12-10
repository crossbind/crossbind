const WINGET = `name: Publish to winget
on:
  release:
    types: [released]
jobs:
  winget:
    runs-on: ubuntu-latest
    steps:
      - uses: vedantmgoyal9/winget-releaser@v2
        with:
          identifier: <Publisher>.<App>
          installers-regex: '-win32-(x64|arm64)-setup\\.exe$'
          token: \${{ secrets.WINGET_TOKEN }}`;

const STORE_IDENTITY = `extensions: [
    microsoftStore(),
    msix({ name: '12345Example.Demo', publisher: 'CN=1A2B3C4D-…', publisherDisplayName: 'Example' }),
],`;

export default {
    slug: 'winget-microsoft-store',
    title: 'winget and Microsoft Store',
    description: 'List a Windows app in winget from its GitHub releases, and in the Microsoft Store as its MSIX packages, which crossbind app upload sends.',
    lede: "winget takes the Windows setup from the [GitHub release](/guide/github-releases/) that `crossbind app upload github` makes: a workflow sends each release to winget's community repository as a pull request. The Microsoft Store takes the app's MSIX packages, built with the identity Partner Center gives the app; `crossbind app upload microsoft-store` sends each version after the first, with the listing.",
    blocks: [
        { type: 'h2', id: 'winget', text: 'winget' },
        {
            type: 'p',
            text: 'winget installs apps from its community repository, `microsoft/winget-pkgs`, which takes each version as a pull request its moderators check. [WinGet Releaser](https://github.com/vedantmgoyal9/winget-releaser) opens that pull request for each release:',
        },
        { type: 'code', file: '.github/workflows/winget.yml', code: WINGET },
        {
            type: 'p',
            text: "Once per app, submit the first version to `microsoft/winget-pkgs` yourself, for example with [Komac](https://github.com/russellbanks/Komac)'s `komac new`: the action makes each new version from the last one there. Fork `microsoft/winget-pkgs` under the account of the app's repository (or name another with the action's `fork-user`), and keep a classic token with the `public_repo` and `workflow` scopes in the `WINGET_TOKEN` secret, since a workflow's own token cannot open a pull request in another repository.",
        },
        {
            type: 'p',
            text: "The setup installs the app for the current user, as winget's `--scope user` does, and `/S` installs it without a window. `types: [released]` waits for a published release: a draft or a prerelease sends nothing.",
        },
        {
            type: 'callout',
            tone: 'warn',
            title: "A workflow's release starts no other workflow",
            text: "A release published with a workflow's own `GITHUB_TOKEN` starts no other workflow. Then run the action as a job after the one that publishes, with `release-tag: v<version>`. A release published by hand, or with another token, starts the workflow above.",
        },

        { type: 'h2', id: 'microsoft-store', text: 'Microsoft Store' },
        {
            type: 'p',
            text: "The Microsoft Store takes a Windows app as its MSIX package ([Installers](/guide/installers/)), which it signs, hosts and updates. Reserve the app's name in Partner Center as an \"MSIX or PWA app\", and copy the identity its Product identity page shows into the call of `msix` in `crossbind.config.js`, beside the store, which `crossbind add @crossbind/extension-microsoft-store` installs:",
        },
        { type: 'code', file: 'crossbind.config.js', code: STORE_IDENTITY },
        {
            type: 'p',
            text: "`crossbind app build -p windows` then writes `dist/<name>-win32-x64.msix` and `dist/<name>-win32-arm64.msix`, unsigned. Uploads go through Partner Center's API, which takes an Entra ID application with the Manager role: the account's owner associates its tenant under Account settings › Tenants, then Account settings › User management › Microsoft Entra applications adds it. `CROSSBIND_MICROSOFT_STORE_TENANT_ID`, `CROSSBIND_MICROSOFT_STORE_CLIENT_ID` and `CROSSBIND_MICROSOFT_STORE_CLIENT_SECRET` name it; an upload in a terminal asks for them once.",
        },
        { type: 'code', file: 'shell', code: 'npx crossbind app store microsoft-store\nnpx crossbind app upload microsoft-store\nnpx crossbind app release microsoft-store --rollout 10' },
        {
            type: 'p',
            text: "`crossbind app upload microsoft-store` builds the MSIX packages and leaves them, with the listing in `store/microsoft-store`, in a submission of the app, not submitted yet. `crossbind app release microsoft-store` puts the listing into that submission again and commits it for certification, with no build, which takes up to three business days, and `--rollout` gives the packages to a share of the app's users first. `crossbind app store microsoft-store --send` sends the listing alone, with no build, in a submission of the packages Partner Center has; where an upload left a submission not submitted yet, it stops and names the release, which sends the listing with the upload's packages. Partner Center takes a submission's files from the upload's zip, so a release whose images changed after the upload stops and names it. The version, `package.json`'s, has to be above the Store's last, and no prerelease, which the Store cannot tell from a release.",
        },
        {
            type: 'p',
            text: "The app's first submission goes with an upload too. Partner Center takes its packages and listing, then stops it at the age ratings, which its API cannot answer. Finish it in Partner Center: the age ratings questionnaire, the privacy policy URL, website and support contact, the markets and the price, and why the app asks for `runFullTrust`, as every packaged Win32 app does, of which the upload gives a draft. Then submit it there; `crossbind app store microsoft-store` lists the same steps.",
        },
        {
            type: 'p',
            text: "The Store updates the apps it installs, and the app's own [updater](/guide/updates/) refuses there. A packaged app uses the WebView2 Runtime that Windows 11 includes and Windows 10 gets with Edge's updates. Submit the MSIX packages, not the setup program: the Store's policy 10.2.9 refuses an installer that downloads what the app needs, as the setup does for WebView2.",
        },
        { type: 'h2', id: 'listing', text: 'The listing' },
        {
            type: 'p',
            text: 'A project\'s `store/microsoft-store` folder holds its Microsoft Store listing: a folder per language, named by its BCP 47 tag (`en-US`, `tr-TR`), with these files:',
        },
        {
            type: 'code',
            file: 'store/microsoft-store',
            code: `store/microsoft-store/en-US/
├── listing.json              title, shortDescription (1000), copyrightAndTrademarkInfo (200), devStudio,
│                             features (20 entries of 200 characters), keywords (7 of 40, 21 words total)
├── description.txt           at most 10000 characters
├── release_notes.txt         what's new in the version, at most 1500
├── license_terms.txt         additional license terms, at most 10000
└── images/
    ├── screenshots/          the desktop's: 01.png, 02.png, 10 at most, 1366 × 768 to 3840 × 2160,
    │                         and 01.txt with 01.png's caption, at most 200 characters
    ├── tile.png              the 1:1 app tile icon, 300 × 300
    └── hero.png              the 16:9 super hero art, 1920 × 1080 or 3840 × 2160, with no text`,
        },
        {
            type: 'p',
            text: 'Every image is a PNG, as the Store takes no other. A language\'s images of a type go up anew where Partner Center shows others, and a type the folder has none of stays as it is; a language with no listing in Partner Center gets one, which takes a description. A release and `--send` stop before anything goes at a text longer than the Store takes and at every image of another size or kind, naming it.',
        },
        {
            type: 'p',
            text: '`store/microsoft-store/store.json` takes `category`, a Partner Center category id such as `UtilitiesAndTools`, which a release and `--send` send with `notes_for_certification.txt`, and `privacyUrl`, `websiteUrl` and `supportContact`, which Partner Center\'s API no longer takes: `crossbind app store microsoft-store` shows them, to enter on its Properties page.',
        },
        { type: 'p', text: `Full reference: [Stores](/reference/app/stores/).` },
    ],
};
