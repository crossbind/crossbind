// The cargo extension's page, its README (extensions/cargo/README.md), in Arabic, keyed by its English.
export default {
    cargo: 'cargo',
    "Crates from crates.io, which a project's Rust uses and imports with the `cargo:` prefix, as `cargo:uuid`.":
        'حزم crate من crates.io، يستخدمها كود Rust في المشروع ويستوردها بالبادئة `cargo:`، مثل `cargo:uuid`.',
    npm: 'npm',
    Source: 'المصدر',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the crates the project uses:":
        'يثبّته ذلك بمدير حزم المشروع ويدرجه في `crossbind.config.js`، حيث يأخذ حزم crate التي يستخدمها المشروع:',
    Use: 'الاستخدام',
    "A crate takes a version as text, as Cargo.toml does (`'0.10'`, never `0.1`), or `{ version, features, defaultFeatures }`. A library may declare crates too: the build takes each crate once, at the version the project declares, else the highest one caret meets, with every feature any of them turns on. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust and the license rows.":
        "تأخذ حزمة crate إصدارًا نصيًا، كما في Cargo.toml (`'0.10'`، لا `0.1` أبدًا)، أو `{ version, features, defaultFeatures }`. ويمكن للمكتبة أيضًا أن تعلن حزم crate: يأخذ البناء كل حزمة مرة واحدة، بالإصدار الذي يعلنه المشروع، وإلا فبأعلى إصدار يحققه نطاق caret، مع كل ميزة (feature) يفعّلها أي منها. ويضم [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) الطرق الثلاث لاستيراد Rust وصفوف الترخيص.",
};
