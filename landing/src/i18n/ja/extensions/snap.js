// The snap extension's page, its README (extensions/snap/README.md), in Japanese, keyed by its English.
export default {
    snap: 'snap',
    "A Linux app's snap, strictly confined, for the Snap Store.": 'Snap Store 向けの、厳格に隔離された Linux アプリの snap。',
    npm: 'npm',
    Source: 'ソース',
    Use: '使い方',
    "A Linux build then writes a `.snap` named after the app and its architecture beside the app's folder. It holds the app alone: WebKitGTK and GTK come from the GNOME runtime snap, which snapd installs with it.":
        'Linux のビルドは、アプリとそのアーキテクチャの名前を付けた `.snap` をアプリのフォルダーの隣に書き出します。中身はアプリだけです。WebKitGTK と GTK は、snapd が一緒にインストールする GNOME ランタイムの snap が提供します。',
    'Try it on a Linux machine with `sudo snap install --dangerous ./my-app-linux-x64.snap`, then send it to the Snap Store with [`snapStore()`](/guide/snap-store/).':
        'Linux マシンで `sudo snap install --dangerous ./my-app-linux-x64.snap` を使って試し、[`snapStore()`](/guide/snap-store/) で Snap Store に送ります。',
    'The Store updates the app. It keeps a prerelease, such as `1.2.3-beta.1`, to its `edge` and `beta` channels.':
        'アプリの更新は Store が行います。`1.2.3-beta.1` のようなプレリリースは、`edge` と `beta` のチャンネルにだけ公開できます。',
    Permissions: '権限',
    "A snap reaches only what its plugs name. The app gets its windows, sound, network, sign-in and the user's files without asking. `plugs` adds others by [snapd's names](https://snapcraft.io/docs/supported-interfaces), as `camera` and `audio-record`. The user turns those two on, in the system's settings or with `sudo snap connect my-app:camera`, and opens the app again.":
        'snap が使えるのは、その plug が挙げるものだけです。ウィンドウ、音声、ネットワーク、サインイン、ユーザーのファイルは、確認なしで使えます。`plugs` には `camera` や `audio-record` など、ほかのものを [snapd での名前](https://snapcraft.io/docs/supported-interfaces)で追加します。この 2 つは、ユーザーがシステムの設定か `sudo snap connect my-app:camera` でオンにし、アプリを開き直します。',
    Platforms: 'プラットフォーム',
    'Linux, x64 and arm64.': 'Linux（x64 と arm64）。',
    'Replace or leave out': '置き換えと除外',
    "An extension named `snap` with an installer takes its place, and `without: ['snap']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "インストーラーを持つ `snap` という名前の拡張機能がこれを置き換え、`crossbind.config.js` の `without: ['snap']` で除外できます。インストーラーが提供するものは[リファレンス](/reference/extension-api/publishers/#installers)にあります。",
};
