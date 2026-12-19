// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Turkish, keyed by its English.
export default {
    'Customizing a build': 'Derlemeyi özelleştirmek',
    'Start with one command, then move repeatable choices into the project.':
        'Tek bir komutla başlayın, sonra tekrarlanan seçimleri projeye taşıyın.',
    'Start with one command, then move repeatable choices into the project. Look at the [configuration reference](/reference/config/crossbind-config/) for the complete set of settings.':
        'Tek bir komutla başlayın, sonra tekrarlanan seçimleri projeye taşıyın. Ayarların tamamı için [yapılandırma referansına](/reference/config/crossbind-config/) bakın.',
    'Select one build': 'Tek bir derleme seçin',
    'For a setting that varies with the target, write a function. Return the whole list for that target. A compiler can reuse an object across outputs, so select by platform or build type in `compileFlags`.':
        'Hedefe göre değişen bir ayar için bir fonksiyon yazın. O hedef için listenin tamamını döndürün. Derleyici bir nesne dosyasını birden çok çıktıda yeniden kullanabilir; bu yüzden `compileFlags` içinde platforma ya da derleme türüne göre seçin.',
    'Choose dependencies': 'Bağımlılıkları seçin',
    'Install a library with `crossbind add`. To choose a dependency per platform, make `extensions` a function of `{ platform }`. Use `without` to leave out a named extension brought in by another package.':
        'Bir kütüphaneyi `crossbind add` ile kurun. Bağımlılığı platforma göre seçmek için `extensions` değerini `{ platform }` alan bir fonksiyon yapın. Başka bir paketin getirdiği bir uzantıyı adıyla dışarıda bırakmak için `without` kullanın.',
    'Change a recipe': 'Bir tarifi değiştirin',
    'Set [overrides](/reference/config/overrides/) to patch one library in this project. Rebuild after changing the recipe. Use `crossbind clean-deps` to discard locally rebuilt dependencies when you return to the published archives.':
        'Bu projede tek bir kütüphaneye yama yapmak için [geçersiz kılmaları](/reference/config/overrides/) ayarlayın. Tarifi değiştirdikten sonra yeniden derleyin. Yayınlanmış arşivlere döndüğünüzde, yerelde yeniden derlenmiş bağımlılıkları atmak için `crossbind clean-deps` kullanın.',
    'Keep the settings separate': 'Ayarları birbirinden ayrı tutun',
    'Use `outDir` for files and `output` for the kind of build. Put C++ options on [cpp()](/reference/extension-options/cpp/), bundler arguments after `--` and runtime options in [initNative](/reference/js/init-native/).':
        'Dosyaların konumu için `outDir`, derlemenin türü için `output` kullanın. C++ seçeneklerini [cpp()](/reference/extension-options/cpp/) çağrısına, paketleyici argümanlarını `--` sonrasına, çalışma zamanı seçeneklerini de [initNative](/reference/js/init-native/) içine yazın.',
};
