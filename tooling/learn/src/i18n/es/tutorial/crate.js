// The tutorial's "A crate" lesson (tooling/learn/src/tutorial.js) in Spanish, keyed by its English.
export default {
    Libraries: 'Bibliotecas',
    'A crate': 'Un crate',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lección {number} del tutorial de crossbind.',
    'Import a crate from crates.io by name and use its types from JavaScript.':
        'Importa un crate de crates.io por su nombre y usa sus tipos desde JavaScript.',
    'A crate from crates.io is imported by its name: `cargo:semver` is the `semver` crate.':
        'Un crate de crates.io se importa por su nombre: `cargo:semver` es el crate `semver`.',
    "`crossbind.config.js` lists the crate with its version, and `main.js` imports the crate's own types. `VersionReq::parse` is `VersionReq.parse`; it returns a `Result`, so a requirement it cannot read throws.":
        '`crossbind.config.js` enumera el crate con su versión, y `main.js` importa los tipos propios del crate. `VersionReq::parse` es `VersionReq.parse`; devuelve un `Result`, así que un requisito que no puede leer lanza un error.',
    "crossbind reads the crate's public API as it reads a Rust file of yours: no wrapper crate and no attributes. Not every crate fits; [crates.io](/guide/crates-io/) says what binds.":
        'crossbind lee la API pública del crate igual que lee un archivo de Rust tuyo: sin un crate wrapper ni atributos. No todos los crates encajan; [crates.io](/guide/crates-io/) explica qué se expone.',
    'Try it': 'Pruébalo',
    'Change the requirement to `>=1.0, <1.4`. Then give `VersionReq.parse` a text that is no requirement and catch the error.':
        'Cambia el requisito a `>=1.0, <1.4`. Después da a `VersionReq.parse` un texto que no sea un requisito y captura el error.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
