// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Turkish, keyed by its English.
export default {
    'Remote builds':
        'Uzak derlemeler',
    'Run the toolchain steps on crossbind cloud or on a runner of your own instead of the local Docker.':
        "Araç zinciri adımlarını yerel Docker yerine crossbind cloud'da ya da kendi çalıştırıcınızda çalıştırın.",
    'Each toolchain step of a build (compile, link, bindings, cargo, Conan) normally runs in a pinned Docker image on your machine. With `RUNNER=REMOTE` those steps run on a runner instead, crossbind cloud or one of your own, and your machine needs no Docker.':
        "Bir derlemenin her araç zinciri adımı (derleme, bağlama, binding'ler, cargo, Conan) normalde makinenizdeki sabitlenmiş bir Docker imajında çalışır. `RUNNER=REMOTE` ile bu adımlar bunun yerine bir çalıştırıcıda (runner), crossbind cloud'da ya da sizin bir çalıştırıcınızda çalışır; makinenizde Docker gerekmez.",
    'When it helps':
        'Ne zaman işe yarar',
    '**A machine without Docker.** The build runs as usual; only its toolchain steps run elsewhere.':
        "**Docker'sız bir makine.** Derleme her zamanki gibi çalışır; yalnızca araç zinciri adımları başka yerde çalışır.",
    '**One build machine for several people.** `crossbind runner start --host 0.0.0.0` serves the other machines on a network you trust.':
        '**Birkaç kişi için tek bir derleme makinesi.** `crossbind runner start --host 0.0.0.0`, güvendiğiniz bir ağdaki diğer makinelere hizmet verir.',
    '**CI.** Environment variables choose the runner per job, with nothing written to `~/.crossbind/config.json`.':
        '**CI.** Ortam değişkenleri, `~/.crossbind/config.json` dosyasına hiçbir şey yazmadan her job için çalıştırıcıyı seçer.',
    'iOS and macOS builds still compile with Xcode on the Mac under every runner; only their bridge steps go to the web runner. Your JavaScript never leaves the machine.':
        "iOS ve macOS derlemeleri her çalıştırıcıda yine Mac'te Xcode ile derlenir; yalnızca köprü adımları web çalıştırıcısına gider. JavaScript kodunuz makineden asla çıkmaz.",
    'Apps for Android, Linux and Windows are the exception: `crossbind app` builds them only in the local Docker, under `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`.':
        "Android, Linux ve Windows uygulamaları istisnadır: `crossbind app` onları yalnızca yerel Docker'da, `RUNNER=DOCKER_RUN` ya da `DOCKER_EXEC` altında derler.",
    'crossbind cloud':
        'crossbind cloud',
    'Sign in with Apple, Google or GitHub, and every toolchain image (web, android, linux and windows) builds on crossbind cloud:':
        "Apple, Google ya da GitHub ile oturum açın; her araç zinciri imajı (web, android, linux ve windows) crossbind cloud'da derlenir:",
    "`crossbind login` shows a code to enter on crossbind cloud's device page, [crossbind.dev/device](https://crossbind.dev/device/), where you sign in with Apple, Google or GitHub. Once you approve the code, the page shows a number to type at the terminal, which gets one try, so `crossbind login` needs a terminal. None of them is asked for a permission, and a GitHub account younger than 30 days signs in as a new account, with no build minutes until it is 30 days old. The token is kept in `~/.crossbind/credentials.json`, readable only by you, and stops working after 90 days unused. The cloud is used only while no runner address is set: setting one, for any image, keeps every image off the cloud.":
        "`crossbind login`, crossbind cloud'un cihaz sayfasına, [crossbind.dev/device](https://crossbind.dev/device/) adresine girilecek bir kod gösterir; orada Apple, Google ya da GitHub ile oturum açarsınız. Kodu onayladığınızda sayfa terminale yazılacak bir sayı gösterir; bu sayı için tek deneme hakkı vardır, bu yüzden `crossbind login` bir terminal gerektirir. Hiçbirinden izin istenmez; 30 günden yeni bir GitHub hesabı da oturum açar, ama 30 günlük olana kadar derleme dakikası olmaz. Belirteç, yalnızca sizin okuyabildiğiniz `~/.crossbind/credentials.json` dosyasında tutulur ve 90 gün kullanılmazsa çalışmayı bırakır. Cloud yalnızca hiçbir çalıştırıcı adresi belirlenmemişken kullanılır: herhangi bir imaj için bir adres belirlemek, her imajı cloud'dan uzak tutar.",
    "**Time.** 60 build minutes a month per account, counted from a build's first step until a minute after its last. They reset on the 1st (UTC); `crossbind usage` shows them by image. An account made by signing in with Apple or Google gets them 30 days after it was made, or as soon as it links a GitHub account on its page.":
        "**Süre.** Hesap başına ayda 60 derleme dakikası; bir derlemenin ilk adımından son adımından bir dakika sonrasına kadar sayılır. Her ayın 1'inde (UTC) sıfırlanır; `crossbind usage` bunları imaja göre gösterir. Apple ya da Google ile oturum açılarak oluşturulan bir hesap bu dakikaları oluşturulduktan 30 gün sonra ya da sayfasında bir GitHub hesabı bağladığı anda alır.",
    "**Shared caps.** Everyone's build time together is capped per day and per month. When your minutes or a cap run out, steps stop with a message; `CROSSBIND_RUNNER=DOCKER_RUN` builds in the local Docker instead.":
        "**Ortak sınırlar.** Herkesin toplam derleme süresi günlük ve aylık olarak sınırlıdır. Dakikalarınız ya da bir sınır dolduğunda adımlar bir mesajla durur; `CROSSBIND_RUNNER=DOCKER_RUN` bunun yerine yerel Docker'da derler.",
    '**Isolation.** Each account gets a microVM of its own per image, stopped and wiped a minute after its last step.':
        '**Yalıtım.** Her hesap her imaj için kendine ait bir microVM alır; bu microVM son adımdan bir dakika sonra durdurulur ve silinir.',
    '**Network.** A cloud runner downloads from crates.io, ConanCenter and GitHub and reaches nothing else, so a Conan recipe whose sources live on another host, or a step that uploads, fails there.':
        "**Ağ.** Bir cloud çalıştırıcısı crates.io, ConanCenter ve GitHub'dan indirir ve başka hiçbir yere ulaşmaz; bu yüzden kaynakları başka bir sunucuda duran bir Conan tarifi ya da yükleme yapan bir adım orada başarısız olur.",
    '**Versions.** The cloud runs the toolchain images of the current crossbind release; a crossbind that pins other images stops with `toolchain mismatch` until you upgrade.':
        '**Sürümler.** Cloud, güncel crossbind sürümünün araç zinciri imajlarını çalıştırır; başka imajları sabitleyen bir crossbind, siz yükseltene kadar `toolchain mismatch` ile durur.',
    "The cloud keeps your GitHub id and name, or Apple's or Google's id for you, when you signed in, your tokens' hashes and how long your runners were up: no email, and none of your sources once a runner stops. `crossbind logout` revokes this machine's token (`--all` every machine's), and `crossbind account delete --yes` deletes the account; see [Privacy](/privacy/).":
        "Cloud; GitHub kimliğinizi ve adınızı ya da Apple'ın veya Google'ın sizin için verdiği kimliği, ne zaman oturum açtığınızı, belirteçlerinizin hash'lerini ve çalıştırıcılarınızın ne kadar açık kaldığını tutar: e-posta tutmaz, bir çalıştırıcı durduktan sonra da kaynaklarınızın hiçbirini tutmaz. `crossbind logout` bu makinenin belirtecini iptal eder (`--all` her makinenin), `crossbind account delete --yes` de hesabı siler; bkz. [Gizlilik](/privacy/).",
    'A runner of your own':
        'Kendi çalıştırıcınız',
    'A runner is the toolchain image your crossbind pins, plus a small server that ships inside the CLI. Start one in the local Docker to try it, or to build for other machines:':
        "Bir çalıştırıcı, crossbind'ınızın sabitlediği araç zinciri imajı ile CLI'ın içinde gelen küçük bir sunucudan oluşur. Denemek ya da başka makineler için derlemek üzere yerel Docker'da bir tane başlatın:",
    '`runner start` prints the next three commands, with its token. It listens on `127.0.0.1`; `--host 0.0.0.0` opens it to other machines over plain HTTP, so keep it on a network you trust or put TLS in front of it. `--role android`, `linux` or `windows` starts the other images, on ports 8788 to 8790; `runner delete` removes a runner.':
        '`runner start` sonraki üç komutu belirteciyle birlikte yazdırır. `127.0.0.1` üzerinde dinler; `--host 0.0.0.0` onu düz HTTP üzerinden diğer makinelere açar, bu yüzden güvendiğiniz bir ağda tutun ya da önüne TLS koyun. `--role android`, `linux` ya da `windows` diğer imajları 8788 ile 8790 arasındaki portlarda başlatır; `runner delete` bir çalıştırıcıyı kaldırır.',
    'To run one elsewhere, `crossbind runner init <platform>` writes a deploy folder and prints its steps with a new token:':
        'Başka bir yerde çalıştırmak için `crossbind runner init <platform>` bir dağıtım klasörü yazar ve adımlarını yeni bir belirteçle birlikte yazdırır:',
    'Writes `Dockerfile` and `fly.toml`. One `performance-4x` machine with 16 GB, stopped when idle.':
        "`Dockerfile` ve `fly.toml` yazar. Boştayken durdurulan, 16 GB'lık tek bir `performance-4x` makinesi.",
    'Writes `Dockerfile`, `wrangler.jsonc` and `src/worker.js`. A `standard-4` container, or 1 to 4 vCPUs with `--vcpu`; it sleeps a minute after the last step.':
        "`Dockerfile`, `wrangler.jsonc` ve `src/worker.js` yazar. Bir `standard-4` container'ı ya da `--vcpu` ile 1 ile 4 arasında vCPU; son adımdan bir dakika sonra uykuya geçer.",
    'Writes `env.yaml`. 4 vCPU and 8 GiB, one instance, scaled to zero when idle.':
        '`env.yaml` yazar. 4 vCPU ve 8 GiB, tek bir örnek; boştayken sıfıra ölçeklenir.',
    'Writes `containerapp.yaml`. 4 vCPU and 8 GiB, one replica, scaled to zero about five minutes after the last request; it wakes slower than the others.':
        '`containerapp.yaml` yazar. 4 vCPU ve 8 GiB, tek bir replika; son istekten yaklaşık beş dakika sonra sıfıra ölçeklenir ve diğerlerinden daha yavaş uyanır.',
    'Only the Cloudflare deploy needs the local Docker: `wrangler deploy` builds the image there. Fly, Cloud Run and Azure start a machine for any request, even one without the token, so keep the address private; the Cloudflare Worker refuses such a request before the container wakes.':
        'Yalnızca Cloudflare dağıtımı yerel Docker gerektirir: `wrangler deploy` imajı orada derler. Fly, Cloud Run ve Azure belirteci olmayan bir istek için bile bir makine başlatır; bu yüzden adresi gizli tutun. Cloudflare Worker ise böyle bir isteği container uyanmadan önce reddeder.',
    'How a build picks its runner':
        'Bir derleme çalıştırıcısını nasıl seçer',
    '`RUNNER` in `~/.crossbind/config.json` decides where every toolchain step runs, and the `CROSSBIND_RUNNER` environment variable overrides it for one shell or CI job. `crossbind.config.js` has no runner setting; a project that should always build remotely sets the variables in the script that runs the build.':
        "Her araç zinciri adımının nerede çalışacağına `~/.crossbind/config.json` içindeki `RUNNER` karar verir; `CROSSBIND_RUNNER` ortam değişkeni de tek bir kabuk ya da CI job'ı için onun önüne geçer. `crossbind.config.js` içinde çalıştırıcı ayarı yoktur; her zaman uzakta derlenmesi gereken bir proje, değişkenleri derlemeyi çalıştıran betikte belirler.",
    'The default: a fresh container of the pinned image for each step.':
        'Varsayılan: her adım için sabitlenmiş imajdan yeni bir container.',
    'In the long-lived container `crossbind docker create` made.':
        "`crossbind docker create` komutunun oluşturduğu uzun ömürlü container'da.",
    'With the toolchain installed on the machine.':
        'Makinede kurulu araç zinciriyle.',
    "On a runner: the image's own address, else the shared one; with no address set at all, crossbind cloud.":
        'Bir çalıştırıcıda: imajın kendi adresi, yoksa ortak adres; hiç adres belirlenmemişse crossbind cloud.',
    "Under `REMOTE` each toolchain image has its own address: a key of `~/.crossbind/config.json`, overridden by the environment variable of the same name with a `CROSSBIND_` prefix (`CROSSBIND_REMOTE_URL_WEB`). Tokens are secrets and never live in the file: each comes only from the variable paired with its address, so one image's token never reaches another image's runner.":
        '`REMOTE` altında her araç zinciri imajının kendi adresi vardır: `~/.crossbind/config.json` içinde bir anahtar; aynı adı `CROSSBIND_` önekiyle taşıyan ortam değişkeni (`CROSSBIND_REMOTE_URL_WEB`) onun önüne geçer. Belirteçler gizlidir ve asla dosyada tutulmaz: her biri yalnızca adresiyle eşleşen değişkenden gelir; böylece bir imajın belirteci asla başka bir imajın çalıştırıcısına ulaşmaz.',
    'Address':
        'Adres',
    'Token':
        'Belirteç',
    'Steps it takes':
        'Aldığı adımlar',
    'wasm and wasi builds, and the bridge steps of every platform but android':
        'wasm ve wasi derlemeleri ile android dışındaki her platformun köprü adımları',
    'android builds and their bridge steps':
        'android derlemeleri ve köprü adımları',
    'linux and linuxmusl builds':
        'linux ve linuxmusl derlemeleri',
    'win32 builds':
        'win32 derlemeleri',
    'every image without an address of its own':
        'kendi adresi olmayan her imaj',
    'A step whose image has no address stops before anything is sent; it never falls back to the local Docker or to the cloud.':
        "İmajının adresi olmayan bir adım, hiçbir şey gönderilmeden durur; asla yerel Docker'a ya da cloud'a geri düşmez.",
    'A desktop build takes its bridges from the web image, so `-p linux` needs a web runner and a linux runner.':
        'Bir masaüstü derlemesi köprülerini web imajından alır; bu yüzden `-p linux` bir web çalıştırıcısı ve bir linux çalıştırıcısı gerektirir.',
    'Once per image, the build prints which runner its steps go to and which settings chose it.':
        'Derleme her imaj için bir kez, adımlarının hangi çalıştırıcıya gittiğini ve onu hangi ayarların seçtiğini yazdırır.',
    'For a single build, the environment does the same without touching `~/.crossbind/config.json`:':
        'Tek bir derleme için ortam, `~/.crossbind/config.json` dosyasına dokunmadan aynısını yapar:',
    'What travels':
        'Neler gönderilir',
    'Each step is its own request, made only when the build runs that step; a step skipped because nothing changed sends nothing.':
        'Her adım ayrı bir istektir ve yalnızca derleme o adımı çalıştırdığında yapılır; hiçbir şey değişmediği için atlanan bir adım hiçbir şey göndermez.',
    "**Up:** the folders the step reads under `paths.base`: native sources and headers, the `.crossbind` cache, the output folder, the dependencies' prebuilt and header folders, crossbind's assets, and any file the command line names. JavaScript and TypeScript files, `.env` and `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules` and `.git` never leave.":
        "**Giden:** adımın `paths.base` altında okuduğu klasörler: native kaynaklar ve başlık dosyaları (header), `.crossbind` önbelleği, çıktı klasörü, bağımlılıkların hazır derleme ve başlık dosyası klasörleri, crossbind'ın kendi dosyaları ve komut satırının adını verdiği her dosya. JavaScript ve TypeScript dosyaları, `.env` ve `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules` ve `.git` asla makineden çıkmaz.",
    '**Once:** the runner keeps files by their hash and asks only for what it lacks, so an unchanged file never travels twice, and a cut-off upload resumes.':
        "**Bir kez:** çalıştırıcı dosyaları hash'lerine göre tutar ve yalnızca eksik olanları ister; böylece değişmemiş bir dosya asla iki kez gönderilmez, yarıda kesilen bir yükleme de kaldığı yerden devam eder.",
    '**Down:** what the step created or changed in the cache and output folders, checked by hash; files it deleted are deleted locally too. Cargo `target` folders stay on the runner; only the release static libraries come back.':
        '**Gelen:** adımın önbellek ve çıktı klasörlerinde oluşturduğu ya da değiştirdiği, hash ile denetlenen dosyalar; adımın sildiği dosyalar yerelde de silinir. Cargo `target` klasörleri çalıştırıcıda kalır; yalnızca release statik kütüphaneleri geri gelir.',
    'Versions, security and limits':
        'Sürümler, güvenlik ve sınırlar',
    'A runner serves the toolchain of the crossbind that started or generated it. After upgrading crossbind, run `runner delete` and `runner start` again, or rerun `runner init` and redeploy; until then builds stop with `toolchain mismatch`.':
        "Bir çalıştırıcı, onu başlatan ya da üreten crossbind'ın araç zincirini sunar. crossbind'ı yükselttikten sonra `runner delete` ve `runner start` komutlarını yeniden çalıştırın ya da `runner init` komutunu yeniden çalıştırıp yeniden dağıtın; o zamana kadar derlemeler `toolchain mismatch` ile durur.",
    'A runner runs any command a token holder sends, with internet access, and keeps what earlier builds left: treat the token like a deploy key, and restart the runner after building something you do not trust.':
        'Bir çalıştırıcı, belirteç sahibinin gönderdiği her komutu internet erişimiyle çalıştırır ve önceki derlemelerin bıraktıklarını tutar: belirteci bir deploy anahtarı gibi koruyun ve güvenmediğiniz bir şeyi derledikten sonra çalıştırıcıyı yeniden başlatın.',
    'A runner token has at least 16 characters. The client follows no redirect and warns when an address is plain http to another machine.':
        'Bir çalıştırıcı belirteci en az 16 karakterdir. İstemci hiçbir yönlendirmeyi izlemez ve bir adres başka bir makineye giden düz http olduğunda uyarır.',
    'A runner runs one step at a time, so concurrent builds queue. Its disk is a cache: a container started fresh takes its inputs again.':
        'Bir çalıştırıcı aynı anda bir adım çalıştırır; bu yüzden eşzamanlı derlemeler sıraya girer. Diski bir önbellektir: yeniden başlatılan bir container girdilerini yeniden alır.',
    "C and C++ outputs match a local build byte for byte. Rust archives built on an amd64 runner differ from ones built on arm64: a crate's metadata hash includes the machine that compiled it.":
        "C ve C++ çıktıları yerel bir derlemeyle bayt bayt aynıdır. amd64 bir çalıştırıcıda derlenen Rust arşivleri arm64'te derlenenlerden farklıdır: bir crate'in metadata hash'i onu derleyen makineyi de içerir.",
    'Full reference, with the protocol: [remote-runner.md](https://github.com/crossbind/crossbind/blob/main/docs/api/remote-runner.md).':
        'Protokolüyle birlikte başvuru belgesinin tamamı: [remote-runner.md](https://github.com/crossbind/crossbind/blob/main/docs/api/remote-runner.md).',
};
