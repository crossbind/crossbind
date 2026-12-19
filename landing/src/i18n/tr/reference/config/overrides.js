// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Turkish, keyed by its English.
export default {
    'Changing a build': 'Bir derlemeyi değiştirmek',
    'Use a command option for a single build, a project setting for a repeatable choice and a library override for a dependency.':
        'Tek bir derleme için bir komut seçeneği, tekrarlanan bir seçim için bir proje ayarı, bir bağımlılık için de bir kütüphane geçersiz kılması kullanın.',
    'Select targets': 'Hedefleri seçin',
    'Measure performance with `-b release`. Debug builds use `-O0` and skip optimization. Explicit selections must have a job to run. A default list can cover several platforms and outputs. See [configuration](/reference/config/crossbind-config/#target).':
        'Performansı `-b release` ile ölçün. Debug derlemeleri `-O0` kullanır ve optimizasyonu atlar. Açıkça yaptığınız bir seçim, çalıştırılacak en az bir iş içermelidir. Varsayılan bir liste birkaç platformu ve çıktıyı kapsayabilir. Bkz. [yapılandırma](/reference/config/crossbind-config/#target).',
    'Choose flags per target': 'Hedefe göre bayrak seçin',
    'Change a dependency': 'Bir bağımlılığı değiştirin',
    'Each key of `overrides` names an extension. Write the field directly under that key, even for a [recipe](/reference/config/crossbind-build/) field. A function receives the original value in `own` together with the recipe context.':
        '`overrides` içindeki her anahtar bir uzantıyı adlandırır. Alanı, bir [tarif](/reference/config/crossbind-build/) alanı olsa bile doğrudan o anahtarın altına yazın. Bir fonksiyon özgün değeri, tarif bağlamıyla birlikte `own` içinde alır.',
    'Changing a recipe, version, native folder, archive type or dependencies requests a source build. Relative override paths start in the project. Relative paths from the original recipe stay relative to its package.':
        'Bir tarifi, sürümü, native klasörü, arşiv türünü ya da bağımlılıkları değiştirmek kaynaktan bir derleme ister. Geçersiz kılmalardaki göreli yollar projede başlar. Özgün tariften gelen göreli yollar onun paketine göreli kalır.',
    Defaults: 'Varsayılanlar',
    'Omit a setting to keep the extension’s default. In a function setting, return `null` to leave the target unchanged. Use [crossbind config](/reference/cli/config/) to set the runner for this machine.':
        'Uzantının varsayılanını korumak için ayarı yazmayın. Fonksiyon olan bir ayarda, hedefi değiştirmeden bırakmak için `null` döndürün. Bu makinenin çalıştırıcısını belirlemek için [crossbind config](/reference/cli/config/) kullanın.',
    Source: 'Kaynak',
};
