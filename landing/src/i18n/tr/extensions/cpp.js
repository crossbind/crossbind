// The cpp extension's page, its README (extensions/cpp/README.md), in Turkish, keyed by its English.
export default {
    cpp: 'cpp',
    'C and C++ headers, as crossbind binds them through SWIG, with the settings a library gives its own.':
        "SWIG üzerinden crossbind'ın JavaScript'e açtığı haliyle C ve C++ başlık dosyaları, bir kütüphanenin kendininkilere verdiği ayarlarla.",
    npm: 'npm',
    Source: 'Kaynak',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes where the project's headers are and what it binds:":
        "Bu, onu projenin paket yöneticisiyle kurar ve projenin başlık dosyalarının nerede olduğunu ve neyi JavaScript'e açtığını aldığı `crossbind.config.js` dosyasında listeler:",
    "A library that ships headers brings it from its own `crossbind.extension.js`, with what SWIG needs to read them, which reaches that library's headers alone: a project that imports only its libraries' headers installs nothing.":
        "Başlık dosyası gönderen bir kütüphane onu kendi `crossbind.extension.js` dosyasından, SWIG'in onları okumak için gerek duyduğu şeylerle birlikte getirir; bunlar yalnızca o kütüphanenin başlık dosyalarına uygulanır: yalnızca kütüphanelerinin başlık dosyalarını içe aktaran bir proje hiçbir şey kurmaz.",
    Use: 'Kullanım',
    "The project's own headers bind every function and class, a library's header what the app imports of it, and a SWIG module (`.i`) beside a header what it says. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) lists every setting, and [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) what binds.":
        "Projenin kendi başlık dosyaları her fonksiyonu ve sınıfı JavaScript'e açar; bir kütüphanenin başlık dosyası uygulamanın ondan içe aktardığını, bir başlık dosyasının yanındaki SWIG modülü (`.i`) de kendisinde yazanı. Her ayarı [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers), neyin JavaScript'e açıldığını da [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) anlatır.",
    Platforms: 'Platformlar',
    "Every platform crossbind builds. On a Mac, `@crossbind/bridge-tools` runs SWIG and the preprocessor for every bridge but Android's, and the toolchain images run them for the rest. `crossbind doctor` checks that the bridge tools load.":
        "crossbind'ın derlediği her platform. Bir Mac'te `@crossbind/bridge-tools`, Android'inki dışındaki her köprü için SWIG'i ve ön işlemciyi çalıştırır; geri kalanlar için onları araç zinciri imajları çalıştırır. `crossbind doctor`, köprü araçlarının yüklendiğini denetler.",
};
