// The reference's "Descriptor and roles" page (src/reference/pages/extension-api/descriptor.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Extension descriptors': 'Descritores de extensão',
    'Import the package root in the build config and call its default export.':
        'Importe a raiz do pacote na configuração de compilação e chame a exportação padrão dele.',
    'Import the package root in the build config and call its default export. The returned descriptor states what this extension supplies and which extensions it needs.':
        'Importe a raiz do pacote na configuração de compilação e chame a exportação padrão dele. O descritor retornado indica o que esta extensão fornece e de quais extensões ela precisa.',
    'A native app part': 'Uma parte nativa do app',
    'Stable extension name used in diagnostics, `without` and extension commands.':
        'Nome estável da extensão, usado nos diagnósticos, em `without` e nos comandos da extensão.',
    'Absolute package folder for the extension’s files.': 'Pasta absoluta do pacote para os arquivos da extensão.',
    'Other extensions this one brings. Declare the packages it imports as dependencies.':
        'Outras extensões que esta traz. Declare como dependências os pacotes que ela importa.',
    'Platforms where the extension works.': 'Plataformas em que a extensão funciona.',
    'Options received from the project.': 'Opções recebidas do projeto.',
    'Contributions to a channel opened by another extension. An app opens `app:part`.':
        'Contribuições a um canal que outra extensão abre. Um app abre `app:part`.',
    '`contract` names the version of this API the extension is written for. This crossbind takes versions `13` to `15`. Name the oldest one that has everything the extension uses, so it builds with as many crossbind versions as it can.':
        '`contract` indica a versão desta API para a qual a extensão foi escrita. Este crossbind aceita as versões de `13` a `15`. Indique a mais antiga que tenha tudo o que a extensão usa, para que ela compile com o maior número possível de versões do crossbind.',
    'The oldest version this crossbind takes.': 'A versão mais antiga que este crossbind aceita.',
    'Adds `usePage()` and `nativePart()` to the [native code](/reference/extension-api/native/), `assets`, `hybridManifests` and `window.hybrid` to the [Android part](/reference/extension-api/mobile/), `inStore` to [a part](/reference/extension-api/descriptor/#parts) and `output()` to [a command](/reference/extension-api/publishers/#commands).':
        'Adiciona `usePage()` e `nativePart()` ao [código nativo](/reference/extension-api/native/), `assets`, `hybridManifests` e `window.hybrid` à [parte do Android](/reference/extension-api/mobile/), `inStore` a [uma parte](/reference/extension-api/descriptor/#parts) e `output()` a [um comando](/reference/extension-api/publishers/#commands).',
    'Adds `tv` and the Java class `BackHolder` to the [Android part](/reference/extension-api/mobile/), and `optIn: false` to [an output](/reference/extension-api/api/#the-api). The `install` of a [package source](/reference/extension-api/libraries/#package-sources) receives `libraries`, those the project links.':
        'Adiciona `tv` e a classe Java `BackHolder` à [parte do Android](/reference/extension-api/mobile/), e `optIn: false` a [uma saída](/reference/extension-api/api/#the-api). O `install` de uma [fonte de pacotes](/reference/extension-api/libraries/#package-sources) recebe `libraries`, as bibliotecas que o projeto vincula.',
    'On any other version the build stops and says what to update: the extension or crossbind. An extension that also works with versions from before a breaking change lists them, as in `contract: [12, 13]`. To use a newer function only where the host has it, check `#if CROSSBIND_EXTENSION_CONTRACT >= 15` in C++ and `Extension.CONTRACT` in Java. [The contract](/guide/using-extensions/#contract) says which changes raise the version.':
        'Em qualquer outra versão, a compilação para e diz o que atualizar: a extensão ou o crossbind. Uma extensão que também funciona com versões anteriores a uma mudança incompatível lista todas elas, como em `contract: [12, 13]`. Para usar uma função mais nova só onde o host a tem, verifique `#if CROSSBIND_EXTENSION_CONTRACT >= 15` em C++ e `Extension.CONTRACT` em Java. [O contrato](/guide/using-extensions/#contract) explica quais mudanças elevam a versão.',
    'Parts and roles': 'Partes e papéis',
    'Set `roles` to the roles a part implements. If a part takes `tray` only on macOS, other platforms keep the host’s tray. Set `app:part.options` to a JSON value or return one from a function of `{ platform, app, project }`. The native entry reads it through `registry.options()`. A part that updates the app provides `update`. List third-party code in `bundled` so `crossbind licenses` can include it.':
        'Defina `roles` com os papéis que uma parte implementa. Se uma parte assume `tray` só no macOS, as outras plataformas mantêm o ícone na bandeja do host. Defina `app:part.options` com um valor JSON ou retorne um de uma função de `{ platform, app, project }`. O ponto de entrada nativo o lê por `registry.options()`. Uma parte que atualiza o app fornece `update`. Liste o código de terceiros em `bundled` para que o `crossbind licenses` possa incluí-lo.',
    'A build for a store that updates its apps itself leaves out an extension whose part has `update`. To have another part there instead, give it as `inStore` beside `update`.':
        'Uma compilação para uma loja que atualiza ela mesma os apps dela deixa de fora uma extensão cuja parte tem `update`. Para ter outra parte ali no lugar, dê-a como `inStore` ao lado de `update`.',
    'Put shared files under `sources` and platform-specific files under `macos`, `linux`, `windows`, `ios` or `android`. A platform may add `frameworks`, `libraries`, `plist`, `entitlements`, `manifest` and `maven` as appropriate. See [mobile parts](/reference/extension-api/mobile/), [native code](/reference/extension-api/native/) and [page requests](/reference/extension-api/page/).':
        'Coloque os arquivos compartilhados em `sources` e os específicos de cada plataforma em `macos`, `linux`, `windows`, `ios` ou `android`. Uma plataforma pode adicionar `frameworks`, `libraries`, `plist`, `entitlements`, `manifest` e `maven`, conforme o caso. Veja [partes móveis](/reference/extension-api/mobile/), [código nativo](/reference/extension-api/native/) e [solicitações da página](/reference/extension-api/page/).',
    "On macOS and iOS, `localizedPlist` gives a text of the `plist` in the app’s other languages, as `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. The build writes those of the languages `app({ languages })` lists.":
        "No macOS e no iOS, `localizedPlist` dá um texto do `plist` nos outros idiomas do app, como `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. O build escreve os dos idiomas que `app({ languages })` lista.",
    'In `app:part`, use `ios.swiftPackages` for Swift products pinned to an exact version, `ios.xcodeSources` for Swift files compiled in the app target and `android.strings` for public identifiers in Android resources.':
        'Em `app:part`, use `ios.swiftPackages` para produtos Swift com versão fixa, `ios.xcodeSources` para arquivos Swift compilados no destino do app e `android.strings` para identificadores públicos nos recursos do Android.',
    'Other contributions': 'Outras contribuições',
    '[Archives, recipes and package sources](/reference/extension-api/libraries/).':
        '[Bibliotecas estáticas, receitas e fontes de pacotes](/reference/extension-api/libraries/).',
    '[Source files and bindings](/reference/extension-api/languages/).':
        '[Arquivos de código-fonte e bindings](/reference/extension-api/languages/).',
    '[Build and serve a page](/reference/extension-api/languages/#integrations).':
        '[Compilar e servir uma página](/reference/extension-api/languages/#integrations).',
    'Describe a platform’s machines and toolchain.':
        'Descreva as máquinas e o conjunto de ferramentas de uma plataforma.',
    'Return one command as an array of strings for each step. The step supplies `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (names only), `hasNetwork` and `isHeavy`. For package sources, `step.sourceRoot` gives a stable `{ host, container }` mount that covers the store and the work directory. A persistent runner can use it in place of the separate mounts. The runner decides how to mount tools and whether heavy jobs must take turns. The app extension requires `runner.usesDocker = true` for its local Docker image builds. It can read its own `settings`. These are omitted when serializing the step. A runner that transfers files sets `runner.transfersFiles = true` so package sources must declare the store folders to return. A runner that handles `step.cache` (the local directory and sccache variable names) sets `runner.supportsSccache = true`. An optional `runner.describe(settings, { exec, hasImage })` returns lines for `crossbind doctor`.':
        'Retorne um comando como um array de strings para cada etapa. A etapa fornece `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (só os nomes), `hasNetwork` e `isHeavy`. Para fontes de pacotes, `step.sourceRoot` dá uma montagem estável `{ host, container }` que cobre o armazenamento de pacotes e o diretório de trabalho. Um executor persistente pode usá-la no lugar das montagens separadas. O executor decide como montar as ferramentas e se os jobs pesados precisam se revezar. A extensão de app exige `runner.usesDocker = true` para as compilações locais de imagens Docker dela. O executor pode ler as próprias `settings`. Elas são omitidas ao serializar a etapa. Um executor que transfere arquivos define `runner.transfersFiles = true`, de modo que as fontes de pacotes precisam declarar as pastas do armazenamento a devolver. Um executor que lida com `step.cache` (o diretório local e os nomes das variáveis do sccache) define `runner.supportsSccache = true`. Um `runner.describe(settings, { exec, hasImage })` opcional retorna linhas para o `crossbind doctor`.',
    '[Build files for selected targets](/reference/extension-api/api/).':
        '[Compilar arquivos para os alvos selecionados](/reference/extension-api/api/).',
    '[Make a distribution file](/reference/extension-api/publishers/#installers).':
        '[Criar um arquivo de distribuição](/reference/extension-api/publishers/#installers).',
    '[Send files or a project](/reference/extension-api/publishers/).':
        '[Enviar arquivos ou um projeto](/reference/extension-api/publishers/).',
    '[Add commands](/reference/extension-api/publishers/#commands) under the extension name.':
        '[Adicionar comandos](/reference/extension-api/publishers/#commands) sob o nome da extensão.',
    'Declare settings the extension reads on this machine.':
        'Declare as configurações que a extensão lê nesta máquina.',
    'Describe keys the project can manage with `crossbind key`.':
        'Descreva as chaves que o projeto pode gerenciar com `crossbind key`.',
};
