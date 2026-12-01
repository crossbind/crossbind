// The /agent/ page (src/pages/agent.js) in Turkish, keyed by its English. Its code blocks, the prompt and AGENTS.md included, stay as written.
export default {
    'Agent setup': 'Ajanla kurulum',
    'Set up a coding agent with one line, or install the crossbind skill yourself and verify it, or use the zero-install rule when a client cannot install skills.':
        "Bir kodlama ajanını tek satırla kurun, crossbind skill'ini kendiniz kurup doğrulayın ya da bir istemci skill kuramıyorsa kurulumsuz kuralı kullanın.",
    "crossbind ships one portable skill for coding agents. It teaches the agent to check whether crossbind fits, inspect the project, pick the right integration or API reference, package native libraries and validate the build - using the agent's normal filesystem and terminal access.":
        "crossbind, kodlama ajanları için taşınabilir tek bir skill sunar. Bu skill ajana crossbind'ın uygun olup olmadığını denetlemeyi, projeyi incelemeyi, doğru entegrasyonu ya da API başvurusunu seçmeyi, native kütüphaneleri paketlemeyi ve derlemeyi doğrulamayı öğretir; bunları ajanın olağan dosya sistemi ve terminal erişimiyle yapar.",
    'Install the skill': "Skill'i kurun",
    'Paste this line into the agent: it installs the skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        "Bu satırı ajana yapıştırın: [bu talimatları](/agent/prompt.md) izleyerek skill'i kurar, crossbind'ı projeye ekler ve JavaScript'ten bir çağrıyı denetler.",
    'Or install the skill yourself with the Skills CLI, straight from the repository tree:':
        "Ya da skill'i Skills CLI ile doğrudan depo ağacından kendiniz kurun:",
    'Drop `--global` to install it into the current project only:':
        'Yalnızca geçerli projeye kurmak için `--global` bayrağını kaldırın:',
    'The installation contains no background server, client-specific plugin, slash-command layer or tool protocol. The agent reads files, edits the project and runs ordinary package-manager and `crossbind` commands within its existing permissions.':
        'Kurulumda arka plan sunucusu, istemciye özel eklenti, slash komutu katmanı ya da araç protokolü yoktur. Ajan, var olan izinleri içinde dosyaları okur, projeyi düzenler ve olağan paket yöneticisi ve `crossbind` komutlarını çalıştırır.',
    'What the skill does': 'Skill ne yapar',
    'Decides whether crossbind is a good fit instead of recommending it unconditionally; it names simpler alternatives for Node-only addons, small Rust-only browser modules and problems that do not justify a native toolchain.':
        "crossbind'ı koşulsuz önermek yerine uygun olup olmadığına karar verir; yalnızca Node için eklentiler, yalnızca Rust kullanan küçük tarayıcı modülleri ve native bir araç zincirini gerektirmeyen sorunlar için daha basit seçenekleri adlandırır.",
    'Inspects the package manager, framework, target runtime, native sources and any existing crossbind configuration with a read-only inspector.':
        "Paket yöneticisini, framework'ü, hedef çalışma ortamını, native kaynakları ve var olan crossbind yapılandırmasını salt okunur bir denetleyiciyle inceler.",
    'Checks the generated port catalog before proposing a new wrapper - the same data as [Libraries](/ports/).':
        'Yeni bir sarmalayıcı önermeden önce üretilmiş port kataloğunu denetler; [Kütüphaneler](/ports/) sayfasıyla aynı veriyi.',
    'Loads exactly the integration playbook or API reference the question needs.':
        "Sorunun gerektirdiği entegrasyon playbook'unu ya da API başvurusunu tam olarak yükler.",
    "Applies an idempotent change and validates it with the project's normal build and test commands when you ask for implementation.":
        'Uygulama istediğinizde idempotent bir değişiklik yapar ve onu projenin olağan derleme ve test komutlarıyla doğrular.',
    'Verify the installation': 'Kurulumu doğrulayın',
    'List installed skills and confirm `crossbind` appears:':
        "Kurulu skill'leri listeleyin ve `crossbind` göründüğünü doğrulayın:",
    'Then ask a read-only question:': 'Ardından salt okunur bir soru sorun:',
    // The reader's own words to their agent, so "sen" (GLOSSARY: prompt).
    'Inspect this project and tell me how you would add GDAL with crossbind. Do not edit anything yet.':
        "Bu projeyi incele ve GDAL'ı crossbind ile nasıl ekleyeceğini anlat. Henüz hiçbir şeyi değiştirme.",
    'The agent inspects the project and identifies the framework, package manager, target runtime and native sources, citing evidence rather than guessing.':
        "Ajan projeyi inceler ve framework'ü, paket yöneticisini, hedef çalışma ortamını ve native kaynakları tahmin etmek yerine kanıt göstererek belirler.",
    'It finds `@crossbind/port-gdal` in the catalog and loads the matching integration reference.':
        'Katalogda `@crossbind/port-gdal` paketini bulur ve eşleşen entegrasyon başvurusunu yükler.',
    'It mentions production COOP/COEP headers only if a browser multithread build is relevant.':
        'Canlı ortam COOP/COEP başlıklarından yalnızca tarayıcı için çok iş parçacıklı bir derleme söz konusuysa bahseder.',
    'No dependency, config or source file changes.': 'Hiçbir bağımlılık, yapılandırma ya da kaynak dosyası değişmez.',
    'The complete checklist, including routing questions for filesystem and Node-only cases, is in [verify-install.md](https://github.com/crossbind/crossbind/blob/main/docs/playbooks/verify-install.md).':
        'Dosya sistemi ve yalnızca Node durumları için yönlendirme soruları dahil tam kontrol listesi [verify-install.md](https://github.com/crossbind/crossbind/blob/main/docs/playbooks/verify-install.md) dosyasındadır.',
    'Without skill installation': 'Skill kurulumu olmadan',
    "For clients that cannot install portable skills, add this rule to the project's `AGENTS.md`, `GEMINI.md`, Copilot instructions or equivalent file. It gives recognition and the essential constraints; the installable skill additionally carries the offline references, the port catalog and the inspector.":
        "Taşınabilir skill kuramayan istemciler için bu kuralı projenin `AGENTS.md`, `GEMINI.md`, Copilot talimatları ya da eşdeğer dosyasına ekleyin. Kural, ajanın crossbind'ı tanımasını ve temel kısıtları sağlar; kurulabilir skill ise ek olarak çevrimdışı başvuruları, port kataloğunu ve denetleyiciyi taşır.",
    'What it runs': 'Neleri çalıştırır',
    '`crossbind build` and `crossbind licenses` - see [CLI](/guide/cli/).':
        '`crossbind build` ve `crossbind licenses`; bkz. [CLI](/guide/cli/).',
    '`{create}` for applications and standalone libraries.': 'Uygulamalar ve bağımsız kütüphaneler için `{create}`.',
    "The project's own install, build and test commands.": 'Projenin kendi kurulum, derleme ve test komutları.',
    'Inside the crossbind repository, `pnpm scaffold:port`, `pnpm doctor` and `pnpm check:native`.':
        'crossbind deposunun içinde `pnpm scaffold:port`, `pnpm doctor` ve `pnpm check:native`.',
    Sources: 'Kaynaklar',
    "[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md) - routing, product-fit and safety rules; the skill's entry point.":
        "[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md): yönlendirme, ürün uygunluğu ve güvenlik kuralları; skill'in giriş noktası.",
    '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md) - layout of the skill and how the reference bundle is generated.':
        "[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md): skill'in düzeni ve başvuru paketinin nasıl üretildiği.",
    '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md) - execution model and sources of truth.':
        '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md): yürütme modeli ve doğruluk kaynakları.',
    '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md) - the zero-install rule above.':
        '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md): yukarıdaki kurulumsuz kural.',
    '[Quick start](/guide/quick-start/) - the same setup done by hand.':
        '[Hızlı başlangıç](/guide/quick-start/): aynı kurulumun elle yapılışı.',
};
