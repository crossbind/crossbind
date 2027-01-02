# @crossbind/extension-preview

The crossbind app's previews of the projects of the account it is signed in to: the sign-in in one pass, the account's
token in the system's store, the account's list of the projects `crossbind app preview` runs, and each project opened in
the app's window, after its source proved it is that preview. It is the crossbind app's own, and is not published.

## Use

In the crossbind app's `crossbind.config.js`:

```js
import preview from '@crossbind/extension-preview';

export default {
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
    extensions: [preview()],
};
```

`preview({ cloud })` names the cloud the build asks: `'production'`, the default, or `'staging'`, each with its
snapshot host. A test names a cloud on its machine's loopback and its snapshot host, as
`preview({ cloud: 'http://127.0.0.1:8686', snapshots: 'http://127.0.0.1:8687' })`. Neither a link nor a page changes it.

`preview({ projects: false })` makes an app without Projects: the extension registers the account's functions alone,
`account`, `useAccount`, `signIn`, `openSignInPage`, a TV's two, `signOut`, `deleteAccount` and `compile`, and none of the others,
below, which the app then does not have. It takes neither of the host's roles, whose own `page-permissions` and `page-drops` answer
the app's page, hooks nothing of a page or a window, takes no link but the sign-in's, and declares no site's link, no
local network or App Transport Security key on macOS and iOS, and no plain http on Android: of its URL schemes it keeps
the app's own, by which the sign-in comes back. `projects` is `true` where it is left out, and anything but a boolean
stops the build. Its native code reads it once, as the build compiled it in.

The app's own page calls it; a page of a project reaches none of its functions:

```js
import { preview } from '@crossbind/extension-preview/page';

const { account } = await preview.account();
const signedIn = await preview.signIn({ onMessage: () => preview.openSignInPage() });
const { sessions, message } = await preview.sessions();
const sheet = await preview.check(sessions[0].id);
location.href = (await preview.open(sessions[0].id)).url;
```

- `signIn()` sends `{ page }`, the cloud's page of the sign-in, which `openSignInPage()` shows: in the system's
  sign-in sheet on iOS and macOS, in a Custom Tab of the system's browser on Android, and in the default browser on
  Windows and Linux. The page comes back to the app with a code, by the app's scheme, or on Windows and Linux to a port
  of 127.0.0.1 that the sign-in waits on alone (RFC 8252); the code and the sign-in's own verifier get the account's
  token. It resolves `{ account, keyring }`, as `account()` gives them, `null` where its user closed the system's
  sheet or pressed Cancel on the page, and rejects with the words to show; a sign-in started over it, or its `signal`, ends it.
- On a TV, which has no browser to sign in with, `signIn()` signs in with a code approved on a phone (RFC 8628). It sends
  `{ code, page, link }`: the code, the page that takes it, and that page with the code in it, for a QR code. A phone
  on the TV's own network approves it and the TV is signed in. On another network the phone shows a number of two
  digits once it approved, and the TV's page hears `{ number: true }` and hands over what its user typed with
  `signInNumber(number)`, one try. A code lasts ten minutes, and a code denied, a wrong number or an old code reject with the
  words to show.
- `lookUpTv({ code, account })` and `decideTv({ code, account, approve })` are the phone's side, by one of its accounts:
  what asks and from which country, then Approve or Deny, which resolves `{ number }`, `null` where the TV needs none. The
  cloud takes the code of a TV alone there, never one of `crossbind login`.
- `account()` gives the account in use and `accounts`, all signed in, five at most, each with a token of its own in the
  system's store. A sign-in adds one and uses it; `useAccount(id)` uses another, whose list is read anew, and the
  preview open of the one before ends. `signOut()`, `deleteAccount()` and a token the cloud no longer takes leave the
  one used last before it in use.
- `sessions('')` includes the account's organizations beside its personal previews. `sessions(workspace)` lists
  the selected organization's saved apps and shared web previews. When access ends it returns the personal list.
  For an organization row, call `check(row.id, { workspace: row.workspace })`, then `open(checked.session)`.
  The row id identifies the app or share. Only the device session returned by the check can open it.
