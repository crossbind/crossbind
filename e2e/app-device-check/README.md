# @crossbind/e2e-app-device-check

A project a hand opens as a preview in the crossbind app, to run the preview's checks on a phone and on a Mac. Its
runbook is `app/e2e/device-check.md`, "A preview, with the device-check project". The page has a block of controls for
each check (storage, the camera, a position, what covers the page, a video, ranges of its file, dialogs, files and a
field), a line under each that says what happened, and a log of every line with its time, to select and send. Nothing
of a person goes into it: no position, no file's content, no picture. Its native code is one C++ function, whose answer
the page prints at its top.

No workflow runs it: it is for a hand. On a computer on the phone's network, signed in with `crossbind login` to the
account the phone is signed in to:

```sh
pnpm install
pnpm --filter @crossbind/e2e-app-device-check run video   # public/device-check.mp4, never committed; needs ffmpeg
cd e2e/app-device-check
pnpm exec crossbind app preview                           # device-check, from a dev server
DEVICE_CHECK_PROJECT=2 pnpm exec crossbind app preview    # device-check-2, the same folder as a second project
pnpm exec crossbind app preview --cloud                   # a snapshot of device-check, opened from anywhere
```

The video is about 60 s and 8 MB, H.264 and AAC with its index at the start; without ffmpeg the script says how to get
it, and the page says the video is not there. In a preview from a dev server the page's lines also show in the terminal.

The second project has a name of its own, so an id of its own (of its name and its folder) and its own storage in the
app, and a Vite cache of its own (`node_modules/.vite-second`), so that both previews run at once. `pnpm run build`
builds the page and its WebAssembly into `dist/`.
