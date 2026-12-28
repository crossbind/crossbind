// The godot extension's page, its README (extensions/godot/README.md), in Turkish, keyed by its English.
export default {
    godot: 'godot',
    "A Godot project's app, with its C++ as a GDExtension: Godot's editor exports it with the project's export preset, and crossbind hands it to its installers and stores.":
        "Bir Godot projesinin uygulaması ve GDExtension olarak C++'ı: Godot'nun editörü uygulamayı projenin dışa aktarma ön ayarıyla dışa aktarır, crossbind da onu yükleyicilerine ve mağazalarına verir.",
    npm: 'npm',
    Source: 'Kaynak',
    Install: 'Kurulum',
    "After each install it puts a `.gdignore` in `node_modules`, so that Godot's editor, opened before the first build, does not import the packages' files or load a GDExtension it finds there. A build writes it too.":
        "Her kurulumdan sonra `node_modules` içine bir `.gdignore` koyar; böylece ilk derlemeden önce açılan Godot editörü paketlerin dosyalarını içe aktarmaz ve orada bulduğu bir GDExtension'ı yüklemez. Bir derleme de onu yazar.",
    Use: 'Kullanım',
    "The build exports with Godot's editor of this machine, of the project's Godot version and with its export templates: the one `crossbind config set GODOT /path/to/Godot.app` names, else `godot` on the PATH, else `/Applications/Godot.app`. It exports with the platform's only export preset; `godot({ presets: { macos: 'Name' } })` names one where there are more. Where nothing changed, nothing is exported again.":
        "Derleme, bu makinedeki Godot editörüyle, projenin Godot sürümüyle ve o sürümün dışa aktarma şablonlarıyla dışa aktarır: editör, `crossbind config set GODOT /path/to/Godot.app` komutunun adlandırdığıdır; yoksa PATH'teki `godot`, o da yoksa `/Applications/Godot.app`. Platformun tek dışa aktarma ön ayarıyla dışa aktarır; birden fazla varsa `godot({ presets: { macos: 'Name' } })` birini adlandırır. Hiçbir şey değişmediyse hiçbir şey yeniden dışa aktarılmaz.",
    "`npx crossbind godot open -p android` installs the last build on the connected phone or headset, opens it and shows its log until the game ends. Ctrl+C ends the game too.":
        "`npx crossbind godot open -p android` son derlemeyi bağlı telefona veya gözlüğe kurar, açar ve oyun kapanana kadar günlüğünü gösterir. Ctrl+C oyunu da kapatır.",
    "Before it exports, the build writes the project's `addons/crossbind`: crossbind's plugin and, for a game with C++, its libraries in `bin/`, which a `.gitignore` there keeps out of git. What crossbind sets over the preset, a build number and what a store asks of the app, the plugin gives Godot: commit its files and enable crossbind in Godot's Project > Project Settings > Plugins. Godot's editor turns off an enabled plugin that a clone lacks.":
        "Derleme, dışa aktarmadan önce projenin `addons/crossbind` klasörünü yazar: crossbind'ın eklentisini ve C++ içeren bir oyunda `bin/` içindeki kütüphanelerini; oradaki bir `.gitignore` bunları git'in dışında tutar. crossbind'ın ön ayarın üzerine koyduklarını, yani bir derleme numarasını ve bir mağazanın uygulamadan istediklerini Godot'ya eklenti verir: eklentinin dosyalarını commit edin ve crossbind'ı Godot'nun Project > Project Settings > Plugins bölümünde etkinleştirin. Godot'nun editörü, bir klonda bulunmayan etkin bir eklentiyi kapatır.",
    'C++': 'C++',
    "The project's C++ in `src/native`, or the folders `nativeDir` names, becomes a GDExtension, with godot-cpp of this package and the crossbind packages the project depends on. crossbind's entry calls the project's two functions at each level from `SCENE` up:":
        "Projenin `src/native` klasöründeki ya da `nativeDir` değerinin adlandırdığı klasörlerdeki C++'ı, bu paketteki godot-cpp ve projenin bağımlı olduğu crossbind paketleriyle birlikte bir GDExtension olur. crossbind'ın giriş noktası, projenin iki fonksiyonunu `SCENE` düzeyinden başlayarak her düzeyde çağırır:",
    "`godot({ buildProfile: 'profile.json' })` compiles only the engine classes the project's C++ uses, with those they need, instead of all of them. The path is from the project's folder, and the file names the classes:":
        "`godot({ buildProfile: 'profile.json' })`, motorun bütün sınıfları yerine yalnızca projenin C++ kodunun kullandıklarını ve onların ihtiyaç duyduklarını derler. Yol, proje klasöründen başlar; dosya da sınıfların adlarını verir:",
    "A Mac build compiles with this machine's CMake and Xcode, and godot-cpp generates its bindings with Python 3.4 or later. The project's Godot is 4.3 or later. While Godot's editor is open, a debug build reloads the library in it.":
        "Mac derlemesi bu makinedeki CMake ve Xcode'u kullanır; godot-cpp binding'lerini Python 3.4 ya da sonrasıyla üretir. Projenin Godot sürümü 4.3 ya da sonrasıdır. Godot'nun editörü açıkken bir debug derlemesi kütüphaneyi editörde yeniden yükler.",
    Platforms: 'Platformlar',
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        '[Godot dışa aktarma seçeneklerine](/reference/config/crossbind-config/#godot) bakın.',
};