- `check(session)` reads the session from the account's list again, asks its source for the session with a challenge
  of its own, and checks the protocol, the proof made with the session's key, then the account and the session the
  proof covers; it answers the Open sheet's lines, or rejects with what to tell the app's user.
- `open(session)` serves the session checked last as an origin of the account's and the project's own, whose storage
  stays for the next time, and whose requests go to the session's source alone; `close()` ends it.
- `signOut()`, `deleteAccount()`, `compile({ files, packages })` and `removeSnapshot(session)` make the cloud's calls
  that take the token. A compile the cloud answers 401, as one of an account deleted or signed out everywhere
  elsewhere, signs the device out, as a list read so does, and rejects with the words to sign in.
- `links()` gives the links of `dev.crossbind.lab://open?s=<session>`, and on iOS and Android of
  `https://crossbind.dev/open/?s=<session>`, that opened the app; each names a session alone, which the page opens
  from the account's list. A TV's QR code, `https://crossbind.dev/tv?code=<code>`, comes as `{ tv: code }`.
- `ended()` gives the previews that ended other than by `close()`: `{ message }` for one the extension ended, as a
  snapshot no longer listed or a sign-out, and `{}` for one its user closed from the preview's menu or with Back; later
  ones come as the event `preview.ended`.
- `projects()` gives the projects opened on this device, signed in or not, in the order of their names:
  `{ projects: [{ id, name, account, consents }] }`, `id` the name of the project's origin, `account` the name of the
  account it was opened with, `""` once that account is deleted, and `consents` the kinds its user answered, as
  `{ camera: true, location: false }`, kept or held for the run.
- `takeBack(id, kind)` makes an Allow of one of them Don't Allow, as the menu's control turned off does, and nothing
  else: it gives nothing, and changes nothing of a kind kept off or not asked. Where that project's preview shows, its
  page reloads, as after the menu's change.
- `clearData(id)` clears one of them, as the menu's Clear does (below), in the window of the page that asks: whatever
  preview is open ends first, and the window shows the app's first page again as the clearing ends. It answers as the
  clearing begins. `cleared()` gives the clearings that ended, `{ id, name, account }`, with `message` where something
  stays; later ones come as the event `preview.cleared`.

## What a project's page reaches

