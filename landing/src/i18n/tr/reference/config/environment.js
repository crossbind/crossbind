// The reference's "Environment variables" page (src/reference/pages/config/environment.js) in Turkish, keyed by its English.
export default {
    'Environment variables': 'Ortam değişkenleri',
    'The environment variables crossbind reads, at build time and in the app.':
        "crossbind'ın derleme zamanında ve uygulamada okuduğu ortam değişkenleri.",
    'The environment variables crossbind and the apps it builds read.':
        "crossbind'ın ve derlediği uygulamaların okuduğu ortam değişkenleri.",
    'Opens this page instead of `crossbind://app/`, in a debug build only; the Vite plugin sets it to the dev server.':
        'Yalnızca bir debug derlemesinde, `crossbind://app/` yerine bu sayfayı açar; Vite eklentisi onu geliştirme sunucusuna ayarlar.',
    "In a debug build on an iPhone or iPad, the dev server's address and port, as `192.168.1.6:5173` or `[2001:db8::5]:5173`: the app listens on the device's `localhost` at the port of `CROSSBIND_APP_URL` and carries every connection there to it. `crossbind app dev -p ios -a device` sets it, and `CROSSBIND_APP_URL` to `http://localhost:<port>/`.":
        "Bir iPhone ya da iPad'deki debug derlemesinde geliştirme sunucusunun adresi ve portu, örneğin `192.168.1.6:5173` ya da `[2001:db8::5]:5173`: uygulama cihazın `localhost` adresinde `CROSSBIND_APP_URL` portunu dinler ve oradaki her bağlantıyı bu adrese taşır. Onu `crossbind app dev -p ios -a device` ayarlar; `CROSSBIND_APP_URL` değerini de `http://localhost:<port>/` yapar.",
    "Writes the page's console and uncaught errors to the app's output; on during development. A Windows app has no console of its own, so it writes only to an output that is redirected, as a development session's is. With it, an app that cannot start says why in its output alone, without a message box.":
        'Sayfanın konsolunu ve yakalanmamış hatalarını uygulamanın çıktısına yazar; geliştirme sırasında açıktır. Bir Windows uygulamasının kendi konsolu yoktur, bu yüzden yalnızca bir geliştirme oturumununki gibi yönlendirilmiş bir çıktıya yazar. Bu açıkken başlayamayan bir uygulama nedenini bir mesaj kutusu olmadan, yalnızca çıktısında söyler.',
    "An Android app takes them as its activity's string extras (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) and writes to logcat, under the tag `Crossbind`: the URL only on `localhost`, and the console only in a debuggable app.":
        "Bir Android uygulaması bunları aktivitesinin string extra'ları olarak alır (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) ve logcat'e `Crossbind` etiketiyle yazar: URL yalnızca `localhost` üzerinde, konsol da yalnızca hata ayıklanabilir bir uygulamada.",
};
