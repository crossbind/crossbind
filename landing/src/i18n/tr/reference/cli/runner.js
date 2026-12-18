// The reference's "crossbind runner" page (src/reference/pages/cli/runner.js) in Turkish, keyed by its English.
export default {
    'crossbind remote': 'crossbind remote',
    remote: 'remote',
    'Starts, removes or scaffolds a build runner; its versions, limits and protocol.':
        'Bir derleme çalıştırıcısını başlatır, kaldırır ya da iskeletini oluşturur; sürümleri, sınırları ve protokolü.',
    'Run your own build service with Docker or prepare a deployment for a hosting provider. Select it with `CROSSBIND_RUNNER=remote`.':
        'Kendi derleme hizmetinizi Docker ile çalıştırın ya da bir barındırma sağlayıcısı için dağıtım hazırlayın. Onu `CROSSBIND_RUNNER=remote` ile seçin.',
    Commands: 'Komutlar',
    'Show the build server commands.': 'Derleme sunucusu komutlarını gösterir.',
    'Start the build server in local Docker. Keep the token crossbind generates for it.':
        "Derleme sunucusunu yerel Docker'da başlatır. crossbind'ın onun için ürettiği belirteci saklayın.",
    'Stop and remove the local server for this platform.': 'Bu platformun yerel sunucusunu durdurur ve kaldırır.',
    'Write deployment files for azure, cloudflare, cloudrun or fly.':
        'azure, cloudflare, cloudrun ya da fly için dağıtım dosyalarını yazar.',
    Options: 'Seçenekler',
    'Choose a platform image. Defaults to wasm.': 'Bir platform imajı seçin. Varsayılanı wasm.',
    'Address to listen on. Defaults to 127.0.0.1.': 'Dinlenecek adres. Varsayılanı 127.0.0.1.',
    'Local port.': 'Yerel port.',
    'Omit the named tools.': 'Adı verilen araçları dışarıda bırakın.',
    'Directory to create for deployment.': 'Dağıtım için oluşturulacak dizin.',
    'CPU count on Cloudflare.': "Cloudflare'daki CPU sayısı.",
    'A runner serves the image digest pinned by the crossbind that started or generated it. A build whose crossbind pins another digest stops with `toolchain mismatch: runner has <image>, build pins <image>`: after upgrading crossbind, `runner delete` and `runner start` again, or rerun `runner init` and redeploy. Images are compared by digest, so a runner pulled through a registry mirror serves builds that pin the release digest.':
        "Bir çalıştırıcı, onu başlatan ya da üreten crossbind'ın sabitlediği imaj digest'ini sunar. crossbind'ı başka bir digest sabitleyen bir derleme `toolchain mismatch: runner has <image>, build pins <image>` ile durur: crossbind'ı yükselttikten sonra `runner delete` ve `runner start` komutlarını yeniden çalıştırın ya da `runner init` komutunu yeniden çalıştırıp yeniden dağıtın. İmajlar digest ile karşılaştırılır, bu yüzden bir registry aynası üzerinden çekilen bir çalıştırıcı, sürüm digest'ini sabitleyen derlemelere hizmet eder.",
    Limits: 'Sınırlar',
    'A runner runs one step at a time; concurrent builds queue.':
        'Bir çalıştırıcı aynı anda bir adım çalıştırır; eşzamanlı derlemeler sıraya girer.',
    "A step's `make -jN` and `cmake --build -j N` run as many jobs as the runner has cores: the runner replaces the count the client computed for its own machine. On Cloud Run the container sees more cores than the service has (9 on 4 vCPU).":
        "Bir adımın `make -jN` ve `cmake --build -j N` komutları, çalıştırıcının çekirdek sayısı kadar iş çalıştırır: çalıştırıcı, istemcinin kendi makinesi için hesapladığı sayının yerine kendi sayısını koyar. Cloud Run'da container, hizmetin sahip olduğundan fazla çekirdek görür (4 vCPU'da 9).",
    "Its disk is a cache. When the platform starts the container fresh from its image, the next step uploads its inputs again. Cloud Run keeps that disk in memory, so it counts against the service's `--memory`.":
        "Diski bir önbellektir. Platform container'ı imajından sıfırdan başlattığında bir sonraki adım girdilerini yeniden yükler. Cloud Run bu diski bellekte tutar, bu yüzden disk hizmetin `--memory` sınırından düşer.",
    'Cloudflare Workers accept request bodies up to 100 MB on the Free and Pro plans, and Cloud Run 32 MiB per HTTP/1 request, so a large file travels in parts, which resume after a dropped connection. A runner deployed before parts existed (protocol 1) refuses such a file: the build stops naming it, and deploying the runner again with the current crossbind fixes it. Results are not limited.':
        "Cloudflare Workers, Free ve Pro planlarında en fazla 100 MB'lık istek gövdelerini, Cloud Run da HTTP/1 isteği başına 32 MiB kabul eder; bu yüzden büyük bir dosya parçalar hâlinde gider ve kopan bir bağlantıdan sonra kaldığı yerden devam eder. Parçalardan önce dağıtılmış bir çalıştırıcı (protokol 1) böyle bir dosyayı reddeder: derleme onu adlandırarak durur ve çalıştırıcıyı güncel crossbind ile yeniden dağıtmak sorunu çözer. Sonuçlar sınırlı değildir.",
    'A step answers at once, and heartbeats every 15 seconds while it waits behind another one or runs quietly, so proxies keep the response open.':
        "Bir adım hemen yanıt verir ve başka bir adımın arkasında beklerken ya da sessizce çalışırken her 15 saniyede bir sinyal (heartbeat) gönderir; böylece proxy'ler yanıtı açık tutar.",
    'A request that never reached the runner, such as one whose name lookup failed for a moment, goes again up to twice, a second and then two seconds later. Once a connection opened, a failure stops the build, since the step may have started.':
        'Çalıştırıcıya hiç ulaşmayan bir istek, örneğin ad çözümlemesi bir anlığına başarısız olan bir istek, bir saniye ve ardından iki saniye sonra olmak üzere en fazla iki kez yeniden gönderilir. Bir bağlantı açıldıktan sonra ise bir hata derlemeyi durdurur, çünkü adım başlamış olabilir.',
    'Cloudflare stops a container whose Durable Object is idle, and the work inside a container does not count as activity. The generated Worker therefore keeps both up with an alarm while a step streams, and lets the container sleep a minute after the last one. The first start after `wrangler deploy` can take minutes while the image spreads, so the first step may fail; the next one finds the runner up.':
        "Cloudflare, Durable Object'i boşta olan bir container'ı durdurur ve bir container'ın içindeki iş etkinlik sayılmaz. Bu yüzden üretilen Worker, bir adım akarken ikisini de bir alarmla ayakta tutar ve son adımdan bir dakika sonra container'ın uyumasına izin verir. `wrangler deploy` sonrasındaki ilk başlatma, imaj yayılırken dakikalar sürebilir, bu yüzden ilk adım başarısız olabilir; bir sonraki adım çalıştırıcıyı ayakta bulur.",
    "Rust archives built on an amd64 runner (Cloudflare, Fly, Cloud Run, Azure) differ in bytes from ones built on arm64 (Docker on an Apple-silicon Mac), because a crate's metadata hash includes the machine that compiled it. C and C++ outputs match byte for byte.":
        "amd64 bir çalıştırıcıda (Cloudflare, Fly, Cloud Run, Azure) derlenen Rust arşivleri, arm64'te (Apple silicon bir Mac'teki Docker) derlenenlerden bayt düzeyinde farklıdır, çünkü bir crate'in metadata hash'i onu derleyen makineyi içerir. C ve C++ çıktıları bayt bayt aynıdır.",
    'Protocol (v2)': 'Protokol (v2)',
    'Every route but `/v1/health` needs `authorization: Bearer <token>`.':
        '`/v1/health` dışındaki her rota `authorization: Bearer <token>` gerektirir.',
    '`GET /v1/health` answers `{ ok, protocol, role, image }`.':
        '`GET /v1/health`, `{ ok, protocol, role, image }` ile yanıt verir.',
    '`POST /v1/missing` takes `{ hashes }` and answers `{ missing }`, the hashes the runner lacks.':
        "`POST /v1/missing`, `{ hashes }` alır ve çalıştırıcıda bulunmayan hash'ler olan `{ missing }` ile yanıt verir.",
    '`POST /v1/blobs` takes JSON lines of `{ sha256, data }`, base64, and answers `{ stored }`, how many it stored.':
        '`POST /v1/blobs`, base64 olarak `{ sha256, data }` JSON satırları alır ve kaç tanesini sakladığını belirten `{ stored }` ile yanıt verir.',
    "`PUT /v1/blobs/<sha256>` takes one file's bytes, or, with `content-range: bytes <start>-<end>/<total>` and `x-crossbind-upload: <id>`, the next part of one (v2). It answers `{ stored }` once the file is whole, or at once for a file the runner holds; `202 { received }` after an earlier part; and `409 { received }` for a part that does not start where its upload stands.":
        '`PUT /v1/blobs/<sha256>` bir dosyanın baytlarını ya da `content-range: bytes <start>-<end>/<total>` ve `x-crossbind-upload: <id>` ile bir dosyanın sonraki parçasını (v2) alır. Dosya tamamlandığında ya da çalıştırıcıda zaten bulunan bir dosya için hemen `{ stored }`; daha önceki bir parçadan sonra `202 { received }`; yüklemenin kaldığı yerden başlamayan bir parça için de `409 { received }` ile yanıt verir.',
    "`GET /v1/blobs/<sha256>` answers the file's bytes.": '`GET /v1/blobs/<sha256>` dosyanın baytlarıyla yanıt verir.',
    '`POST /v1/exec` takes `{ role, image, rules, mounts, cwd, argv, env }`, where each mount lists its roots, output roots, manifest, folders and present store units. It answers JSON lines: `stdout`, `stderr`, `heartbeat`, `file` (outputs up to 8 MB inline), then `{ exit, outputs, removed }`.':
        "`POST /v1/exec`, her bağlamanın köklerini, çıktı köklerini, manifest'ini, klasörlerini ve mevcut depo birimlerini listelediği `{ role, image, rules, mounts, cwd, argv, env }` alır. JSON satırlarıyla yanıt verir: `stdout`, `stderr`, `heartbeat`, `file` (8 MB'a kadar çıktılar satır içinde), ardından `{ exit, outputs, removed }`.",
    'The server is `core/crossbind/src/runner/` and uses only Node.js built-ins, so the Node.js every crossbind image carries runs it.':
        "Sunucu `core/crossbind/src/runner/` içindedir ve yalnızca Node.js'in yerleşik modüllerini kullanır, bu yüzden onu her crossbind imajının taşıdığı Node.js çalıştırır.",
};
