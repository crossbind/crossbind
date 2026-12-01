// The dialog extension's page, its README (extensions/dialog/README.md), in Turkish, keyed by its English.
export default {
    dialog: 'dialog',
    'Open and message dialogs everywhere, save dialogs on the desktop.':
        'Her yerde açma ve mesaj diyalogları, masaüstünde kaydetme diyalogları.',
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    "`dialog.open` and `dialog.save` resolve with what the user picked, or `null` when they cancel; `dialog.message` with the index of the button clicked. A file a dialog picked is one the page's `shell` functions may reach during this run. One dialog shows at a time, and another rejects while it does, but one asked while a message dialog whose call was cancelled is still closing waits for it, then shows.":
        '`dialog.open` ve `dialog.save` kullanıcının seçtiğiyle, kullanıcı iptal ederse `null` ile çözümlenir; `dialog.message` ise tıklanan düğmenin indeksiyle. Bir diyalogla seçilen dosyaya, sayfanın `shell` fonksiyonları bu çalışma süresince ulaşabilir. Bir seferde tek bir diyalog gösterilir ve o gösterilirken istenen bir başkası reddedilir; ama çağrısı iptal edilmiş bir mesaj diyaloğu daha kapanırken istenen diyalog onu bekler, sonra gösterilir.',
    Platforms: 'Platformlar',
    '`dialog.open` and `dialog.message` on macOS, Linux, Windows, iOS and Android; `dialog.save` on macOS, Linux and Windows.':
        "`dialog.open` ve `dialog.message` macOS, Linux, Windows, iOS ve Android'de; `dialog.save` macOS, Linux ve Windows'ta.",
    "On a phone, `dialog.open` shows the system's document picker, without a title, and gives copies of the picked files in a temporary folder the system may empty. With `directory: true` an iOS app gets the folder itself, which it reaches while it runs; Android picks files only. Android filters by type where it knows an extension's type, and offers any file otherwise. A phone saves the page's files as downloads: the export sheet on iOS, the save picker on Android.":
        "Telefonda `dialog.open` sistemin belge seçicisini başlıksız gösterir ve seçilen dosyaların kopyalarını, sistemin boşaltabileceği geçici bir klasörde verir. `directory: true` ile bir iOS uygulaması klasörün kendisini alır ve çalıştığı sürece ona ulaşır; Android yalnızca dosya seçer. Android, bir dosya uzantısının türünü bildiği yerde türe göre süzer, bilmediğinde her dosyayı sunar. Telefon, sayfanın dosyalarını indirme olarak kaydeder: iOS'ta dışa aktarma sayfasıyla, Android'de kaydetme seçicisiyle.",
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "It holds the role `dialog`. An extension with `replaces: 'dialog'` takes it; `app: { without: ['dialog'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`dialog` rolünü üstlenir. `replaces: 'dialog'` taşıyan bir uzantı bu rolü alır; `crossbind.config.js` içindeki `app: { without: ['dialog'] }` onu dışarıda bırakır. Nasıl yapılacağını [rehber](/guide/extensions/#replace), bir yerine geçenin neye yanıt verdiğini de [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) gösterir.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has every option.':
        'Tüm seçenekler [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) içinde.',
};
