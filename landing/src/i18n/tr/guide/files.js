// The guide's "Files" page (src/guide/pages/files.js) in Turkish, keyed by its English.
export default {
    'Where files live per runtime (OPFS, memory, the host disk) and how to open the files a user picks.':
        'Dosyaların her çalışma ortamında nerede durduğu (OPFS, bellek, host diski) ve kullanıcının seçtiği dosyaların nasıl açılacağı.',
    "C++ wants paths. What a path means depends on where the module runs: the real disk in Node.js, an origin-private store or memory in the browser, and the isolate's memory on the edge.":
        "C++ yol ister. Bir yolun ne anlama geldiği modülün nerede çalıştığına bağlıdır: Node.js'te gerçek disk, tarayıcıda origin'e özel bir depo ya da bellek, edge'de ise isolate'in belleği.",
    'The two browser roots': 'Tarayıcının iki kökü',
    'The Origin Private File System: files survive a reload. It needs `fs.opfs` on (the default in `mt` builds), the module in a worker, and a browser that supports it. An `st` build also needs [`-sJSPI`](/reference/bindings/cpp/#jspi).':
        "Origin Private File System: dosyalar sayfa yenilendikten sonra da kalır. `fs.opfs` seçeneğinin açık olması (`mt` derlemelerinde varsayılan), modülün bir worker'da çalışması ve onu destekleyen bir tarayıcı gerekir. Bir `st` derlemesi [`-sJSPI`](/reference/bindings/cpp/#jspi) bayrağını da ister.",
    "Memory: files last for the tab's session. Always there.":
        'Bellek: dosyalar sekmenin oturumu boyunca kalır. Her zaman vardır.',
    '`<app>` is `name` from `crossbind.config.js`. Browsers give OPFS its synchronous file access only in workers, so:':
        "`<app>`, `crossbind.config.js` içindeki `name` değeridir. Tarayıcılar OPFS'in eşzamanlı dosya erişimini yalnızca worker'larda verir, bu yüzden:",
    'OPFS requires useWorker: true': 'OPFS için useWorker: true gerekir',
    'Mounting `/opfs/...` on the page thread throws. Where the browser has no OPFS, blocks it, or lacks the JSPI an `st` build needs, the path falls back to `/memfs/` and the reason is logged: writes keep working but no longer persist.':
        '`/opfs/...` yolunu sayfa iş parçacığında bağlamak hata fırlatır. Tarayıcıda OPFS yoksa, engelliyse ya da bir `st` derlemesinin gerektirdiği JSPI yoksa yol `/memfs/` yoluna geri düşer ve nedeni günlüğe yazılır: yazmalar çalışmaya devam eder ama artık kalıcı olmaz.',
    'Module helpers': 'Modül yardımcıları',
    'The virtual filesystem: `mkdirTree`, `writeFile`, `readFile` and the rest.':
        'Sanal dosya sistemi: `mkdirTree`, `writeFile`, `readFile` ve diğerleri.',
    'Returns `/opfs` or `/memfs`, for the current configuration.':
        'Geçerli yapılandırmaya göre `/opfs` ya da `/memfs` döndürür.',
    'Checks a path, falling back when OPFS is unavailable.': 'Bir yolu denetler; OPFS kullanılamıyorsa geri düşer.',
    'Creates `<start>/<app>/automounted/<random>` and returns it.':
        '`<start>/<app>/automounted/<random>` oluşturur ve onu döndürür.',
    'Streams `File[]` into the filesystem and returns their paths.':
        '`File[]` dosyalarını dosya sistemine akıtır ve yollarını döndürür.',
    "A file's contents as a `Uint8Array`.": 'Bir dosyanın içeriği, `Uint8Array` olarak.',
    'A recursive listing as `[{ path, size }]`.': '`[{ path, size }]` biçiminde özyinelemeli bir liste.',
    'm.FS exists only after init': "m.FS yalnızca init'ten sonra vardır",
    'Use it after `initNative()` resolves, or in `onRuntimeInitialized`.':
        'Onu `initNative()` çözümlendikten sonra ya da `onRuntimeInitialized` içinde kullanın.',
    'Files the user picked': 'Kullanıcının seçtiği dosyalar',
    'A `File` from an `<input type=file>` has no path your C++ can open. `autoMountFiles` streams it in and returns paths that work, with no size limit beyond storage.':
        'Bir `<input type=file>` öğesinden gelen `File`, C++ kodunuzun açabileceği bir yola sahip değildir. `autoMountFiles` onu içeri akıtır ve çalışan yollar döndürür; depolama alanı dışında bir boyut sınırı yoktur.',
    "Pass a second argument to mount into a known folder instead of a random one: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.":
        "Rastgele bir klasör yerine bilinen bir klasöre bağlamak için ikinci bir argüman verin: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.",
    'Getting results back to JavaScript': "Sonuçları JavaScript'e geri almak",
    'C++ writes to a path; JavaScript reads the bytes back:': 'C++ bir yola yazar; JavaScript baytları geri okur:',
    'Per-runtime cheat sheet': 'Çalışma ortamına göre özet',
    "`/opfs` throws; `/memfs` lasts for the tab's session.":
        '`/opfs` hata fırlatır; `/memfs` sekmenin oturumu boyunca kalır.',
    "`/opfs` persists in `mt` builds and in `st` ones with `-sJSPI`, or falls back to `/memfs`; `/memfs` lasts for the tab's session.":
        '`/opfs`, `mt` derlemelerinde ve `-sJSPI` ile bağlanan `st` derlemelerinde kalıcıdır ya da `/memfs` yoluna geri düşer; `/memfs` sekmenin oturumu boyunca kalır.',
    '`m.FS` reads and writes the real disk; `/memfs` is a folder in memory. `fsync` on a file of the disk returns once the system has the data, without forcing it to disk.':
        '`m.FS` gerçek diski okur ve yazar; `/memfs` bellekteki bir klasördür. Diskteki bir dosyada `fsync`, sistem veriyi aldığında, onu diske yazmaya zorlamadan döner.',
    '`m.FS` lives in memory and is gone with the isolate; there is no `/opfs`.':
        '`m.FS` bellekte yaşar ve isolate ile birlikte gider; `/opfs` yoktur.',
    "C++ opens real files in the app's sandbox; there is no `m.FS`.":
        "C++ uygulamanın sandbox'ındaki gerçek dosyaları açar; `m.FS` yoktur.",
    Pitfalls: 'Tuzaklar',
    '**No worker, no OPFS.** Mounting `/opfs` on the page thread throws: keep the worker on (the browser default), or write under `/memfs/`.':
        "**Worker yoksa OPFS de yok.** `/opfs` yolunu sayfa iş parçacığında bağlamak hata fırlatır: worker'ı açık tutun (tarayıcıda varsayılan) ya da `/memfs/` altına yazın.",
    '**OPFS off.** An `/opfs/...` path throws too while OPFS is off, the default in `st` builds or with `fs: { opfs: false }`: `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`':
        '**OPFS kapalı.** OPFS kapalıyken, yani `st` derlemelerinde varsayılan olarak ya da `fs: { opfs: false }` ile, bir `/opfs/...` yolu da hata fırlatır: `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`',
    '**A path outside the app folder.** Writes to `/memfs/foo` work but sit outside `/memfs/<app>/`, which is cleaned up on terminate.':
        '**Uygulama klasörünün dışında bir yol.** `/memfs/foo` yoluna yazmak çalışır, ama sonlandırmada temizlenen `/memfs/<app>/` klasörünün dışında kalır.',
    '**Expecting OPFS to cross origins.** It does not: files written by one origin are invisible to another.':
        "**OPFS'in origin'ler arasında paylaşılmasını beklemek.** Paylaşılmaz: bir origin'in yazdığı dosyaları başka bir origin göremez.",
    Files: 'Dosyalar',
};
