// The reference's "crossbind add" page (src/reference/pages/cli/add.js) in Arabic, keyed by its English.
export default {
    'crossbind add': 'crossbind add',
    add: 'add',
    'Installs an extension and lists it in crossbind.config.js.': 'يثبّت ملحقًا ويدرجه في crossbind.config.js.',
    "`crossbind add` installs an extension's package and lists it in `crossbind.config.js`.":
        'يثبّت `crossbind add` حزمة ملحق ويدرجها في `crossbind.config.js`.',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        'يثبّت حزمة ملحق (اسمًا أو `name@version` أو مسارًا) بمدير حزم مشروعك ويضيفها إلى `extensions` في `crossbind.config.js`. وتأتي المكتبة مع حزمها للمنصات التي يبنيها المشروع، أو التي يسمّيها `-p`. وتشغيله مرة أخرى للحزمة نفسها لا يغيّر شيئًا. وفي Windows، لا يمكن أن يحتوي الاسم أو المسار على مسافات أو علامات اقتباس أو أحرف أخرى تقرؤها الصدفة.',
    "The platforms to install a library's packages for, as `-p wasm,macos`.":
        'المنصات التي تُثبَّت حزم المكتبة لها، مثل `-p wasm,macos`.',
    'the platforms in `crossbind.config.js`. If you omit `platforms`, pass `-p` to `crossbind add`.':
        'المنصات في `crossbind.config.js`. وإذا حُذف `platforms`، يُمرَّر `-p` إلى `crossbind add`.',
};
