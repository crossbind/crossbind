// The godot extension's page, its README (extensions/godot/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    godot: 'godot',
    "A Godot project's app, with its C++ as a GDExtension: Godot's editor exports it with the project's export preset, and crossbind hands it to its installers and stores.":
        'O app de um projeto Godot, com o C++ dele como GDExtension: o editor do Godot o exporta com o preset de exportação do projeto, e o crossbind o entrega aos instaladores e às lojas dele.',
    npm: 'npm',
    Source: 'Código-fonte',
    Install: 'Instalação',
    "After each install it puts a `.gdignore` in `node_modules`, so that Godot's editor, opened before the first build, does not import the packages' files or load a GDExtension it finds there. A build writes it too.":
        'Depois de cada instalação, ele coloca um `.gdignore` em `node_modules`, para que o editor do Godot, aberto antes da primeira compilação, não importe os arquivos dos pacotes nem carregue uma GDExtension que encontre lá. Uma compilação também o escreve.',
    Use: 'Uso',
    "The build exports with Godot's editor of this machine, of the project's Godot version and with its export templates: the one `crossbind config set GODOT /path/to/Godot.app` names, else `godot` on the PATH, else `/Applications/Godot.app`. It exports with the platform's only export preset; `godot({ presets: { macos: 'Name' } })` names one where there are more. Where nothing changed, nothing is exported again.":
        "A compilação exporta com o editor do Godot desta máquina, na versão do Godot do projeto e com os modelos de exportação dela: o que `crossbind config set GODOT /path/to/Godot.app` indica, senão `godot` no PATH, senão `/Applications/Godot.app`. Ela exporta com o único preset de exportação da plataforma; `godot({ presets: { macos: 'Name' } })` indica um onde há mais. Onde nada mudou, nada é exportado de novo.",
    "`npx crossbind godot open -p android` installs the last build on the connected phone or headset, opens it and shows its log until the game ends. Ctrl+C ends the game too.":
        "`npx crossbind godot open -p android` instala a última compilação no celular ou headset conectado, abre-a e mostra o log até o jogo terminar. Ctrl+C também encerra o jogo.",
    "Before it exports, the build writes the project's `addons/crossbind`: crossbind's plugin and, for a game with C++, its libraries in `bin/`, which a `.gitignore` there keeps out of git. What crossbind sets over the preset, a build number and what a store asks of the app, the plugin gives Godot: commit its files and enable crossbind in Godot's Project > Project Settings > Plugins. Godot's editor turns off an enabled plugin that a clone lacks.":
        'Antes de exportar, a compilação escreve a pasta `addons/crossbind` do projeto: o plugin do crossbind e, para um jogo com C++, as bibliotecas dele em `bin/`, que um `.gitignore` ali mantém fora do git. O que o crossbind define sobre o preset, um número de compilação e o que uma loja pede ao app, o plugin passa ao Godot: inclua os arquivos dele no repositório e ative o crossbind em Project > Project Settings > Plugins do Godot. O editor do Godot desativa um plugin ativado que falta em um clone.',
    'C++': 'C++',
    "The project's C++ in `src/native`, or the folders `nativeDir` names, becomes a GDExtension, with godot-cpp of this package and the crossbind packages the project depends on. crossbind's entry calls the project's two functions at each level from `SCENE` up:":
        'O C++ do projeto em `src/native`, ou nas pastas que `nativeDir` indica, vira uma GDExtension, com o godot-cpp deste pacote e os pacotes do crossbind dos quais o projeto depende. O ponto de entrada do crossbind chama as duas funções do projeto em cada nível a partir de `SCENE`:',
    "`godot({ buildProfile: 'profile.json' })` compiles only the engine classes the project's C++ uses, with those they need, instead of all of them. The path is from the project's folder, and the file names the classes:":
        "`godot({ buildProfile: 'profile.json' })` compila só as classes do motor que o C++ do projeto usa, com as que elas precisam, em vez de todas. O caminho parte da pasta do projeto, e o arquivo lista as classes:",
    "A Mac build compiles with this machine's CMake and Xcode, and godot-cpp generates its bindings with Python 3.4 or later. The project's Godot is 4.3 or later. While Godot's editor is open, a debug build reloads the library in it.":
        'A compilação para Mac usa o CMake e o Xcode desta máquina, e o godot-cpp gera os bindings dele com Python 3.4 ou posterior. O projeto é para o Godot 4.3 ou posterior. Enquanto o editor do Godot está aberto, uma compilação de depuração recarrega a biblioteca nele.',
    Platforms: 'Plataformas',
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        'Consulte as [opções de exportação do Godot](/reference/config/crossbind-config/#godot).',
};
