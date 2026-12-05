// The tutorial's "A crate" lesson (tooling/learn/src/tutorial.js) in Polish, keyed by its English.
export default {
    Libraries: 'Biblioteki',
    'A crate': 'Crate',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Lekcja {number} samouczka crossbind.',
    'Import a crate from crates.io by name and use its types from JavaScript.':
        'Zaimportuj crate z crates.io po nazwie i używaj jego typów z kodu JavaScript.',
    'A crate from crates.io is imported by its name: `cargo:semver` is the `semver` crate.':
        'Crate z crates.io importuje się po nazwie: `cargo:semver` to crate `semver`.',
    "`crossbind.config.js` lists the crate with its version, and `main.js` imports the crate's own types. `VersionReq::parse` is `VersionReq.parse`; it returns a `Result`, so a requirement it cannot read throws.":
        "`crossbind.config.js` wymienia crate z jego wersją, a `main.js` importuje własne typy crate'a. `VersionReq::parse` to `VersionReq.parse`; zwraca `Result`, więc wymaganie, którego nie potrafi odczytać, zgłasza błąd.",
    "crossbind reads the crate's public API as it reads a Rust file of yours: no wrapper crate and no attributes. Not every crate fits; [crates.io](/guide/crates-io/) says what binds.":
        "crossbind odczytuje publiczne API crate'a tak, jak odczytuje Twój plik Rust: bez crate'a opakowującego i bez atrybutów. Nie każdy crate się nadaje; strona [crates.io](/guide/crates-io/) opisuje, co jest udostępniane.",
    'Try it': 'Wypróbuj',
    'Change the requirement to `>=1.0, <1.4`. Then give `VersionReq.parse` a text that is no requirement and catch the error.':
        'Zmień wymaganie na `>=1.0, <1.4`. Potem przekaż do `VersionReq.parse` tekst, który nie jest wymaganiem, i przechwyć błąd.',
    'Tutorial: {title}': 'Samouczek: {title}',
};
