// The guide's "Meta Horizon Store" page (src/guide/pages/meta-horizon-store.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Meta Horizon Store': 'Meta Horizon Store',
    "Release a Quest app in the Meta Horizon Store, from your organization's verification and a private testing channel to Meta's review.":
        'Publique um app do Quest na Meta Horizon Store, da verificação da sua organização e de um canal de teste privado até a análise da Meta.',
    "`crossbind upload meta-horizon-store -p android` builds the app's APK and puts it on a private testing channel of the Meta Horizon Store. `crossbind release meta-horizon-store -p android` copies the tested build to the store's own channel, with no build. Meta reviews a new app before it goes out to everyone.":
        '`crossbind upload meta-horizon-store -p android` compila o APK do app e o coloca em um canal de teste privado da Meta Horizon Store. `crossbind release meta-horizon-store -p android` copia a compilação testada para o canal da própria loja, sem compilar de novo. A Meta analisa um app novo antes de ele chegar a todos.',
    'What it needs': 'Do que ele precisa',
    "The store's extension: `crossbind add @crossbind/extension-meta-horizon-store` installs and lists it. An app in a window also takes [`quest()`](/guide/virtual-reality/#quest).":
        'A extensão da loja: `crossbind add @crossbind/extension-meta-horizon-store` a instala e a lista. Um app em uma janela também usa [`quest()`](/guide/virtual-reality/#quest).',
    "An app in [Meta's dashboard](https://developers.meta.com/vr/manage/). Its App ID is under **Development › API**.":
        'Um app no [painel da Meta](https://developers.meta.com/vr/manage/). O App ID dele fica em **Development › API**.',
    "[Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), the program that sends the build.":
        '[O `ovr-platform-util` da Meta](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), o programa que envia a compilação.',
    'A [release key](/guide/google-play/#upload-key). Keep a copy of it and its password: Meta takes each update [signed with the key of the first build](https://developers.meta.com/vr/resources/publish-mobile-app-signing/) alone.':
        'Uma [chave de publicação](/guide/google-play/#upload-key). Guarde uma cópia dela e da senha: a Meta só aceita cada atualização [assinada com a chave da primeira compilação](https://developers.meta.com/vr/resources/publish-mobile-app-signing/).',
    '`ageGroup` says who the app is for: `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`. Unless the program is on the `PATH`, say where it is:':
        '`ageGroup` diz para quem é o app: `TEENS_AND_ADULTS`, `MIXED_AGES` ou `CHILDREN`. Se o programa não estiver no `PATH`, diga onde ele está:',
    '`crossbind store meta-horizon-store` lists what is left to do at any time, with what each channel has now.':
        '`crossbind store meta-horizon-store` lista a qualquer momento o que falta fazer, com o que cada canal tem agora.',
    'Verifying your organization': 'Verificar a sua organização',
    "Meta publishes no app of [an organization it has not verified](https://developers.meta.com/vr/resources/publish-organization-verification/), so start with this. If you have no registered business, answer **No / I'm not sure** when the dashboard asks. [Admin verification](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) then checks your own photo ID:":
        "A Meta não publica nenhum app de [uma organização que não verificou](https://developers.meta.com/vr/resources/publish-organization-verification/), então comece por aqui. Se você não tem uma empresa registrada, responda **No / I'm not sure** quando o painel perguntar. A [verificação do administrador](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) confere então o seu próprio documento com foto:",
    'The name and the date of birth of your Meta account have to match the ID. Correct them first: the date can change four times in all, a week apart.':
        'O nome e a data de nascimento da sua conta da Meta têm de ser iguais aos do documento. Corrija-os antes: a data pode mudar quatro vezes ao todo, com uma semana de intervalo.',
    "Have the ID itself at hand, a passport, a driver's license or an identity card, and a phone with a camera.":
        'Tenha em mãos o próprio documento, seja passaporte, carteira de motorista ou carteira de identidade, e um celular com câmera.',
    'The token': 'O token',
    "Meta takes builds with your account's token. Make one in the dashboard under **Account › Account settings › Get Oculus platform utility token**. The first upload in a terminal asks for it, and the system keychain keeps it; `crossbind config delete META_HORIZON_STORE_TOKEN` removes it. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        'A Meta aceita compilações com o token da sua conta. Crie um no painel, em **Account › Account settings › Get Oculus platform utility token**. O primeiro envio em um terminal o pede, e o chaveiro do sistema o guarda; `crossbind config delete META_HORIZON_STORE_TOKEN` o remove. O programa da Meta recebe o token na linha de comando, onde outros usuários da máquina podem vê-lo enquanto ele roda.',
    'Testing on a headset': 'Testar em um headset',
    'The testing channel an upload puts the build on: `alpha`, `beta`, `rc` or one of your own.':
        'O canal de teste em que um envio coloca a compilação: `alpha`, `beta`, `rc` ou um seu.',
    'The text of `store/meta-horizon-store/release_notes.txt` goes with the build as its release notes. Then:':
        'O texto de `store/meta-horizon-store/release_notes.txt` vai com a compilação como notas da versão. Depois:',
    'Under **Release Channels** in the dashboard, invite your testers by email. Invite your own account too, and accept the invitation: Meta lists a channel to its members alone, even where you own the app, and a release needs to see its builds.':
        'Em **Release Channels**, no painel, convide por e-mail quem vai testar o app. Convide também a sua própria conta e aceite o convite: a Meta mostra um canal somente aos membros dele, mesmo que o app seja seu, e uma publicação precisa ver as compilações dele.',
    "Wait until Meta has checked the build. Its results are on the build's page in the dashboard.":
        'Espere a Meta verificar a compilação. Os resultados ficam na página da compilação, no painel.',
    'Remove the app from the headset if `crossbind app open` put it there. That build has another key, so the one from the store does not install over it. Its data goes with it.':
        'Remova o app do headset se foi `crossbind app open` que o colocou lá. Essa compilação tem outra chave, então a da loja não é instalada por cima. Os dados do app vão embora com ela.',
    'Install the app from the store with the invited account, and try all of it, with the controllers and with your hands.':
        'Instale o app pela loja com a conta convidada e teste-o por inteiro, com os controles e com as mãos.',
    "The app's page": 'A página do app',
    "Meta takes the page in its dashboard alone, under the app's submission, so crossbind sends none of it. The name takes 40 characters, the short description 500 and the long one 1500. Prepare these pictures as PNG ([Meta's rules](https://developers.meta.com/vr/resources/asset-guidelines/)):":
        'A Meta só aceita a página no painel dela, no envio do app para análise, então o crossbind não envia nada dela. O nome aceita 40 caracteres, a descrição curta 500 e a longa 1500. Prepare estas imagens em PNG ([as regras da Meta](https://developers.meta.com/vr/resources/asset-guidelines/)):',
    'Store image': 'Imagem da loja',
    Pixels: 'Pixels',
    'Hero cover': 'Capa principal (hero)',
    '3000 × 900': '3000 × 900',
    'Landscape cover': 'Capa paisagem',
    '2560 × 1440': '2560 × 1440',
    'Square cover': 'Capa quadrada',
    '1440 × 1440': '1440 × 1440',
    'Portrait cover': 'Capa retrato',
    '1008 × 1440': '1008 × 1440',
    Icon: 'Ícone',
    '512 × 512': '512 × 512',
    'Logo, transparent': 'Logotipo, transparente',
    'at most 9000 × 1440': 'no máximo 9000 × 1440',
    'Five screenshots': 'Cinco capturas de tela',
    "The covers carry the app's title, away from the edges. The screenshots show five different scenes of the app as it is, with no text or frame added. Two more parts of the submission:":
        'As capas trazem o título do app, longe das bordas. As capturas mostram cinco cenas diferentes do app como ele é, sem texto nem moldura adicionados. Mais duas partes do envio para análise:',
    "**Age rating**: An app that another store has rated can [use the same IARC certificate](https://developers.meta.com/vr/policy/app-policies/), if its content and features are the same. Play Console shows its number under **App content › Content rating**. Without one, the dashboard opens IARC's questionnaire, which is free.":
        '**Classificação etária**: Um app que outra loja já classificou pode [usar o mesmo certificado da IARC](https://developers.meta.com/vr/policy/app-policies/) se o conteúdo e os recursos forem os mesmos. O Play Console mostra o número dele em **App content › Content rating**. Sem um certificado, o painel abre o questionário da IARC, que é gratuito.',
    "**Data use**: Only an app that takes user data through Meta's Platform SDK needs a [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/).":
        '**Uso de dados**: Somente um app que obtém dados de usuários pelo Platform SDK da Meta precisa de um [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/).',
    "Meta's review": 'A análise da Meta',
    '**Submit for Review** stays off until the Production channel has a build. Copy the one your testers have there:':
        '**Submit for Review** fica desativado até que o canal Production tenha uma compilação. Copie para lá a que está com quem testa o app:',
    'For a new app, [nothing goes out yet](https://developers.meta.com/vr/resources/publish-release-channels/). Fill in the rest of the submission first:':
        'Para um app novo, [nada é publicado ainda](https://developers.meta.com/vr/resources/publish-release-channels/). Preencha antes o restante do envio:',
    'Why the app needs each permission the dashboard lists, such as the camera, the microphone or the location. Name the feature that uses it.':
        'Por que o app precisa de cada permissão que o painel lista, como a câmera, o microfone ou a localização. Diga qual recurso a usa.',
    'Whether the app shows ads.': 'Se o app mostra anúncios.',
    'For an app with a sign-in, a test account with something in it to look at. Make one for the review alone, as the reviewer may delete it.':
        'Para um app com login, uma conta de teste com algo dentro para ver. Crie uma só para a análise, pois quem analisa pode excluí-la.',
    "A contact address you read: Meta's questions go there.":
        'Um endereço de contato que você lê: as perguntas da Meta chegam nele.',
    'Then press **Submit for Review**, [at least two weeks](https://developers.meta.com/vr/resources/publish-submit/) before the day the app is to be out. You set the release date once Meta has approved the app.':
        'Depois pressione **Submit for Review**, [pelo menos duas semanas](https://developers.meta.com/vr/resources/publish-submit/) antes do dia em que o app deve sair. Você define a data de lançamento depois que a Meta aprova o app.',
    Updates: 'Atualizações',
    'Once Meta has approved the app, `crossbind release meta-horizon-store` gives the newest tested build to everyone at once. To start with a share of the users, set up a [phased release](https://developers.meta.com/vr/resources/publish-phased-releases/) in the dashboard: the command takes no `--rollout`.':
        'Depois que a Meta aprova o app, `crossbind release meta-horizon-store` entrega a compilação testada mais recente a todos de uma vez. Para começar com uma parte dos usuários, configure um [lançamento em fases](https://developers.meta.com/vr/resources/publish-phased-releases/) no painel: o comando não aceita `--rollout`.',
    'From CI': 'Na CI',
    "CI asks nothing, so it takes the token from `CROSSBIND_META_HORIZON_STORE_TOKEN`, a secret. Meta's program has to be on the `PATH` there. The release key goes in as it does for [Google Play](/guide/google-play/#ci). Meta calls its Linux program experimental.":
        'A CI não pergunta nada, então ela pega o token de `CROSSBIND_META_HORIZON_STORE_TOKEN`, um segredo. O programa da Meta tem de estar lá no `PATH`. A chave de publicação entra como para o [Google Play](/guide/google-play/#ci). A Meta chama de experimental o programa dela para Linux.',
    'The [meta-horizon-store](/extensions/meta-horizon-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        'A extensão [meta-horizon-store](/extensions/meta-horizon-store/) é este publicador; uma extensão sua com esse nome o substitui ([Extensões](/guide/using-extensions/#replace)). Referência completa: [Lojas](/reference/app/stores/).',
};
