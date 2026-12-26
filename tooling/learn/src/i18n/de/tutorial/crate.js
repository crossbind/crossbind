// The tutorial's "A crate" lesson (tooling/learn/src/tutorial.js) in German, keyed by its English.
export default {
    Libraries: 'Bibliotheken',
    'A crate': 'Ein Crate',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lektion {number} des crossbind-Tutorials.',
    'Import a crate from crates.io by name and use its types from JavaScript.':
        'Importiere ein Crate von crates.io über seinen Namen und nutze seine Typen aus JavaScript.',
    'A crate from crates.io is imported by its name: `cargo:semver` is the `semver` crate.':
        'Ein Crate von crates.io wird über seinen Namen importiert: `cargo:semver` ist das Crate `semver`.',
    "`crossbind.config.js` lists the crate with its version, and `main.js` imports the crate's own types. `VersionReq::parse` is `VersionReq.parse`; it returns a `Result`, so a requirement it cannot read throws.":
        '`crossbind.config.js` listet das Crate mit seiner Version auf, und `main.js` importiert die eigenen Typen des Crates. `VersionReq::parse` ist `VersionReq.parse`; es gibt ein `Result` zurück, daher wirft eine Anforderung, die es nicht lesen kann, einen Fehler.',
    "crossbind reads the crate's public API as it reads a Rust file of yours: no wrapper crate and no attributes. Not every crate fits; [crates.io](/guide/crates-io/) says what binds.":
        'crossbind liest die öffentliche API des Crates so, wie es eine deiner Rust-Dateien liest: kein Wrapper-Crate und keine Attribute. Nicht jedes Crate passt; [crates.io](/guide/crates-io/) sagt, was verfügbar wird.',
    'Try it': 'Ausprobieren',
    'Change the requirement to `>=1.0, <1.4`. Then give `VersionReq.parse` a text that is no requirement and catch the error.':
        'Ändere die Anforderung in `>=1.0, <1.4`. Gib dann `VersionReq.parse` einen Text, der keine Anforderung ist, und fange den Fehler ab.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
