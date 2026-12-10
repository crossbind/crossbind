// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Brazilian Portuguese, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Reads and writes the machine settings in ~/.crossbind/config.json, and lists every key.':
        'Lê e escreve as configurações da máquina em ~/.crossbind/config.json e lista todas as chaves.',
    "`crossbind config` reads and writes this machine's settings, in `~/.crossbind/config.json`.":
        '`crossbind config` lê e escreve as configurações desta máquina, em `~/.crossbind/config.json`.',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        'Imprime o valor e o padrão de `<key>` e de toda chave cujo nome a contém.',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        'Define uma chave em `~/.crossbind/config.json`. Uma chave desconhecida é recusada.',
    'Removes a key, so its default applies again.': 'Remove uma chave, para que o padrão dela volte a valer.',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        'Imprime as configurações locais (`system`, o padrão). `all` adiciona a configuração resolvida do projeto e `project` imprime só ela, então os dois precisam de um projeto.',
    'Lists every key with its description and default.':
        'Lista todas as chaves com a descrição e o padrão de cada uma.',
    'The keys:': 'As chaves:',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        'Onde as etapas da toolchain rodam: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` ou `REMOTE`. Variável de ambiente: `CROSSBIND_RUNNER`.',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        'Endereços dos executores para `RUNNER=REMOTE`. Variáveis de ambiente: os mesmos nomes com o prefixo `CROSSBIND_`.',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        'O crossbind cloud dos comandos de conta e das compilações na nuvem. Variável de ambiente: `CROSSBIND_CLOUD_URL`.',
    'The Xcode development team iOS builds sign with.':
        'A equipe de desenvolvimento do Xcode com que as compilações de iOS assinam.',
    "This machine's upload key, which signs an Android app's release and its bundle for Google Play, and its alias in the keystore; `crossbind app key upload` sets both. Environment: `CROSSBIND_ANDROID_KEYSTORE` and `CROSSBIND_ANDROID_KEY_ALIAS`.":
        'A chave de upload desta máquina, que assina a compilação de produção de um app Android e o bundle dele para o Google Play, e o alias dela no keystore; `crossbind app key upload` define os dois. Ambiente: `CROSSBIND_ANDROID_KEYSTORE` e `CROSSBIND_ANDROID_KEY_ALIAS`.',
    "The e-mail of the service account `crossbind app upload` uploads to Google Play as, through this machine's `gcloud` login, so no key of it exists. Environment: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.":
        'O e-mail da conta de serviço com a qual `crossbind app upload` envia ao Google Play, pelo login do `gcloud` desta máquina, de modo que não existe nenhuma chave dela. Ambiente: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.',
    'The JSON key of that service account, where `gcloud` is not, as in CI. Environment: `CROSSBIND_GOOGLE_PLAY_KEY`.':
        'A chave JSON dessa conta de serviço, onde não há `gcloud`, como na CI. Ambiente: `CROSSBIND_GOOGLE_PLAY_KEY`.',
    "The path of the `.p8` file of the App Store Connect API key with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go to it in place of Xcode's account, and Apple notarizes a macOS app. `crossbind config set` keeps the path whole, and never the key's own text. Environment: `CROSSBIND_APPLE_API_KEY`.":
        'O caminho do arquivo `.p8` da chave de API do App Store Connect com a qual `crossbind app store --send` e `crossbind app release` alcançam o App Store Connect, os envios chegam a ele no lugar da conta do Xcode e a Apple notariza um app de macOS. `crossbind config set` guarda o caminho inteiro, e nunca o próprio texto da chave. Ambiente: `CROSSBIND_APPLE_API_KEY`.',
    "The key's ID, which the file's name gives where it is App Store Connect's `AuthKey_<key id>.p8`, and the issuer ID App Store Connect shows above its keys. Environment: `CROSSBIND_APPLE_API_KEY_ID` and `CROSSBIND_APPLE_API_ISSUER`.":
        'O ID da chave, que o nome do arquivo informa quando ele é o `AuthKey_<key id>.p8` do App Store Connect, e o ID do emissor (issuer ID) que o App Store Connect mostra acima das chaves dele. Ambiente: `CROSSBIND_APPLE_API_KEY_ID` e `CROSSBIND_APPLE_API_ISSUER`.',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        'Um wasi-sdk local, 34 ou posterior, para compilações WASI com `RUNNER=LOCAL`. Variável de ambiente: `CROSSBIND_WASI_SDK_PATH`.',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        'Um prefixo de registro de onde baixar as imagens fixadas; o digest da versão continua. Variável de ambiente: `CROSSBIND_REGISTRY_MIRROR`.',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        'Uma imagem para usar no lugar da fixada. Sem o digest da versão, as compilações deixam de ser reproduzíveis. Variáveis de ambiente: `CROSSBIND_IMAGE_WEB` e similares.',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        'Os tokens dos executores não são chaves: `CROSSBIND_TOKEN` e `CROSSBIND_TOKEN_<IMAGE>` vêm só das variáveis de ambiente.',
};
