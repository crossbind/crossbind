// The google-play extension's page, its README (extensions/google-play/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    'google-play': 'google-play',
    "Sends an Android bundle to a Google Play testing track, puts what the testers have out on production, at a staged rollout's share, and sends the app's listing alone.":
        'Envia um bundle de Android a uma faixa de teste do Google Play, lança em produção o que os testadores têm, na parcela de um lançamento gradual, e envia só a página da loja do app.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ela vem com `@crossbind/core-app-host`: não há nada para instalar nem listar.',
    Use: 'Uso',
    "An upload builds the Android app with the next versionCode Google Play takes and puts its bundle out to the testers of a testing track: `internal` unless `--track` names another. `crossbind app upload -p android` with no store name uses it. A release puts the newest release the testing tracks have out on production, with no build, and `--rollout` gives it to a percent of the users first. The listing in `store/google-play`, its texts, images and settings, goes with a release, or alone with `crossbind app store google-play --send`; an upload sends the release's notes.":
        'Um envio compila o app de Android com o próximo versionCode que o Google Play aceita e disponibiliza o bundle dele para os testadores de uma faixa de teste: `internal`, a menos que `--track` indique outra. `crossbind app upload -p android` sem nome de loja a usa. Uma publicação leva para produção a versão mais recente que as faixas de teste têm, sem compilar, e `--rollout` a entrega primeiro a uma porcentagem dos usuários. A página da loja em `store/google-play`, com os textos, as imagens e as configurações dela, vai com uma publicação, ou sozinha com `crossbind app store google-play --send`; um envio manda as notas da versão.',
    Platforms: 'Plataformas',
    'An Android app.': 'Um app de Android.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "An extension named `google-play` with a publisher takes its place, and `app: { without: ['google-play'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Uma extensão chamada `google-play` com um publicador ocupa o lugar dela, e `app: { without: ['google-play'] }` no `crossbind.config.js` a deixa de fora. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) diz o que um publicador oferece.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) has what it needs before the build, and how it asks for what is missing.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) tem o que ela precisa antes da compilação e como pede o que falta.',
};
