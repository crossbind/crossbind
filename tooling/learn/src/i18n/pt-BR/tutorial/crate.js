// The tutorial's "A crate" lesson (tooling/learn/src/tutorial.js) in Brazilian Portuguese, keyed by its English.
export default {
    Libraries: 'Bibliotecas',
    'A crate': 'Um crate',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lição {number} do tutorial do crossbind.',
    'Import a crate from crates.io by name and use its types from JavaScript.':
        'Importe um crate do crates.io pelo nome e use os tipos dele a partir do JavaScript.',
    'A crate from crates.io is imported by its name: `cargo:semver` is the `semver` crate.':
        'Um crate do crates.io é importado pelo nome: `cargo:semver` é o crate `semver`.',
    "`crossbind.config.js` lists the crate with its version, and `main.js` imports the crate's own types. `VersionReq::parse` is `VersionReq.parse`; it returns a `Result`, so a requirement it cannot read throws.":
        'O `crossbind.config.js` lista o crate com a versão dele, e o `main.js` importa os próprios tipos do crate. `VersionReq::parse` é `VersionReq.parse`; ela retorna um `Result`, então um requisito que ela não consegue ler lança um erro.',
    "crossbind reads the crate's public API as it reads a Rust file of yours: no wrapper crate and no attributes. Not every crate fits; [crates.io](/guide/crates-io/) says what binds.":
        'O crossbind lê a API pública do crate como lê um arquivo Rust seu: sem crate wrapper e sem atributos. Nem todo crate se encaixa; [crates.io](/guide/crates-io/) diz o que é exposto.',
    'Try it': 'Experimente',
    'Change the requirement to `>=1.0, <1.4`. Then give `VersionReq.parse` a text that is no requirement and catch the error.':
        'Mude o requisito para `>=1.0, <1.4`. Depois dê a `VersionReq.parse` um texto que não seja um requisito e capture o erro.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
