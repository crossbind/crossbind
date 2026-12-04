// The tutorial's "A crate" lesson (tooling/learn/src/tutorial.js) in Russian, keyed by its English.
export default {
    Libraries: 'Библиотеки',
    'A crate': 'Крейт',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Урок {number} учебника crossbind.',
    'Import a crate from crates.io by name and use its types from JavaScript.':
        'Импортируйте крейт с crates.io по имени и используйте его типы из JavaScript.',
    'A crate from crates.io is imported by its name: `cargo:semver` is the `semver` crate.':
        'Крейт с crates.io импортируется по имени: `cargo:semver`\u00a0— это крейт `semver`.',
    "`crossbind.config.js` lists the crate with its version, and `main.js` imports the crate's own types. `VersionReq::parse` is `VersionReq.parse`; it returns a `Result`, so a requirement it cannot read throws.":
        '`crossbind.config.js` перечисляет крейт с его версией, а `main.js` импортирует собственные типы крейта. `VersionReq::parse` становится `VersionReq.parse`; она возвращает `Result`, поэтому требование, которое она не может прочитать, выбрасывает ошибку.',
    "crossbind reads the crate's public API as it reads a Rust file of yours: no wrapper crate and no attributes. Not every crate fits; [crates.io](/guide/crates-io/) says what binds.":
        'crossbind читает публичный API крейта так же, как ваш файл Rust: без крейта-обёртки и без атрибутов. Подходит не каждый крейт; что становится доступным, описано в разделе [crates.io](/guide/crates-io/).',
    'Try it': 'Попробуйте',
    'Change the requirement to `>=1.0, <1.4`. Then give `VersionReq.parse` a text that is no requirement and catch the error.':
        'Измените требование на `>=1.0, <1.4`. Затем передайте `VersionReq.parse` текст, который не является требованием, и перехватите ошибку.',
    'Tutorial: {title}': 'Учебник: {title}',
};
