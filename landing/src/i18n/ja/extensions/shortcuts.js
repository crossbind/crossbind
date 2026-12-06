// The shortcuts extension's page, its README (extensions/shortcuts/README.md), in Japanese, keyed by its English.
export default {
    shortcuts: 'shortcuts',
    "The quick actions of a phone app's icon.": 'スマートフォンアプリのアイコンのクイックアクション。',
    npm: 'npm',
    Source: 'ソース',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the quick actions of the app's icon:":
        'これはアプリのパッケージマネージャーでインストールし、アプリアイコンのクイックアクションとともに、アプリの `crossbind.config.js` に登録します：',
    Use: '使い方',
    "A TypeScript page has the event's types with `import type { ShortcutItem } from '@crossbind/extension-shortcuts/page';`.":
        "TypeScript のページは `import type { ShortcutItem } from '@crossbind/extension-shortcuts/page';` でイベントの型を得られます。",
    Platforms: 'プラットフォーム',
    'iOS and Android.': 'iOS と Android。',
    'Its own quick actions alone': '独自のクイックアクションだけ',
    'It declares the quick actions its call lists and gets their taps. Another extension that declares quick actions of its own gets theirs, and two that declare one type stop the build.':
        '呼び出しに並べたクイックアクションを宣言し、そのタップを受け取ります。独自のクイックアクションを宣言する別の拡張機能は自分のものを受け取り、同じ種類を宣言する拡張機能が 2 つあるとビルドは停止します。',
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) has what an item takes.':
        '項目に指定できるものは [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) にあります。',
};
