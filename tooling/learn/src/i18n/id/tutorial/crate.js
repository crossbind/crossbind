// The tutorial's "A crate" lesson (tooling/learn/src/tutorial.js) in Indonesian, keyed by its English.
export default {
    Libraries: 'Pustaka',
    'A crate': 'Crate',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Pelajaran {number} dari tutorial crossbind.',
    'Import a crate from crates.io by name and use its types from JavaScript.':
        'Impor crate dari crates.io dengan namanya dan gunakan tipenya dari JavaScript.',
    'A crate from crates.io is imported by its name: `cargo:semver` is the `semver` crate.':
        'Crate dari crates.io diimpor dengan namanya: `cargo:semver` adalah crate `semver`.',
    "`crossbind.config.js` lists the crate with its version, and `main.js` imports the crate's own types. `VersionReq::parse` is `VersionReq.parse`; it returns a `Result`, so a requirement it cannot read throws.":
        '`crossbind.config.js` mencantumkan crate itu beserta versinya, dan `main.js` mengimpor tipe milik crate itu sendiri. `VersionReq::parse` menjadi `VersionReq.parse`; fungsi ini mengembalikan `Result`, sehingga persyaratan versi yang tidak dapat dibacanya melempar kesalahan.',
    "crossbind reads the crate's public API as it reads a Rust file of yours: no wrapper crate and no attributes. Not every crate fits; [crates.io](/guide/crates-io/) says what binds.":
        'crossbind membaca API publik crate itu seperti membaca file Rust milik Anda: tanpa crate pembungkus dan tanpa atribut (attribute). Tidak semua crate cocok; [crates.io](/guide/crates-io/) menjelaskan apa yang tersedia di JavaScript.',
    'Try it': 'Coba',
    'Change the requirement to `>=1.0, <1.4`. Then give `VersionReq.parse` a text that is no requirement and catch the error.':
        'Ubah persyaratan versi menjadi `>=1.0, <1.4`. Lalu berikan ke `VersionReq.parse` teks yang bukan persyaratan versi dan tangkap kesalahannya.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
