// The google-play extension's page, its README (extensions/google-play/README.md), in Turkish, keyed by its English.
export default {
    'google-play': 'google-play',
    "Sends an Android bundle to a Google Play testing track, puts what the testers have out on production, at a staged rollout's share, and sends the app's listing alone.":
        "Bir Android bundle'ını bir Google Play test kanalına gönderir, test kullanıcılarındaki sürümü aşamalı kullanıma sunmanın payıyla üretim kanalına çıkarır ve uygulamanın mağaza sayfasını tek başına gönderir.",
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    "An upload builds the Android app with the next versionCode Google Play takes and puts its bundle out to the testers of a testing track: `internal` unless `--track` names another. `crossbind app upload -p android` with no store name uses it. A release puts the newest release the testing tracks have out on production, with no build, and `--rollout` gives it to a percent of the users first. The listing in `store/google-play`, its texts, images and settings, goes with a release, or alone with `crossbind app store google-play --send`; an upload sends the release's notes.":
        "Bir yükleme, Android uygulamasını Google Play'in kabul ettiği bir sonraki versionCode ile derler ve bundle'ını bir test kanalının test kullanıcılarına verir: `--track` başka birini adlandırmadıkça `internal`. Mağaza adı verilmeyen `crossbind app upload -p android` de onu kullanır. Bir yayın, derleme yapmadan test kanallarındaki en yeni sürümü üretim kanalına çıkarır; `--rollout` onu önce kullanıcıların bir yüzdesine verir. `store/google-play` içindeki mağaza sayfası, yani metinleri, görselleri ve ayarları, bir yayınla ya da `crossbind app store google-play --send` ile tek başına gider; bir yükleme sürümün notlarını gönderir.",
    Platforms: 'Platformlar',
    'An Android app.': 'Bir Android uygulaması.',
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "An extension named `google-play` with a publisher takes its place, and `app: { without: ['google-play'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Yayıncısı (publisher) olan `google-play` adlı bir uzantı onun yerini alır; `crossbind.config.js` içindeki `app: { without: ['google-play'] }` ise onu dışarıda bırakır. Böyle bir uzantının ne verdiğini [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) anlatır.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) has what it needs before the build, and how it asks for what is missing.':
        'Derlemeden önce neye ihtiyaç duyduğu ve eksik olanı nasıl sorduğu [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) içinde.',
};
