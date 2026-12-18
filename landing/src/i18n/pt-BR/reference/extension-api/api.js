// The reference's "The api and doctor" page (src/reference/pages/extension-api/api.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Outputs and build services': 'Saídas e serviços de compilação',
    'An output declares how to make its files and what kind of file each one is.':
        'Uma saída declara como criar os arquivos dela e de que tipo é cada um.',
    'An output declares how to make its files and what kind of file each one is. An extension uses the services passed into its callbacks.':
        'Uma saída declara como criar os arquivos dela e de que tipo é cada um. Uma extensão usa os serviços passados aos callbacks dela.',
    'Output callbacks': 'Callbacks de uma saída',
    'The `outputs` map keys are the names selected by `-o`. An output that needs a web page sets `page: true`. The core asks the selected tool for the page before calling `assemble`. A development session serves the page separately.':
        'As chaves do mapa `outputs` são os nomes que `-o` seleciona. Uma saída que precisa de uma página web define `page: true`. O núcleo pede a página à ferramenta selecionada antes de chamar `assemble`. Uma sessão de desenvolvimento serve a página separadamente.',
    '`build` and `assemble` return a map from produced files to their publication names. A plain name copies files individually into the output directory. Use this for an editable project where Xcode or Gradle adds files. This mode cannot publish symbolic links.':
        '`build` e `assemble` retornam um mapa dos arquivos produzidos para os nomes de publicação deles. Um nome simples copia os arquivos um a um para o diretório de saída. Use isso para um projeto editável ao qual o Xcode ou o Gradle adiciona arquivos. Esse modo não pode publicar links simbólicos.',
    'An object such as `{ name, form, arch }` publishes the item as a unit. It preserves symbolic links. An unrelated file in an existing directory prevents replacement. Choose this for a self-contained bundle such as a macOS app.':
        'Um objeto como `{ name, form, arch }` publica o item como uma unidade. Ele preserva links simbólicos. Um arquivo alheio em um diretório existente impede a substituição. Escolha isso para um bundle autocontido, como um app de macOS.',
    'The output’s `product` describes properties such as the app identity. The [publisher](/reference/extension-api/publishers/) receives shared properties once and platform-specific values on each file.':
        'O `product` da saída descreve propriedades como a identidade do app. O [publicador](/reference/extension-api/publishers/) recebe as propriedades compartilhadas uma vez e os valores específicos de cada plataforma em cada arquivo.',
    Diagnostics: 'Diagnóstico',
    'Use `crossbind doctor` to check the project. A custom command receives its declared arguments and options. Use the supplied `run` service for programs and `settings` for machine settings. Shared build utilities are available from [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).':
        'Use `crossbind doctor` para verificar o projeto. Um comando próprio recebe os argumentos e as opções declarados. Use o serviço `run` fornecido para programas e `settings` para as configurações locais. Os utilitários de compilação compartilhados estão disponíveis em [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).',
};