[VR previews in Lab](https://crossbind.dev/reference/cli/app/#lab-xr)

The extension takes the host's `page-permissions` and `page-drops`, and decides by the page's role. The app's own page
gets what the host's own give it: the devices `app({ permissions })` lists, the clipboard's text on its user's gesture, and
the paths of the files dropped on it. A project's page gets no path of a drop: its page's own `drop` event keeps the
dropped files. A page of no role gets nothing.

A preview runs no service worker. On macOS, iOS and Linux the web view refuses one at `crossbind://`, and Android's
registration fails by itself; on Windows the extension answers the request for a worker's script, which says what it is
(`Service-Worker: script`), with 404, and asks its source nothing, so `navigator.serviceWorker.register()` rejects there
too. The same file asked as a script or a fetch is served as any other.
A project tries its worker with `crossbind app dev`, or as a built app.

A project's page asks its user before it uses the camera, the microphone or the location, each of them one the app's
`app({ permissions })` lists, at the app's own question: "Allow “made-up-app” to use the camera? It is a preview of your
project. You can change this in the preview's menu.", with Don't Allow, its default, and Allow. The name is the
project's from the account's list. A request of two kinds, as `getUserMedia({ video: true, audio: true })` is where the
web view asks for both at once, is one question that names both; Windows asks for each apart, so two come there, one
after the other. The answer is kept for the project's origin and the kind, in `preview/consents.json` in the app's data
folder, and the kind is asked no more: Don't Allow is kept as Allow is, until the menu's Permissions changes it,
`takeBack()` takes an Allow back or a clearing removes it. A store
that cannot be read, is no JSON or has another shape gives no consent. Any other kind is denied a project with no
question, the clipboard's read and the web's notifications among them.

The question is the preview's: a reload leaves it up, and the preview's end closes it, keeping nothing. It is a sheet of
the window on macOS, an alert on iOS, a task dialog of the window on Windows, a dialog of the window on Linux and an
`AlertDialog` on Android; neither Escape, Back, a touch outside nor the window's close answers it. After Allow the system
asks its own question, once for the app, as for the app's own page: on Apple's platforms WebKit asks it before the
project's question for the camera and the microphone.

From a snap, a page gets no camera and no microphone until its user connects the snap to them: WebKitGTK refuses its
`getUserMedia()` as on a computer without one, with no question asked. The extension then asks snapd which of the two is
off and says so over the window, "“made-up-app” cannot use the camera yet.", with the command that turns it on, as `sudo
snap connect crossbind-lab:camera`; the app sees the device once it is opened again. A page hears the web view's own
error, and a request that adds no kind to those told on the same page says nothing more. A computer whose snap is
connected, and an app from any other package, shows none of it.

## What marks a preview

While a preview shows, the extension marks its window, before the project's page can load there and until a page that
is no project's has started in the window after the end. No page reaches the mark: no function, event or option shows,
hides, reads or presses it.

- iOS: a pill, the app's mark and "Preview", at the top trailing corner, in a window of the extension's own above the
  page's alerts, which takes touches at the pill and at what it presents alone. Its menu is an action sheet, and the
  consent's question is presented from that window too.
- Android: the same pill, a view above the WebView inside the system bars, whose menu is a dialog.
- macOS: the window's title, "<project> – crossbind Lab", and a Preview menu in the menu bar.
- Windows: the title, and the menu's items at the top of the window's system menu.
- Linux: the title, and a bar above the page with the project's name and a menu button.

The menu has five items: Reload; the project's name over its line, "<account> · on <address>:<port>" or "<account> · a
snapshot, version <n>", which does nothing; Permissions; Clear this project's data…; and Close preview.

- Reload is the web view's own reload: the origin stays served, a page's own `alert()`, `confirm()` or `prompt()` holds
  it until answered, a message dialog closes with its page, and the consent's question stays. For a snapshot, the
  session is read from the account's list first, one reading at a time: a higher version or a new key is taken once its
  proof holds, and the line says so; a snapshot gone, a sign-out or a session that reads as another's ends the preview
  with its words. The session is read again as the app comes back to the front, where a higher version reloads the page,
  and never on a timer.
- Permissions names the project and has a control of two states for each kind its user answered, in the order Camera,
  Microphone, Location: on where Allow is kept, off where Don't Allow is; a project asked nothing reads "Nothing asked
  yet.". On a desktop it is a submenu of check marks, in the Preview menu, the system menu or the bar's menu; on a
  phone, "Permissions…" opens a sheet of switches on iOS and a dialog of check boxes on Android. A change is kept as the
  question's answer is, an answer the store cannot take held for the run, and turning one on gives what Don't Allow
  refused, with no question: beside the question it is the one place an answer is given, and no page reaches it. The
  project's page then reloads once, as Permissions closes, by the web view's own reload, so that the change holds for
  the page: a stream it had under an Allow taken back goes with it, and a web view keeps no answer of its own past it.
- Clear this project's data… asks first, over the preview's window as the consent's question is drawn: "Remove what
  “made-up-app” keeps on this device: its storage and its permissions?" over "Its sources are untouched.", with Cancel,
  its default, and Clear. Unlike the consent's, Escape, Back and a touch outside are Cancel's; the preview's end closes
  it, clearing nothing. Clear ends the preview, holds `preview.ended` with no words, and clears the project.
- Close preview ends the preview as `close()` does, its question and its page's dialogs with it, and holds
  `preview.ended` with no words.
- Back on Android takes the keyboard down while it shows, unless the Back before it did and its user has not touched the
  page or pressed a key since, so that a page that brings its keyboard back holds no Back by it. Otherwise it is the
  WebView's own `goBack()` within the project's own history, as a built app's Back is: it skips each entry a page made
  without its user's activation, as far as an older page of the project's, or the app's page, which ends the preview. A
  project's `back.take()` is refused, as every page's but the app's own. A newer WebView, as 143, hands that activation
  on to the next page of the origin, so a page that opens another at each Back would hold it for good: after two Backs in
  a row that went no further back, with no touch or key between, the next closes the preview. At the project's first
  entry it closes the preview as Close preview does. Once the preview ended, Back is the host's again.
- The app's own page that comes to show in the preview's window, by the page going back past its first entry or any
  other way, ends the preview.

A preview takes no full screen on a desktop, where the title is its mark: on macOS and Linux the web view's own full
screen is off while a window shows a project's page, and macOS's window takes none of its user's either (its green
button zooms); on Windows the host's window follows a page of the role `app` alone, so a project's element fills the
window under its title. The app's own page keeps full screen. A project tries full screen with `crossbind app dev`.

