// The shortcuts extension's page, its README (extensions/shortcuts/README.md), in Russian, keyed by its English.
export default {
    shortcuts: 'shortcuts',
    "The quick actions of a phone app's icon.": 'Быстрые действия значка приложения на телефоне.',
    npm: 'npm',
    Source: 'Исходный код',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the quick actions of the app's icon:":
        'Эта команда устанавливает его менеджером пакетов приложения и добавляет в список в `crossbind.config.js` приложения вместе с быстрыми действиями значка приложения:',
    Use: 'Использование',
    "A TypeScript page has the event's types with `import type { ShortcutItem } from '@crossbind/extension-shortcuts/page';`.":
        "Страница на TypeScript получает типы события через `import type { ShortcutItem } from '@crossbind/extension-shortcuts/page';`.",
    Platforms: 'Платформы',
    'iOS and Android.': 'iOS и Android.',
    'Its own quick actions alone': 'Только свои быстрые действия',
    'It declares the quick actions its call lists and gets their taps. Another extension that declares quick actions of its own gets theirs, and two that declare one type stop the build.':
        'Оно объявляет быстрые действия, которые перечисляет его вызов, и получает нажатия на них. Другое расширение, объявившее свои быстрые действия, получает свои, а два расширения, объявившие один и тот же тип, останавливают сборку.',
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) has what an item takes.':
        'Что принимает пункт, описано в [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions).',
};
