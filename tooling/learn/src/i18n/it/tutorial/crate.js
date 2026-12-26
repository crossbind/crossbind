// The tutorial's "A crate" lesson (tooling/learn/src/tutorial.js) in Italian, keyed by its English.
export default {
    Libraries: 'Librerie',
    'A crate': 'Un crate',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lezione {number} del tutorial di crossbind.',
    'Import a crate from crates.io by name and use its types from JavaScript.':
        'Importa un crate da crates.io per nome e usa i suoi tipi da JavaScript.',
    'A crate from crates.io is imported by its name: `cargo:semver` is the `semver` crate.':
        'Un crate di crates.io si importa con il suo nome: `cargo:semver` è il crate `semver`.',
    "`crossbind.config.js` lists the crate with its version, and `main.js` imports the crate's own types. `VersionReq::parse` is `VersionReq.parse`; it returns a `Result`, so a requirement it cannot read throws.":
        '`crossbind.config.js` elenca il crate con la sua versione, e `main.js` importa i tipi del crate stesso. `VersionReq::parse` è `VersionReq.parse`; restituisce un `Result`, quindi un requisito che non riesce a leggere lancia un errore.',
    "crossbind reads the crate's public API as it reads a Rust file of yours: no wrapper crate and no attributes. Not every crate fits; [crates.io](/guide/crates-io/) says what binds.":
        'crossbind legge l’API pubblica del crate come legge un tuo file Rust: nessun crate wrapper e nessun attributo. Non tutti i crate vanno bene; [crates.io](/guide/crates-io/) spiega cosa viene esposto.',
    'Try it': 'Prova tu',
    'Change the requirement to `>=1.0, <1.4`. Then give `VersionReq.parse` a text that is no requirement and catch the error.':
        'Cambia il requisito in `>=1.0, <1.4`. Poi dai a `VersionReq.parse` un testo che non è un requisito e cattura l’errore.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
