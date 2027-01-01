// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Brazilian Portuguese, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Inspect the machine settings declared by the extensions in this project.':
        'Veja as configurações locais que as extensões deste projeto declaram.',
    'Inspect the machine settings declared by the extensions in this project. Outside a project only the built-in settings are available.':
        'Veja as configurações locais que as extensões deste projeto declaram. Fora de um projeto, só as configurações integradas estão disponíveis.',
    'Use `crossbind config set NAME value` for ordinary values. For a secret, omit the value and enter it at the prompt. The command shows where a secret is stored and keeps its value out of the listing. File settings take paths.':
        'Use `crossbind config set NAME value` para valores comuns. Para um segredo, omita o valor e digite-o quando for pedido. O comando mostra onde um segredo fica guardado e deixa o valor dele fora da listagem. As configurações de arquivo aceitam caminhos.',
    'Set `CROSSBIND_` followed by the name to override a setting for this process. For example, `CROSSBIND_RUNNER=cloud crossbind build` uses the cloud runner. Ordinary settings live in `~/.crossbind/config.json`. Secrets use the system keychain.':
        'Defina `CROSSBIND_` seguido do nome para substituir uma configuração neste processo. Por exemplo, `CROSSBIND_RUNNER=cloud crossbind build` usa o executor da nuvem. As configurações comuns ficam em `~/.crossbind/config.json`. Os segredos usam o chaveiro do sistema.',
    'Settings in an app with the store extensions': 'Configurações em um app com as extensões de loja',
    'Where commands run (crossbind).': 'Onde os comandos rodam (crossbind).',
    'The origin of the cloud service (cloud).': 'A origem do serviço de nuvem (cloud).',
    'The cloud token for a CI build (cloud).': 'O token da nuvem para uma compilação na CI (cloud).',
    'The App Store Connect API key, a .p8 file (macos, app-store).':
        'A chave de API do App Store Connect, um arquivo .p8 (macos, app-store).',
    'Its ID, where its file is not named AuthKey_<key id>.p8 (macos, app-store).':
        'O ID dela, quando o arquivo dela não se chama AuthKey_<key id>.p8 (macos, app-store).',
    "Its issuer's ID (macos, app-store).": 'O ID do emissor dela (macos, app-store).',
    'The Apple team that signs an app whose config names none (macos).':
        'A equipe da Apple que assina um app cuja configuração não indica nenhuma (macos).',
    'The Developer ID a macOS app is signed with outside the App Store (macos).':
        'O Developer ID com que um app de macOS é assinado fora da App Store (macos).',
    'The addresses of your build servers, separated by commas (remote).':
        'Os endereços dos seus servidores de compilação, separados por vírgulas (remote).',
    'One token per address, in the same order (remote).': 'Um token por endereço, na mesma ordem (remote).',
    'The local WASI SDK folder (wasi).': 'A pasta local do WASI SDK (wasi).',
    'The kind of key that signs a Windows app, as jsign names it (windows, msix, nsis).':
        'O tipo de chave que assina um app de Windows, como o jsign o chama (windows, msix, nsis).',
    "Its file, or its name at the cloud's key service (windows, msix, nsis).":
        'O arquivo dela, ou o nome dela no serviço de chaves da nuvem (windows, msix, nsis).',
    "The key's name in it (windows, msix, nsis).": 'O nome da chave dentro dele (windows, msix, nsis).',
    'Its password (windows, msix, nsis).': 'A senha dele (windows, msix, nsis).',
    "The key's own password (windows, msix, nsis).": 'A senha da própria chave (windows, msix, nsis).',
    'Its certificates, where the key comes without them (windows, msix, nsis).':
        'Os certificados dela, quando a chave vem sem eles (windows, msix, nsis).',
    'The server that says when a program was signed (windows, msix, nsis).':
        'O servidor que atesta quando um programa foi assinado (windows, msix, nsis).',
    "The repository releases go to, as owner/name, where it is not package.json's (github).":
        'O repositório para onde vão as releases, como owner/name, quando não é o do package.json (github).',
    "What writes to the repository's contents (github).": 'O que escreve no conteúdo do repositório (github).',
    'The service account that uploads, by its e-mail, whose token your own gcloud sign-in gets (google-play).':
        'A conta de serviço que envia, pelo e-mail dela, cujo token o seu próprio login no gcloud obtém (google-play).',
    'Its JSON key, where no gcloud is signed in (google-play).':
        'A chave JSON dela, quando nenhum gcloud está conectado (google-play).',
    'An access token of it, as a CI makes one (google-play).':
        'Um token de acesso dela, como uma CI o cria (google-play).',
    "Your Google account's sign-in, which an upload on a terminal makes (google-play).":
        'O login da sua conta do Google, que um envio em um terminal cria (google-play).',
    'The tenant of the Entra ID application Partner Center knows (microsoft-store).':
        'O locatário do aplicativo do Entra ID que o Partner Center conhece (microsoft-store).',
    'Its client id (microsoft-store).': 'O ID do cliente dele (microsoft-store).',
    'Its key (microsoft-store).': 'A chave dele (microsoft-store).',
    'The sign-in to the Ubuntu One account a snap is registered with, which an upload on a terminal makes (snap-store).':
        'O login na conta do Ubuntu One em que um snap está registrado, criado por um envio em um terminal (snap-store).',
    "Your Meta account's token, which its dashboard makes and an upload on a terminal asks for (meta-horizon-store).":
        'O token da sua conta da Meta, que o painel dela cria e que um envio em um terminal pede (meta-horizon-store).',
    "Meta's ovr-platform-util program, by its path or its name on the PATH (meta-horizon-store).":
        'O programa ovr-platform-util da Meta, pelo caminho ou pelo nome no PATH (meta-horizon-store).',
    "The key that signs an app's updates (updater).": 'A chave que assina as atualizações de um app (updater).',
    'The ID of the access key to the bucket that page updates go to (updater).':
        'O ID da chave de acesso ao bucket para onde vão as atualizações da página (updater).',
    'The secret of that access key (updater).':
        'O segredo dessa chave de acesso (updater).',
    'The keystore of the key that signs an Android app for a store (android-key).':
        'O keystore da chave que assina um app Android para uma loja (android-key).',
    "The key's name in it (android-key).": 'O nome da chave dentro dele (android-key).',
    'Its password (android-key).': 'A senha dele (android-key).',
    "The key's own password, where it has one (android-key).":
        'A senha da própria chave, se ela tiver uma (android-key).',
    "Godot's editor program, such as `/Applications/Godot.app/Contents/MacOS/Godot` (godot).":
        'O programa do editor do Godot, como `/Applications/Godot.app/Contents/MacOS/Godot` (godot).',
    'Meta XR Simulator, such as `/Applications/MetaXRSimulator.app` (openxr).':
        'O Meta XR Simulator, como `/Applications/MetaXRSimulator.app` (openxr).',
};
