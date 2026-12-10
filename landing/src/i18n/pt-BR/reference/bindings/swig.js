// The reference's "SWIG directives" page (src/reference/pages/bindings/swig.js) in Brazilian Portuguese, keyed by its English.
export default {
    'SWIG directives': 'Diretivas do SWIG',
    'How crossbind generates a SWIG interface for each header, and the caveats of writing one by hand.':
        'Como o crossbind gera uma interface SWIG para cada arquivo de cabeçalho, e os cuidados ao escrever uma à mão.',
    'crossbind generates a SWIG `.i` interface file for every header. This page says how, and what a hand-written one must keep.':
        'O crossbind gera um arquivo de interface SWIG `.i` para cada arquivo de cabeçalho. Esta página diz como, e o que uma interface escrita à mão precisa manter.',
    'How auto-generation works': 'Como funciona a geração automática',
    "For each header in cpp's `paths.header` (defaults to `paths.native`, defaults to `src/native`), crossbind generates an `.i` file with:":
        'Para cada arquivo de cabeçalho em `paths.header` do cpp (padrão: `paths.native`, cujo padrão é `src/native`), o crossbind gera um arquivo `.i` com:',
    'The header is included as it is, `shared_ptr` support is on, and the module is named after the file. That is right for almost every header.':
        'O arquivo de cabeçalho é incluído como está, o suporte a `shared_ptr` fica ativado e o módulo recebe o nome do arquivo. Isso é o certo para quase todo arquivo de cabeçalho.',
    Caveats: 'Cuidados',
    '**Manual `.i` overrides the auto-gen entirely.** You\'re responsible for `%feature("shared_ptr")` and the rest. Forget them, and `shared_ptr` returns become opaque pointers in JS.':
        '**Um `.i` manual substitui totalmente o gerado automaticamente.** Você é responsável por `%feature("shared_ptr")` e pelo resto. Esqueça-os, e os retornos `shared_ptr` viram ponteiros opacos no JS.',
    '**`%include "myheader.h"` is what tells SWIG about your symbols.** Without it, the `.i` is empty even with the `%{ #include ... %}` block (that one only injects into the generated wrapper, not into SWIG\'s symbol table).':
        '**`%include "myheader.h"` é o que informa o SWIG sobre os seus símbolos.** Sem ele, o `.i` fica vazio mesmo com o bloco `%{ #include ... %}` (esse só injeta no wrapper gerado, não na tabela de símbolos do SWIG).',
    '**The `.i` is part of the build cache.** Edit it alone and the next build makes its bridge again; the header need not change.':
        '**O `.i` faz parte do cache da compilação.** Edite só ele, e a próxima compilação cria a ponte dele de novo; o arquivo de cabeçalho não precisa mudar.',
};
