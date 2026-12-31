// The guide's "App languages" page (src/guide/pages/app-languages.js) in Turkish, keyed by its English.
export default {
    'App languages': 'Uygulama dilleri',
    "Show a crossbind app in its user's language, and let them choose another in the app.":
        'Bir crossbind uygulamasını kullanıcısının dilinde gösterin ve uygulamada başka bir dil seçmesine izin verin.',
    "List the languages your page has. The app opens in the one its user's system prefers, and your page can offer the others.":
        'Sayfanızın dillerini listeleyin. Uygulama, kullanıcısının sisteminin tercih ettiği dilde açılır; sayfanız öbürlerini de sunabilir.',
    'List the languages': 'Dilleri listeleme',
    "Add `languages` to `app()`, the default first. Give each device's reason in every one of them.":
        '`app()` içine, varsayılan dil başta olacak şekilde `languages` ekleyin. Her cihazın gerekçesini bu dillerin hepsinde verin.',
    "The system now lists these languages for your app, and shows its own dialogs and a macOS app's menus in the one in use.":
        'Sistem artık uygulamanız için bu dilleri listeler; kendi diyaloglarını ve bir macOS uygulamasının menülerini kullanılan dilde gösterir.',
    'Show the page in it': 'Sayfayı o dilde gösterme',
    "`language.read()` answers the language to show. Your page's words are your own: load them with any i18n library, or from a file for each language.":
        '`language.read()` gösterilecek dili verir. Sayfanızın metinleri sizindir: onları herhangi bir i18n kütüphanesiyle ya da her dil için bir dosyadan yükleyin.',
    "The event `active` comes as the app returns to the front, where its user may have changed the language in the system's settings meanwhile.":
        '`active` olayı, uygulama öne döndüğünde gelir; kullanıcısı bu arada dili sistemin ayarlarında değiştirmiş olabilir.',
    'Let the user choose': 'Kullanıcının seçmesine izin verme',
    '`language.choose()` keeps a language for this app, and `null` follows the system again. It answers as `read()` does, so the page changes at once.':
        '`language.choose()` bu uygulama için bir dili saklar; `null` ile uygulama yeniden sistemi izler. `read()` ile aynı yanıtı verir, böylece sayfa hemen değişir.',
    "On iOS, macOS and Android 13 or later the choice is the system's own setting for the app, so the app and the system's settings always agree. Android 12, Windows and Linux have no such setting, and the app keeps the choice itself.":
        "iOS, macOS ve Android 13 veya üstünde seçim, sistemin uygulamaya özel kendi ayarıdır; bu yüzden uygulama ile sistemin ayarları hep aynı dili gösterir. Android 12, Windows ve Linux'ta böyle bir ayar yoktur, seçimi uygulama kendisi saklar.",
    "What the system draws, such as a macOS app's menus, takes the new language when the app next starts. See [the functions](/reference/js/app/#language) and [the settings](/reference/app/window/#settings).":
        'Bir macOS uygulamasının menüleri gibi sistemin çizdikleri, yeni dile uygulama bir sonraki açılışında geçer. Bkz. [fonksiyonlar](/reference/js/app/#language) ve [ayarlar](/reference/app/window/#settings).',
    'Right-to-left languages': 'Sağdan sola yazılan diller',
    'Set `dir="rtl"` on the page for Arabic, Hebrew or Persian, and write your styles with logical properties, such as `margin-inline-start`.':
        'Arapça, İbranice ya da Farsça için sayfaya `dir="rtl"` verin ve stillerinizi `margin-inline-start` gibi mantıksal özelliklerle yazın.',
};
