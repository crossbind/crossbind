// The reference's "crossbind doctor" page (src/reference/pages/cli/doctor.js) in Brazilian Portuguese, keyed by its English.
export default {
    'crossbind doctor': 'crossbind doctor',
    doctor: 'doctor',
    'Checks this machine and the project for what a build needs.':
        'Verifica se esta máquina e o projeto têm o que uma compilação precisa.',
    "`crossbind doctor` checks this machine and the project for what crossbind's builds need.":
        '`crossbind doctor` verifica se esta máquina e o projeto têm o que as compilações do crossbind precisam.',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        'Verifica se esta máquina e o projeto da pasta atual têm o que as compilações do crossbind precisam: Node; Docker, ou os executores de `RUNNER=REMOTE`; em um Mac, Xcode, CMake e `@crossbind/bridge-tools`; se a configuração e as extensões do projeto carregam; e, em um app, a ferramenta dele, `adb` e o que cada instalador precisa. Uma extensão pode adicionar verificações próprias; por exemplo, `@crossbind/extension-conan` verifica o `conan` do `PATH`.',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        'Cada verificação imprime uma linha: `✓` quando é aprovada, `!` para um aviso, que interrompe algumas compilações, ou `✗` para um problema, que interrompe uma compilação, com o que fazer. Ele sai com o código de saída 1 quando há um problema. Não pergunta nada e não muda nada, então a CI também pode rodá-lo; fora de um projeto, verifica só a máquina. Para as lojas e as chaves que assinam o app, rode `crossbind app store` e `crossbind app key`.',
};
