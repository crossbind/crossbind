// The back extension's page, its README (extensions/back/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    back: 'back',
    "Android's Back, which a page takes while it shows what Back closes.":
        'O Voltar do Android, que uma página assume enquanto mostra o que o Voltar fecha.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ela vem com `@crossbind/core-app-host`: não há nada para instalar nem listar.',
    Use: 'Uso',
    "`back.take(listener)` resolves once the app holds Back for the page, with the function that lets go of it. While it is taken, each Back calls `listener` and does nothing else: the page's history stays where it is, and the app stays in front. Of several takers the newest alone hears a Back, and once it lets go, the one before it hears the next. While the keyboard shows, Back is the keyboard's, as it is with none taken: it takes the keyboard down, and no listener hears it; the next Back is the newest taker's. With none, Back is the app's own: back in the page's history first, and out of the app with none, by the system's own back, whose animation of leaving shows.":
        '`back.take(listener)` resolve, assim que o app segura o Voltar para a página, com a função que o solta. Enquanto ele estiver assumido, cada Voltar chama `listener` e não faz mais nada: o histórico da página fica onde está, e o app continua em primeiro plano. Se vários o assumem, só o mais recente ouve um Voltar e, quando ele o solta, o anterior ouve o próximo. Enquanto o teclado aparece, o Voltar é do teclado, como quando ninguém o assumiu: ele fecha o teclado, e nenhum listener o ouve; o Voltar seguinte é de quem o assumiu por último. Se ninguém o assumiu, o Voltar é do próprio app: primeiro volta no histórico da página e, sem histórico, sai do app pelo próprio voltar do sistema, com a animação de saída dele.',
    "The function that lets go returns nothing and may be called again. A page that goes, by a reload or another page, lets go of all it took. A `listener` that throws leaves Back taken, and its error is the page's, as any uncaught one.":
        'A função que o solta não retorna nada e pode ser chamada de novo. Uma página que sai, por um recarregamento ou por outra página, solta tudo o que assumiu. Um `listener` que lança um erro deixa o Voltar assumido, e o erro dele é da página, como qualquer erro não capturado.',
    Platforms: 'Plataformas',
    "Android, for pages of the role `app`: a page of another role, as a project's in the crossbind app, is refused in the host's words for a role. macOS, iOS, Linux and Windows have no Back: there `back.take` resolves with a function that does nothing, asks the app for nothing, and never calls `listener`.":
        'Android, para páginas do papel `app`: uma página de outro papel, como a de um projeto no app crossbind, é recusada com as palavras do host para um papel. macOS, iOS, Linux e Windows não têm Voltar: ali, `back.take` resolve com uma função que não faz nada, não pede nada ao app e nunca chama `listener`.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "It holds the role `back`. An extension with `replaces: 'back'` takes it; `app: { without: ['back'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ela ocupa o papel `back`. Uma extensão com `replaces: 'back'` o assume; `app: { without: ['back'] }` no `crossbind.config.js` a deixa de fora. [O guia](/guide/extensions/#replace) mostra como, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), o que uma substituta responde.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has the app's other functions.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) tem as outras funções do app.',
};
