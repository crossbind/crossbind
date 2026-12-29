// The meta-horizon-store extension's page, its README (extensions/meta-horizon-store/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    'meta-horizon-store': 'meta-horizon-store',
    'Sends an Android app to a testing channel of the Meta Horizon Store, and puts what the testers have out to everyone.':
        'Envia um app Android para um canal de teste da Meta Horizon Store e publica para todos o que os testadores têm.',
    npm: 'npm',
    Source: 'Código-fonte',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'Isso a instala com o gerenciador de pacotes do app e a lista no `crossbind.config.js` do app:',
    "`appId` is the App ID that Meta's dashboard shows under Development › API. `ageGroup` is `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`.":
        '`appId` é o App ID que o painel da Meta mostra em Development › API. `ageGroup` é `TEENS_AND_ADULTS`, `MIXED_AGES` ou `CHILDREN`.',
    Use: 'Uso',
    "An upload builds the APK, signs it with the app's release key and puts it on a testing channel: `alpha` unless `--channel` names another. The text in `store/meta-horizon-store/release_notes.txt` goes with it as its release notes. A release copies the newest build of the testing channels to the store, with no build. Invite your own account to the testing channel in the dashboard: Meta shows its builds to members alone, and a release needs to see them.":
        'Um envio compila o APK, assina-o com a chave de publicação do app e o coloca em um canal de teste: `alpha`, a menos que `--channel` indique outro. O texto em `store/meta-horizon-store/release_notes.txt` vai junto como notas da versão. Uma publicação copia para a loja, sem compilar, a compilação mais recente dos canais de teste. Convide também a sua própria conta para o canal de teste no painel: a Meta mostra as compilações dele somente aos membros, e uma publicação precisa vê-las.',
    "A new app goes to Meta's review once you press Submit for Review in the dashboard. After Meta has approved it, a release goes out to everyone at once. The app's page, its pictures and a phased release are set in the dashboard alone. [The guide](/guide/meta-horizon-store/) goes through all of it, from your organization's verification to the review.":
        'Um app novo vai para a análise da Meta quando você pressiona Submit for Review no painel. Depois que a Meta o aprova, uma publicação chega a todos de uma vez. A página do app, as imagens e um lançamento em fases são definidos somente no painel. [O guia](/guide/meta-horizon-store/) percorre tudo, da verificação da sua organização até a análise.',
    "An upload runs [Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), from the PATH or from where `crossbind config set OVR_PLATFORM_UTIL` says. On a terminal it asks for your account's token, which the dashboard makes under Account › Account settings, and keeps it in the system keychain. CI sets `CROSSBIND_META_HORIZON_STORE_TOKEN`. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        'Um envio executa o [`ovr-platform-util` da Meta](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), a partir do PATH ou de onde `crossbind config set OVR_PLATFORM_UTIL` indicar. Em um terminal, ele pede o token da sua conta, que o painel cria em Account › Account settings, e o guarda no chaveiro do sistema. A CI define `CROSSBIND_META_HORIZON_STORE_TOKEN`. O programa da Meta recebe o token na linha de comando, onde outros usuários da máquina podem vê-lo enquanto ele é executado.',
    Platforms: 'Plataformas',
    'An Android app, in a window with [`quest()`](/extensions/quest/) or with a VR scene.':
        'Um app Android, em uma janela com [`quest()`](/extensions/quest/) ou com uma cena de VR.',
};
