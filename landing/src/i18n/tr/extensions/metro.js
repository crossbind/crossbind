// The metro extension's page, its README (extensions/metro/README.md), in Turkish, keyed by its English.
export default {
    metro: 'metro',
    "`crossbind(config)` around Metro's config, for React Native and Expo apps and Expo's web.":
        "React Native ve Expo uygulamaları ile Expo'nun web'i için Metro'nun yapılandırmasını saran `crossbind(config)`.",
    npm: 'npm',
    Source: 'Kaynak',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind onu bağımlılık olarak içerir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    '`crossbind(config)` gives Metro a Promise of the config, which Metro and Expo wait for, so it wraps the others: a wrapper that adds to the config, as one for styles does, goes inside it.':
        "`crossbind(config)`, Metro'ya yapılandırmanın bir Promise'ini verir; Metro ve Expo onu bekler, bu yüzden diğerlerini sarar: yapılandırmaya ekleme yapan bir sarmalayıcı, örneğin stiller için olanı, onun içine girer.",
    "Expo's web": "Expo'nun web'i",
    "`expo start --web` and `expo export --platform web` run as they are. In an app with `react-native-web`, the config stages the web build's dependencies before Metro starts, the dev server serves the glue the page asks for, and an export puts `crossbind.js` and `crossbind.wasm` beside the page.":
        '`expo start --web` ve `expo export --platform web` olduğu gibi çalışır. `react-native-web` kullanan bir uygulamada yapılandırma, web derlemesinin bağımlılıklarını Metro başlamadan hazırlar; geliştirme sunucusu sayfanın istediği yapıştırıcı kodu sunar, bir dışa aktarma da `crossbind.js` ve `crossbind.wasm` dosyalarını sayfanın yanına koyar.',
    Replace: 'Değiştirmek',
    'An extension named `metro` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '`crossbind.config.js` dosyasının listelediği, kendi entegrasyonu olan `metro` adlı bir uzantı onun yerini alır.',
};
