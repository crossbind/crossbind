// The guide's "GitHub Releases" page (src/guide/pages/github-releases.js) in Turkish, keyed by its English.
export default {
    'GitHub Releases':
        'GitHub Releases',
    "Put a desktop app's installers and its update into the GitHub release of its version, from your machine or a workflow.":
        "Bir masaüstü uygulamasının yükleyicilerini ve güncellemesini, makinenizden ya da bir workflow'dan, sürümünün GitHub release'ine koyun.",
    "`crossbind app upload github` builds a desktop app and uploads its installers to the GitHub release of its version, tagged `v` and `package.json`'s version. With `app.updater` the release also carries the update, so apps can update from the newest release.":
        "`crossbind app upload github` bir masaüstü uygulamasını derler ve yükleyicilerini, sürümünün `v` ile `package.json` dosyasındaki sürümle etiketlenen GitHub release'ine yükler. `app.updater` ile release güncellemeyi de taşır; böylece uygulamalar en yeni release'ten güncellenebilir.",
    'Publish':
        'Yayınlayın',
    "`-p` names the platform: `macos`, `linux` or `windows`; without it, `CROSSBIND_APP_PLATFORM`, else this machine's. A Mac builds all three, Linux and Windows in Docker:":
        "`-p` platformu belirtir: `macos`, `linux` ya da `windows`; o yoksa `CROSSBIND_APP_PLATFORM`, o da yoksa bu makinenin platformu. Bir Mac üçünü de derler; Linux ve Windows'u Docker'da:",
    "The release gets every installer's files: the macOS ones named with platform and arch, such as `<name>-darwin-<arch>.dmg`, so one release holds both arches, and the others under their own names. Two files with one name stop the upload before anything uploads.":
        'Release her yükleyicinin dosyalarını alır: macOS dosyaları, tek bir release iki mimariyi de tutabilsin diye `<name>-darwin-<arch>.dmg` gibi platform ve mimariyle adlandırılır; diğerleri kendi adlarıyla. Aynı adlı iki dosya, hiçbir şey yüklenmeden yüklemeyi durdurur.',
    "Without a release for the tag, the upload makes one, a draft, which the repository's collaborators see and `crossbind app release github` puts out with no build. The tag points at `GITHUB_SHA` in a workflow of the repository, else at the project's commit when its git origin is the repository, else at the default branch. GitHub writes the notes from the changes since the last release, and a version such as 1.2.3-beta.1 makes a prerelease.":
        "Etiket için bir release yoksa yükleme bir taslak oluşturur; bu taslağı deponun ortak çalışanları görür ve `crossbind app release github` onu derleme yapmadan yayınlar. Etiket, deponun bir workflow'unda `GITHUB_SHA` değerini, değilse projenin git origin'i bu depoysa projenin commit'ini, o da değilse varsayılan dalı gösterir. Notları GitHub son release'ten bu yana olan değişikliklerden yazar; 1.2.3-beta.1 gibi bir sürüm de bir ön sürüm (prerelease) oluşturur.",
    "Publishes that run at once, as a matrix's jobs do, share one release. A file with a name the release already has replaces the old one, so an upload can run again, unless the repository's releases are immutable.":
        "Bir matrix'in job'ları gibi aynı anda çalışan yayınlar tek bir release'i paylaşır. Release'te zaten bulunan bir adı taşıyan dosya eskisinin yerini alır; böylece deponun release'leri değiştirilemez (immutable) değilse bir yükleme yeniden çalışabilir.",
    'Updates from the release':
        "Release'ten güncellemeler",
    'With `app.updater` the release takes the [update](/guide/updates/) too: its manifest and the file it names, which `CROSSBIND_UPDATER_PRIVATE_KEY` signs. Point the updater at the newest release:':
        "`app.updater` ile release [güncellemeyi](/guide/updates/) de alır: manifest'ini ve onun adını verdiği, `CROSSBIND_UPDATER_PRIVATE_KEY` ile imzalanan dosyayı. Güncelleyiciyi en yeni release'e yönlendirin:",
    "Apps update from the newest published release, so upload each platform first, as above, and then put the release out with `crossbind app release github`. An upload to a release that is out already stops before its build, as it would change what every user has. (`gh release edit --draft=false` and GitHub's page make a release the latest whatever its version.)":
        "Uygulamalar en yeni yayınlanmış release'ten güncellenir; bu yüzden önce yukarıdaki gibi her platformu yükleyin, sonra release'i `crossbind app release github` ile yayınlayın. Zaten yayınlanmış bir release'e yükleme, her kullanıcının elindekini değiştireceği için derlemeden önce durur. (`gh release edit --draft=false` ve GitHub'ın sayfası, sürümü ne olursa olsun bir release'i en son release (Latest) yapar.)",
    "GitHub makes a published release the latest unless a newer version is out, so a fix of an older line leaves the newest one latest. It never makes a prerelease the latest, so apps do not update to one, and apps cannot fetch a release of a private repository, which takes a token. The upload warns of both, and when `app.updater.url` is not the newest release's address.":
        "GitHub, daha yeni bir sürüm yayında değilse yayınlanan bir release'i en son release yapar; bu yüzden eski bir sürüm hattına yapılan bir düzeltme, en yenisini en son release olarak bırakır. Bir ön sürümü asla en son release yapmaz, bu yüzden uygulamalar ona güncellenmez; uygulamalar özel bir deponun release'ini de, belirteç gerektirdiği için alamaz. Yükleme bu ikisi için ve `app.updater.url` en yeni release'in adresi olmadığında uyarır.",
    'The token and the repository':
        'Belirteç ve depo',
    "The upload needs a token with write access to the repository's contents: `GH_TOKEN` or `GITHUB_TOKEN`, else the sign-in of the GitHub CLI, `gh`. The build itself never gets the token. The repository is `CROSSBIND_GITHUB_REPOSITORY`, else `GITHUB_REPOSITORY` (GitHub Actions sets it), else `package.json`'s `repository`. The upload checks them all before the build, with the updater's private key where `app.updater` needs one.":
        "Yüklemenin, deponun içeriğine yazma erişimi olan bir belirtece ihtiyacı vardır: `GH_TOKEN` ya da `GITHUB_TOKEN`, bunlar yoksa GitHub CLI'ın (`gh`) oturumu. Derlemenin kendisi belirteci asla almaz. Depo `CROSSBIND_GITHUB_REPOSITORY`, o yoksa `GITHUB_REPOSITORY` (GitHub Actions belirler), o da yoksa `package.json` dosyasındaki `repository` alanıdır. Yükleme, `app.updater` gerektiriyorsa güncelleyicinin özel anahtarıyla birlikte hepsini derlemeden önce denetler.",
    'From CI':
        "CI'dan",
    "In a workflow, the job's own token works: pass `GITHUB_TOKEN: ${{ github.token }}` to the step, with `permissions: contents: write` on the job, and with `app.updater` the private key from a secret in `CROSSBIND_UPDATER_PRIVATE_KEY`.":
        "Bir workflow'da job'ın kendi belirteci çalışır: adıma `GITHUB_TOKEN: ${{ github.token }}` verin, job'a `permissions: contents: write` ekleyin ve `app.updater` ile özel anahtarı bir secret'tan `CROSSBIND_UPDATER_PRIVATE_KEY` içine verin.",
    '[winget and the Microsoft Store](/guide/winget-microsoft-store/) take the Windows setups from each release that is out.':
        "[winget ve Microsoft Store](/guide/winget-microsoft-store/), Windows kurulum programlarını yayınlanan her release'ten alır.",
    'The [github](/extensions/github/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/extensions/#replace)). Full reference: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases).':
        'Bu yayıncı [github](/extensions/github/) uzantısıdır; sizin aynı ada sahip bir uzantınız onun yerini alır ([Uzantılar](/guide/extensions/#replace)). Başvuru belgesinin tamamı: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases).',
};
