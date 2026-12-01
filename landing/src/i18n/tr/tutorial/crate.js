// The tutorial's "A crate" lesson (tooling/learn/src/tutorial.js) in Turkish, keyed by its English.
export default {
    Libraries: 'Kütüphaneler',
    'A crate': 'Bir crate',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} crossbind öğreticisinin {number}. dersi.',
    'Import a crate from crates.io by name and use its types from JavaScript.':
        "crates.io'dan bir crate'i adıyla içe aktarın ve tiplerini JavaScript'ten kullanın.",
    'A crate from crates.io is imported by its name: `cargo:semver` is the `semver` crate.':
        "crates.io'daki bir crate adıyla içe aktarılır: `cargo:semver`, `semver` crate'idir.",
    "`crossbind.config.js` lists the crate with its version, and `main.js` imports the crate's own types. `VersionReq::parse` is `VersionReq.parse`; it returns a `Result`, so a requirement it cannot read throws.":
        "`crossbind.config.js` crate'i sürümüyle listeler, `main.js` de crate'in kendi tiplerini içe aktarır. `VersionReq::parse`, `VersionReq.parse` olur; bir `Result` döndürdüğü için okuyamadığı bir gereksinim hata fırlatır.",
    "crossbind reads the crate's public API as it reads a Rust file of yours: no wrapper crate and no attributes. Not every crate fits; [crates.io](/guide/crates-io/) says what binds.":
        "crossbind, crate'in dışa açık API'sini bir Rust dosyanızı okuduğu gibi okur: ne sarmalayıcı bir crate ne de öznitelik gerekir. Her crate uymaz; neyin JavaScript'e açıldığını [crates.io](/guide/crates-io/) anlatır.",
    'Try it': 'Deneyin',
    'Change the requirement to `>=1.0, <1.4`. Then give `VersionReq.parse` a text that is no requirement and catch the error.':
        'Gereksinimi `>=1.0, <1.4` olarak değiştirin. Sonra `VersionReq.parse` fonksiyonuna gereksinim olmayan bir metin verin ve hatayı yakalayın.',
    'Tutorial: {title}': 'Öğretici: {title}',
};
