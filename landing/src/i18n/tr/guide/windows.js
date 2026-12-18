// The guide's "Windows" page (src/guide/pages/windows.js) in Turkish, keyed by its English.
export default {
    'App windows': 'Uygulama pencereleri',
    "Size an app's first window, open more windows of its pages, and draw a window without a frame, from crossbind.config.js and the page.":
        'Bir uygulamanın ilk penceresini boyutlandırın, sayfalarının başka pencerelerini açın ve çerçevesiz bir pencere çizin; crossbind.config.js dosyasından ve sayfadan.',
    "An app opens with one window, which `app({ window })` sizes. A desktop page opens more, each with one of the app's own pages, through `windows` in `@crossbind/extension-app/page`, and a window without a frame draws its own title bar.":
        'Bir uygulama, `app({ window })` ile boyutlandırılan tek bir pencereyle açılır. Bir masaüstü sayfası, `@crossbind/extension-app/page` içindeki `windows` üzerinden, her biri uygulamanın kendi sayfalarından birini gösteren başka pencereler açar; çerçevesiz bir pencere de kendi başlık çubuğunu çizer.',
    'The first window': 'İlk pencere',
    "`app({ name })` is the window's title, and `app({ window })` sizes it and colors what shows before the page paints:":
        '`app({ name })` pencerenin başlığıdır; `app({ window })` ise onu boyutlandırır ve sayfa çizilmeden önce görünen alanı renklendirir:',
    "Every option is in [The window](/reference/app/window/#the-window): the limits, `titleBar: 'hidden'` for a toolbar of your own under a macOS title bar, and full screen, which a page asks for with `element.requestFullscreen()`, as in a browser.":
        "Her seçenek [Pencere](/reference/app/window/#the-window) bölümünde: sınırlar, bir macOS başlık çubuğunun altında kendi araç çubuğunuz için `titleBar: 'hidden'` ve bir sayfanın, tarayıcıdaki gibi `element.requestFullscreen()` ile istediği tam ekran.",
    'More windows': 'Başka pencereler',
    "A desktop page opens a window of another of the app's pages with `windows.open`, and hears of it closing as the event `window-closed`:":
        'Bir masaüstü sayfası, uygulamanın başka bir sayfasının penceresini `windows.open` ile açar ve kapandığını `window-closed` olayı olarak duyar:',
    "Opening a `name` again brings its window to the front. `open()` resolves with the window's `id`, which `windows.set()`, `close()` and `focus()` take to change it, and with `ignored`, the options its platform went without. Each window's page reaches the app's one module; the pages talk to each other as pages of one origin do. Every option and function: [Windows](/reference/app/window/#windows).":
        'Aynı `name` değerini yeniden açmak, penceresini öne getirir. `open()`, pencereyi değiştirmek için `windows.set()`, `close()` ve `focus()` fonksiyonlarının aldığı pencere `id` değeriyle ve platformunun yok saydığı seçenekleri içeren `ignored` ile çözülür. Her pencerenin sayfası uygulamanın tek modülüne ulaşır; sayfalar birbirleriyle aynı kaynağın sayfaları gibi konuşur. Her seçenek ve fonksiyon: [Pencereler](/reference/app/window/#windows).',
    'A window without a frame': 'Çerçevesiz bir pencere',
    '`frame: false` opens a window without its title bar and buttons. Its page draws its own, and its user drags the window by an element of `data-crossbind-drag`, where a double click maximizes or restores it, as on a title bar:':
        '`frame: false`, başlık çubuğu ve düğmeleri olmayan bir pencere açar. Sayfası kendi çubuğunu çizer ve kullanıcısı pencereyi `data-crossbind-drag` özniteliği taşıyan bir öğeden sürükler; orada çift tıklama, bir başlık çubuğunda olduğu gibi pencereyi büyütür ya da eski boyutuna getirir:',
    'A button, a link or a field in the bar takes its own presses, and an element of `data-crossbind-drag="false"` keeps its part from dragging.':
        'Çubuktaki bir düğme, bağlantı ya da alan kendi tıklamalarını alır; `data-crossbind-drag="false"` taşıyan bir öğe de kendi bölümünün sürüklemesini engeller.',
    'On iPad, iPhone and Android': "iPad, iPhone ve Android'de",
    "iOS sizes, places and closes an app's windows itself. An iPad page opens more windows where `app({ ios: { multipleWindows } })` lets it ([iOS](/reference/app/ios-and-android/#ios)); an iPhone shows one window of an app, and an Android app its activity's one, so `windows.open()` rejects there. What each function does on iOS: [Windows](/reference/app/window/#windows).":
        "iOS bir uygulamanın pencerelerini kendisi boyutlandırır, yerleştirir ve kapatır. Bir iPad sayfası, `app({ ios: { multipleWindows } })` izin verdiğinde başka pencereler açar ([iOS](/reference/app/ios-and-android/#ios)); bir iPhone bir uygulamanın tek penceresini, bir Android uygulaması da aktivitesinin tek penceresini gösterir, bu yüzden `windows.open()` orada reddedilir. Her fonksiyonun iOS'ta ne yaptığı: [Pencereler](/reference/app/window/#windows).",
    Windows: 'Windows',
};
