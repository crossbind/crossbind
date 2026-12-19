// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Changing a build': 'Alterar uma compilação',
    'Use a command option for a single build, a project setting for a repeatable choice and a library override for a dependency.':
        'Use uma opção do comando para uma única compilação, uma configuração do projeto para uma escolha que se repete e uma substituição de biblioteca para uma dependência.',
    'Select targets': 'Selecionar alvos',
    'Measure performance with `-b release`. Debug builds use `-O0` and skip optimization. Explicit selections must have a job to run. A default list can cover several platforms and outputs. See [configuration](/reference/config/crossbind-config/#target).':
        'Meça o desempenho com `-b release`. As compilações de depuração usam `-O0` e pulam a otimização. Uma seleção explícita precisa ter um job para executar. Uma lista padrão pode cobrir várias plataformas e saídas. Veja a [configuração](/reference/config/crossbind-config/#target).',
    'Choose flags per target': 'Escolher flags por alvo',
    'Change a dependency': 'Alterar uma dependência',
    'Each key of `overrides` names an extension. Write the field directly under that key, even for a [recipe](/reference/config/crossbind-build/) field. A function receives the original value in `own` together with the recipe context.':
        'Cada chave de `overrides` indica uma extensão. Escreva o campo diretamente sob essa chave, mesmo para um campo da [receita](/reference/config/crossbind-build/). Uma função recebe o valor original em `own` junto com o contexto da receita.',
    'Changing a recipe, version, native folder, archive type or dependencies requests a source build. Relative override paths start in the project. Relative paths from the original recipe stay relative to its package.':
        'Alterar a receita, a versão, a pasta nativa, o tipo de biblioteca estática ou as dependências pede uma compilação a partir do código-fonte. Os caminhos relativos de uma substituição começam no projeto. Os caminhos relativos da receita original continuam relativos ao pacote dela.',
    Defaults: 'Padrões',
    'Omit a setting to keep the extension’s default. In a function setting, return `null` to leave the target unchanged. Use [crossbind config](/reference/cli/config/) to set the runner for this machine.':
        'Omita uma configuração para manter o padrão da extensão. Em uma configuração de função, retorne `null` para deixar o alvo inalterado. Use [crossbind config](/reference/cli/config/) para definir o executor desta máquina.',
    Source: 'Código-fonte',
};
