// The tar-gz extension's page, its README (extensions/tar-gz/README.md), in Arabic, keyed by its English.
export default {
    'tar-gz': 'tar-gz',
    'A Linux archive, which a Linux app updates itself from.': 'أرشيف لنظام Linux، يحدّث تطبيق Linux نفسه منه.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'يأتي مع `@crossbind/core-app-host`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    'A Linux build writes a `.tar.gz` named after the app beside its folder: the app, which unpacks anywhere its user can write and registers nothing. A Linux app with `app.updater` updates itself from it.':
        'يكتب بناء Linux ملف `.tar.gz` يحمل اسم التطبيق بجوار مجلده: وهو التطبيق نفسه، الذي يُفك ضغطه في أي مكان يستطيع المستخدم الكتابة فيه ولا يسجّل شيئًا. ويحدّث تطبيق Linux الذي فيه `app.updater` نفسه منه.',
    Platforms: 'المنصات',
    'Linux, x64 and arm64.': 'Linux، على x64 و arm64.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "An extension named `tar-gz` with an installer takes its place, and `app: { without: ['tar-gz'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "ويحل محله ملحق اسمه `tar-gz` فيه مثبِّت، ويستبعده `app: { without: ['tar-gz'] }` في `crossbind.config.js`. ويوضح [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) ما يقدمه المثبِّت.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "يضم [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) كل المثبِّتات، ويسمّي `app.installers` المثبِّتات التي يشغّلها البناء، مثل `['dmg']`.",
};
