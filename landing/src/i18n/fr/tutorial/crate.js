// The tutorial's "A crate" lesson (tooling/learn/src/tutorial.js) in French, keyed by its English.
export default {
    Libraries: 'Bibliothèques',
    'A crate': 'Une crate',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Leçon {number} du tutoriel crossbind.',
    'Import a crate from crates.io by name and use its types from JavaScript.':
        'Importez une crate de crates.io par son nom et utilisez ses types depuis JavaScript.',
    'A crate from crates.io is imported by its name: `cargo:semver` is the `semver` crate.':
        'Une crate de crates.io s’importe par son nom\u00a0: `cargo:semver` est la crate `semver`.',
    "`crossbind.config.js` lists the crate with its version, and `main.js` imports the crate's own types. `VersionReq::parse` is `VersionReq.parse`; it returns a `Result`, so a requirement it cannot read throws.":
        '`crossbind.config.js` déclare la crate avec sa version, et `main.js` importe les types de la crate elle-même. `VersionReq::parse` devient `VersionReq.parse`\u202f; elle renvoie un `Result`, donc, face à une contrainte de version qu’elle ne sait pas lire, elle lève une exception.',
    "crossbind reads the crate's public API as it reads a Rust file of yours: no wrapper crate and no attributes. Not every crate fits; [crates.io](/guide/crates-io/) says what binds.":
        'crossbind lit l’API publique de la crate comme il lit l’un de vos fichiers Rust\u00a0: sans crate de surcouche ni attribut (attribute). Toutes les crates ne conviennent pas\u202f; [crates.io](/guide/crates-io/) indique ce qui est exposé à JavaScript.',
    'Try it': 'Essayer',
    'Change the requirement to `>=1.0, <1.4`. Then give `VersionReq.parse` a text that is no requirement and catch the error.':
        'Remplacez la contrainte par `>=1.0, <1.4`. Donnez ensuite à `VersionReq.parse` un texte qui n’est pas une contrainte et interceptez l’erreur.',
    'Tutorial: {title}': 'Tutoriel\u00a0: {title}',
};
