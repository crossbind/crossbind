// The reference's "crossbind add" page (src/reference/pages/cli/add.js) in Turkish, keyed by its English.
export default {
    'crossbind add': 'crossbind add',
    add: 'add',
    'Installs an extension and lists it in crossbind.config.js.':
        'Bir uzantıyı kurar ve crossbind.config.js dosyasında listeler.',
    "`crossbind add` installs an extension's package and lists it in `crossbind.config.js`.":
        '`crossbind add` bir uzantının paketini kurar ve onu `crossbind.config.js` dosyasında listeler.',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        "Bir uzantı paketini (bir ad, `name@version` ya da bir yol) projenizin paket yöneticisiyle kurar ve `crossbind.config.js` içindeki `extensions` alanına ekler. Bir kütüphane, projenin derlediği platformların ya da `-p` ile belirtilenlerin paketleriyle birlikte gelir. Aynı paket için yeniden çalıştırmak hiçbir şeyi değiştirmez. Windows'ta ad ya da yol boşluk, tırnak ya da kabuğun yorumladığı başka karakterler içeremez.",
    "The platforms to install a library's packages for, as `-p wasm,macos`.":
        'Bir kütüphanenin paketlerinin kurulacağı platformlar, örneğin `-p wasm,macos`.',
    'the platforms in `crossbind.config.js`. If you omit `platforms`, pass `-p` to `crossbind add`.':
        '`crossbind.config.js` içindeki platformlar. `platforms` değerini yazmazsanız `crossbind add` komutuna `-p` verin.',
};
