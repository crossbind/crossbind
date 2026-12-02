// The nsis extension's page, its README (extensions/nsis/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    nsis: 'nsis',
    'A Windows setup program, which a Windows app updates itself from.':
        'Um programa de instalação do Windows, a partir do qual um app de Windows se atualiza.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ela vem com `@crossbind/core-app-host`: não há nada para instalar nem listar.',
    Use: 'Uso',
    "A Windows build writes a `-setup.exe` named after the app beside its folder. It installs the app for the current user, with a Start menu shortcut, its URL schemes and file types, and an uninstaller; Settings lists the app with `package.json`'s `author` as its publisher. With a signing key in the environment, the setup program and its uninstaller are signed. A Windows app with `app.updater` updates itself from it.":
        'Uma compilação para Windows escreve, ao lado da pasta do app, um `-setup.exe` com o nome dele. Ele instala o app para o usuário atual, com um atalho no menu Iniciar, os esquemas de URL e os tipos de arquivo dele e um desinstalador; Configurações lista o app com o `author` do `package.json` como editor. Com uma chave de assinatura no ambiente, o programa de instalação e o desinstalador dele são assinados. Um app de Windows com `app.updater` se atualiza a partir dele.',
    Platforms: 'Plataformas',
    'Windows.': 'Windows.',
    "It carries NSIS 3.11's license (zlib, and MIT for its System plugin), whose stub and plugins the setup program holds, in `third_party/nsis/`; provenance in its README.":
        'Ela traz a licença do NSIS 3.11 (zlib, e MIT para o plugin System dele), cujo stub e cujos plugins o programa de instalação contém, em `third_party/nsis/`; a procedência está no README dele.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "An extension named `nsis` with an installer takes its place, and `app: { without: ['nsis'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Uma extensão chamada `nsis` com um instalador ocupa o lugar dela, e `app: { without: ['nsis'] }` no `crossbind.config.js` a deixa de fora. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) diz o que um instalador oferece.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) tem todos os instaladores, e `app.installers` indica os que uma compilação roda, como `['dmg']`.",
};