A project's page shows on the background a browser gives it: white behind a page that paints none, and dark behind one
of a dark `color-scheme` while the system is dark. On macOS, iOS and Android the web view draws its own in place of the
app's `app({ window: { backgroundColor } })` while the preview shows, and the app's own page has the app's color again once it
ended; on iOS it fills the screen's edges as well, and the status bar is light on a dark page and dark on a light one.
On Linux and Windows the app's light color stays behind the page, over which WebKitGTK and WebView2 draw a page of a
dark `color-scheme` dark themselves.

## What a clearing removes

For the project's origin alone: its `localStorage`, `sessionStorage`, each database `indexedDB.databases()` names,
OPFS's root, each cache of Cache Storage, each service worker and each cookie its page reads; then the extension's own
of it: its answers, kept and held for the run, its entry in the note, and the version noted of each of its snapshots,
so its Open sheet reads none opened. The system's grants to the app stay, as does everything of every other origin.

The origin's own page does it, which is the extension's. Once a clearing begins nothing of the project's is served,
and no request reaches its source; the window loads `<origin>/__crossbind-preview/clear?token=<token>`, a page of the
extension's own text, with a token made for this clearing, which it takes from its URL. The page removes each store,
then tells its end at another path under the prefix, with the token and what it could not remove; the extension then
removes its own, ends the origin, and the window shows the app's first page again. On Windows WebView2's own removal for
the origin, its DevTools protocol's `Storage.clearDataForOrigin`, clears it first: it closes what holds one of the
origin's databases open, and removes a service worker that a profile kept from before a preview refused one.

The prefix `/__crossbind-preview/` is the extension's on every origin it serves: outside a clearing each path under it
answers 404, and none reaches a source. A request without the clearing's token changes nothing. A clearing whose page
has not told its end 10 s after it began, as one whose database another page of the origin holds open, or whose page
names what it could not remove, ends all the same: the origin ends, its answers go, the project stays listed, to clear
again, and `preview.cleared` says in words what may stay. One clearing runs at a time: another, and `open()`, are
refused while it runs: "crossbind clears a project's data now: try again once that is done."

The note of the projects opened is `preview/projects.json` in the app's data folder, by the origin's name: the
project's name, the account's name and id as the list gave them at its last open, and the sessions of its snapshots;
the id reaches no page. It is written at each open, read as strictly as `consents.json` is, and a project's entry is
removed by its clearing alone. `deleteAccount()` takes the account out of each of its entries, its name and its id,
which keep their projects and snapshots and read `account: ""` from then on; where the note cannot be written the
account is out of it for the run, and the output says so. A sign-out changes nothing, and an account deleted
elsewhere reaches this device as a 401, which is a sign-out here.

## Platforms

The token never reaches a page: the extension makes every call that carries it.

- iOS: the keychain, for this device alone.
- macOS: the data protection keychain where the app's signing gives one, as the Mac App Store's does; else the
  file-based keychain, which asks its user once a build.
- Android: a key of the Android Keystore seals it, in a file that no backup takes.
- Windows: the Credential Manager.
- Linux: the Secret Service, through libsecret; with no keyring running, it is kept for the run alone.

iOS and macOS ask their user before the app reaches a dev server on the local network: until then the check says what
to allow, and tries again.
