# Brazilian Portuguese glossary

How the site speaks Brazilian Portuguese. Every Brazilian Portuguese string follows it, and a new term is added here
before a page uses it. pt-br.react.dev's GLOSSARY.md is the base for the terms where the two overlap (the English it
keeps: array, bundle, bundler, callback, framework, hook, log, string, wrapper; biblioteca, pacote, contêiner,
manipulador); Microsoft's Brazilian Portuguese style guide sets the voice; the Vocabulário Ortográfico da Língua
Portuguesa (VOLP) sets the spelling.

## Voice

- Brazilian Portuguese, its words and its grammar, never Portugal's: arquivo (not ficheiro), tela (ecrã), usuário
  (utilizador), celular (telemóvel), baixar (descarregar), acessar (aceder), equipe (equipa), registro (registo),
  compartilhar (partilhar), senha (palavra-passe). An action in progress takes the gerund, "está compilando", never
  "está a compilar". Spelling is the 1990 agreement's as Brazil writes it: ideia, frequente, autoassinado,
  pré-compilado.
- Object pronouns sit where Brazilian writing puts them: before the verb after a subject, a negation or a relative
  ("o app se conecta", "não se aplica", "que se abre"), and a sentence never opens with one ("Conecte-se", never "Se
  conecte"). Where a pronoun after an imperative reads stiffly, the sentence names the thing again: "Instale o pacote".
- The locale is `pt-BR`, the language's own: 1.234, 12.345,6, 1,2 MB, 65%, 30 de novembro de 2026.
- A count of zero takes the plural: "aparece 0 vezes", "0 linhas". CLDR files 0 with 1 and usage is split ("zero grau",
  "zero hora"), but after a count the singular reads as a missing plural, so `isSingular` takes 0 as plural for
  `pt-BR`; a count between 1 and 2 keeps the singular: "1,5 hora".
- The reader is "você", with its possessives seu and sua, as Microsoft's Brazilian Portuguese guide and pt-br.react.dev
  write: "Adicione C++ e Rust quando precisar". A button or a link that invites the reader is the imperative: Comece,
  Leia o guia, Experimente.
- A control that acts in a tool is the infinitive, as an app's buttons are: Executar, Copiar, Fechar, Redefinir,
  Entrar.
- People are named without a gender wherever a natural wording exists, by building the sentence on what they do:
  "quem usa o app" (its user), "quem testa o app" (testers), "quem contribui para o crossbind" (contributors), "por
  conta própria" (yourself), "a equipe". Where no wording reads naturally, the generic masculine. Never a doubled form
  (os usuários e as usuárias), nor o(a), @, x or -e. A fixed technical compound keeps its form: "nome de usuário",
  "conta de desenvolvedor".
- Code is never translated, its comments and strings included. Commands, file names, package names, API names and
  config keys stay as they are, and so does the hero's terminal.
- Portuguese attaches no suffix to a name or an English term. An English term takes an article by the gender this
  glossary gives it: o worker, o bundle, o binding, o crate, o app, a skill, o cache, a thread. A product or a library
  takes the article Brazilian Portuguese gives its name, as pt-br.react.dev writes "o React": o crossbind, o Vite, o
  npm, o GitHub, o SQLite, a GDAL, a Apple; it contracts with a preposition: "do crossbind", "no Vite", "pelo npm". A
  name in inline code takes its kind's: o arquivo `crossbind.config.js`, a função `initNative`.
  The libraries: a GDAL, a zlib, a libcurl and every lib-; o GEOS, o PROJ, o OpenSSL, o Expat, o LERC, o SpatiaLite,
  o SQLite, o zstd.
- A placeholder never takes an article or an agreement that depends on its value: word the sentence so the value
  stands alone ("{count} bibliotecas prontas para usar", "a biblioteca {name}", never "o {name}" or "{name} está
  pronta").
- A sentence with release data in it (a version, a count, the npm tag, a row only a published package brings) is a
  template in the page's source, `fill('…', values)`, and the catalog keys the template: translate the template, keep
  every placeholder, and translate the sentence a stable release shows as well as the beta one.
- Numbers and dates are written the `pt-BR` way: a decimal comma (1,2 MB, 1,2 s), a point between thousands from four
  digits up (1.234, 12.345), no space before the percent sign (65%), "30 de novembro de 2026" with the month in lower
  case. A version keeps its points: WASI 0.3, 2.0.0-beta.85.
- Quotation marks are “these”, with ‘these’ inside them, as Brazil writes them; never « », which are Portugal's.
- A heading or a title capitalizes its first word and names alone: "Início rápido", "Threads e workers".
- The headline reads "O conjunto de ferramentas\nmultiplataforma para JavaScript".
- The three claims are "Mantenha sua stack", "C++ e Rust sem bindings" and "Publique nas lojas".
- Upper case goes through the page's language (`toLocaleUpperCase(lang)`), and Portuguese capitals keep their
  accents: VERSÃO, PÁGINAS.
- A comparison's title keeps "crossbind vs <tool>", as developers write and search it, and a reason to pick a tool is a
  sentence about the reader: "Você quer o mesmo app também no celular."
- A link to a guide page names the page as its Brazilian Portuguese title does: "[Threads e
  workers](/guide/threads/)".
- Product UI labels stay as the product shows them in English: Settings › Accounts, "Release apps to testing tracks".
- Privacy, Terms and License are translated for information: each says "Esta tradução é apenas informativa; o texto
  vinculante é o original em inglês." (DocumentPage, from the page's `bindingInEnglish`), and its dates and periods
  are translated as written. The MIT License has no official Brazilian Portuguese translation; its copyright line
  keeps the notice and the names as written and says the rest as the footer does: Copyright (c) 2026 Buğra Sarı e
  quem contribui para o crossbind.

## Terms

On first use the English stays in parentheses when a reader may know only it: "pré-visualização (preview)". The
parentheses go in the first body sentence of a page that uses the term, never in a heading, a table cell or the
page's description. A term pt-br.react.dev keeps in English stays English: bundle, bundler, callback, framework, hook,
log, string, wrapper.

| English | Brazilian Portuguese |
|---|---|
| About panel (macOS) | painel Sobre |
| accelerator (a menu item's) | atalho de teclado: "os atalhos de teclado dos itens de menu" |
| access key (a storage's) | chave de acesso (f) |
| action sheet (Apple) | folha de ações |
| addon (Node-API) | addon (m): "um addon de Node-API" |
| agent (coding) | agente de programação; agente |
| amplification (XML entities) | amplificação: limite de amplificação |
| app | app (m), apps: "o app", "um app de desktop", as Apple and Google write it |
| app extension (Apple: a widget, a share extension) | extensão de app: "uma extensão de app do iOS, como um widget"; crossbind's extensions for apps are extensões de apps |
| App Review, TestFlight | as Apple names them: "depois do App Review", "pelo TestFlight" |
| area of use (a CRS's) | área de uso |
| array | array (m): "um array de JavaScript" |
| as is (a license's) | “NO ESTADO EM QUE SE ENCONTRA”, as Brazilian licenses write it |
| async function | função assíncrona |
| attack names (billion laughs, quadratic blowup) | as written: "o ataque billion laughs" |
| attribute (Rust; a GIS feature's; XML) | atributo; (attribute) on first use for Rust |
| Back (Android's) | botão Voltar, as Android names it: "o botão Voltar do Android"; a page takes it: "cuida do botão Voltar" |
| balloon (a Windows tray icon's notification) | balão: "um balão do ícone da bandeja" |
| band (a raster's) | banda |
| bind, bound (a C++ or Rust name) | expor ao JavaScript: "Os membros public são expostos ao JavaScript" |
| binding | binding (m): "os bindings gerados" |
| blob | blob (m) |
| bounding box | caixa delimitadora |
| bridge (generated) | ponte |
| browser engine, web engine | motor de navegador, motor web |
| bucket (R2's) | bucket (m), buckets |
| budget (an error budget) | margem de erro |
| buffer (memory) | buffer (m); in a title, memória: "Ponteiros e memória" |
| build (verb) | compilar |
| build (noun) | compilação |
| built-in target | alvo predefinido |
| bundle (a bundler's output), bundle id (Apple) | bundle (m), bundle ID: "a etapa de bundle" |
| bundler | bundler (m), as pt-br.react.dev keeps it |
| CA bundle | pacote de certificados de CA |
| cache | cache (m): "o cache" |
| cache miss | falha de cache |
| callback | callback (m) |
| Changelog | Notas de versão |
| certificate, certificate signing request (CSR) | certificado, solicitação de assinatura de certificado (CSR) |
| channel (an extension's: `app:part`, opened by the app) | canal (m): "o canal `app:part`" |
| check (one `crossbind doctor` runs); it passes | verificação; aprovada: "quando é aprovada" (VS Code, GitHub Docs) |
| checksum | soma de verificação |
| chroma subsampling | subamostragem de croma; (chroma subsampling) on first use |
| chunk (PNG) | chunk (m) |
| client component (React) | componente de cliente (Client Component) |
| climb, descent (a track's) | subida, descida |
| commit (a file to the repository) | incluir no repositório: "inclua-o no repositório" |
| compile (noun), compiler | compilação, compilador |
| config (a tool's) | configuração: "a configuração da ferramenta" |
| conformal, equal-area (projections) | conforme, equivalente |
| console | console (m) |
| constructor | construtor |
| consumer (a project that uses a library) | projeto que a usa: "um projeto que usa a biblioteca" |
| container | contêiner, as pt-br.react.dev writes it |
| contour lines | curvas de nível |
| contribution (to a channel) | contribuição |
| coordinate pair | {x}; {y}: a semicolon between the two, as each number takes a decimal comma |
| copyright notice, permission notice | aviso de copyright, aviso de permissão |
| coverage (GEOS, polygons that share borders) | cobertura; (coverage) on first use |
| crate | crate (m) |
| cross-origin isolation | isolamento entre origens |
| data files (assets) | arquivos de dados |
| dataset (GDAL) | conjunto de dados |
| debug build | compilação de depuração |
| decompress | descompactar |
| descriptor (an extension's) | descritor |
| destructor | destrutor |
| dev server | servidor de desenvolvimento |
| developer at the terminal (`api.config.write`, `openUrl`) | a pessoa, quem desenvolve; never o usuário, who is the app's user |
| device | dispositivo |
| dialog (a system's) | diálogo: "diálogos de abrir e de mensagem" |
| digest (a container image's) | digest (m): "fixada por digest" |
| digest (a hash function's output) | resumo; the function by its name: algoritmo de resumo |
| dictionary (compression) | dicionário |
| Docs | Documentação |
| driver (GDAL) | driver (m), as GIS software in Brazil names it |
| drop (files on a page) | soltar arquivos, as the heading; arquivos soltos: "recebe arquivos soltos" |
| effect (React) | Effect (m), as pt-br.react.dev writes React's own concept: "um Effect" |
| element (XML) | elemento |
| encoding (text), code page | codificação, página de código |
| endings (a language's file endings) | terminações: "os arquivos com as terminações dela" |
| entitlements (Apple) | entitlements (m): "os entitlements do app" |
| entity (XML) | entidade: entidade externa, entidade de parâmetro |
| entry (an extension's native code) | ponto de entrada |
| enum | enum (m): "o enum `GEOSBufCapStyles`" |
| escape hatch | saída de emergência, as pt-br.react.dev titles Escape Hatches |
| exception | exceção |
| executable | executável |
| exit code | código de saída (VS Code) |
| export sheet (iOS), save panel (macOS), save picker | painel de exportação, painel de salvamento, seletor de salvamento |
| extension | extensão |
| facade (a typed wrapper) | fachada: "uma fachada tipada" |
| feature (a GIS vector record) | feição, as QGIS names it in Brazil; never entidade, which is XML's |
| feature (a library's optional part) | feature (f), as Cargo's: "as features de uma biblioteca" |
| feature (Cargo) | feature (f): "as features do Cargo" |
| file extension | extensão de arquivo |
| file input (`<input type=file>`) | entrada de arquivo |
| fingerprint (a build's, a certificate's) | impressão digital |
| flag (compiler) | flag (f): "as flags do compilador" |
| footprint (a raster's) | área de cobertura |
| frame (HTML, a page's) | frame (m): "o frame superior da página" |
| frame (zstd) | quadro |
| framework | framework (m) |
| free (a license's: "free under the MIT license") | gratuito e livre, both, as the MIT license grants both: "você pode usá-lo de forma gratuita e livre sob a licença MIT"; beside "open source", gratuito alone: "gratuito e de código aberto" |
| free (a price: a Free plan, a free Personal Team) | gratuito |
| free (memory) | liberar |
| free function (C++) | função livre |
| garbage collector | coletor de lixo |
| garbled text | texto corrompido |
| geodesic, rhumb line | geodésica, loxodromia |
| geotransform (GDAL) | geotransformação |
| global shortcut | atalho global |
| glue code | código de ligação |
| Google sign-in | login do Google |
| graticule | gratícula |
| grid file (PROJ) | arquivo de grade |
| Guide | Guia |
| handle (a native object's) | handle (m) |
| handler (a parser's callback) | manipulador, as pt-br.react.dev translates it: manipulador de início |
| handshake (TLS) | handshake (m): "o handshake TLS" |
| hash | hash (m) |
| header (a file format's: JPEG, gzip, a blob's) | cabeçalho: "o cabeçalho JPEG" |
| header (C, C++) | arquivo de cabeçalho, always with "arquivo" |
| header (HTTP) | cabeçalho HTTP; a named one: os cabeçalhos COOP/COEP |
| heading (a direction) | rumo |
| heap (memory) | heap (m); the stack is pilha |
| held event, hold (an event) | evento retido; reter: "o C++ retém com `holdEvent`" |
| helpers (a module's) | funções auxiliares |
| hillshade | sombreamento |
| holder (of a role), hold (a role) | a extensão que ocupa o papel: "a extensão que ocupa o papel `page-navigation`"; to hold one is ocupar, to take one with `replaces` is assumir |
| hook | hook (m) |
| host (the machine a build runs on) | máquina: "uma compilação na máquina" |
| idempotent | idempotente |
| image (a container's) | imagem: imagem da toolchain |
| host (the app's native side) | host (m) |
| host (a server that serves the site) | servidor |
| hot reload | hot reload (m) |
| import (verb) | importar |
| in front (an app, a window) | em primeiro plano, for an app; da frente, for a window: "a janela da frente" |
| installer | instalador; setup program: programa de instalação |
| issue (GitHub) | issue (f): "abra uma issue" |
| issuer ID (App Store Connect) | ID do emissor (issuer ID) |
| JavaScript-only (a demo's) | Só JavaScript |
| keychain | chaveiro, as macOS names it in Brazil |
| launch (an app's), launch screen | inicialização, tela de inicialização: "as inicializações seguintes" |
| launcher (a program that starts another) | launcher (m) |
| layer (GIS) | camada |
| legacy provider (OpenSSL) | legacy provider, as OpenSSL names it |
| lesson, step (the tutorial's) | lição, passo |
| liability, liable | responsabilidade, ser responsável |
| library | biblioteca, never livraria |
| link (native code), linker | vincular, linker (m): "o código é vinculado" |
| listing (a store's) | página da loja |
| loader (JavaScript) | carregador: carregador JavaScript |
| lockfile | lockfile (m) |
| log (what a program writes) | log (m), as pt-br.react.dev keeps it; a log callback: callback de log |
| Mac | Mac (m): "em um Mac" |
| machine (a computer), VM | máquina: "esta máquina"; máquina virtual |
| Machine settings (~/.crossbind/config.json) | configurações locais |
| macro | macro (f) |
| main export (a package's) | exportação principal |
| main process (a desktop app's) | processo principal |
| menu bar (macOS) | barra de menus |
| metadata | metadados |
| Module (the reference page) | Module, the API's own name, as the page's title and its links' text |
| mount | montar |
| multithreaded, single-threaded | multithread, de uma só thread |
| mutex | mutex (m) |
| namespace (XML) | namespace (m) |
| native | nativo |
| native view | view nativa (f): "views nativas" |
| none (a value) | nenhum |
| northing | coordenada norte |
| notarize (Apple) | notarizar |
| notices (the license texts an app carries) | avisos: "os avisos de licença" |
| notification center (Apple) | central de notificações |
| optional (`std::optional`) | valor opcional; in a sample's title, optional: "Erros e optional" |
| out-parameter | parâmetro de saída |
| output (a run's) | saída |
| overlay (GEOS: intersection, union, difference) | sobreposição |
| overload | sobrecarga |
| overrides (crossbind.overrides.js) | substituições |
| overview (a raster's) | visão geral; (overview) on first use |
| Owner, Lens (EXIF) | Proprietário, Lente |
| package | pacote |
| packager (an extension's: it makes a form, as a `.dmg` or an MSIX package, from an output) | empacotador (m); the bundler stays bundler |
| page thread | thread da página |
| page update, update of the page | atualização da página |
| parent (a window's) | pai: "com um pai, a torna uma folha (sheet) do pai" |
| parse, parser | analisar, parser (m) |
| part (an app's, `app:part`) | parte (f): "uma parte nativa do app" |
| peer dependency | dependência peer |
| Personal Team (Apple) | Personal Team, as Apple names it |
| picker (a system's) | seletor: "o seletor de documentos do sistema" |
| pitfalls, Limits, Where to next (sections) | Armadilhas comuns, Limites, Próximos passos |
| plain Rust | Rust puro |
| playground | Playground (m), as TypeScript's and MDN's Portuguese pages keep it: the page's name, the navbar's label and a link to the page ("Experimente no Playground"); o playground, in lower case, in a running sentence; its address stays /pt-BR/playground/ |
| playbook (docs/playbooks) | playbook (m) |
| plugin | plugin (m) |
| pointer | ponteiro; a Git LFS pointer file: arquivo ponteiro do Git LFS |
| port (a crossbind port) | Not used since ADR-0021 (8 Dec 2026): biblioteca (f), bibliotecas; "bibliotecas do crossbind" where it must be told from another's. The guide page "Prebuilt libraries" is "Bibliotecas pré-compiladas". |
| post-quantum | pós-quântico |
| prebuilt | pré-compilado; in a short label: pronto ("16 bibliotecas prontas"); a ready-made library: biblioteca pronta para usar |
| predictor (compression) | preditor |
| prerelease | versão prévia (prerelease) |
| preview (a project's, in the crossbind app) | pré-visualização |
| privacy manifest (Apple) | manifesto de privacidade |
| private key, public key | chave privada, chave pública |
| probe (an end-to-end stand-in) | sonda: "a loja da sonda" |
| production | produção: "em produção" |
| progressive, baseline (JPEG) | progressivo, sequencial (baseline) |
| projection, projected CRS | projeção, CRS projetado |
| promise | promise (f): "uma promise" |
| prompt (the line a reader pastes into their agent) | the reader's own words to the agent, in você as the page is: "Leia as instruções em {url} e siga-as para adicionar o crossbind a este projeto."; the word itself: prompts (m), Prompts as a label |
| publish (to an app store) | publicar: "Publicar em lojas de apps"; enviar right after a publicar, as on the hero |
| public (a package's headers or API) | público; public and private stay as C++ keywords for members |
| publisher (a store's extension) | publicador |
| quick action (an app icon's) | ação rápida: "as ações rápidas do ícone de um app" |
| quit (an app) | encerrar; encerramento |
| raw pointer | ponteiro bruto |
| recipe | receita |
| registry (npm, crates.io, container images) | registro: o registro do npm, um registro de imagens |
| registry (the host's, `registry.events()`) | registro |
| release (a version) | versão |
| release (putting one out), GitHub release | publicação; release (f) do GitHub |
| release (to a store: `crossbind app release`) | lançar, lançamento: "lançar para todos" |
| release build | compilação de produção |
| release train | trem de versões |
| relief, shaded relief | relevo, relevo sombreado |
| repository | repositório |
| reproject, reprojection | reprojetar, reprojeção |
| required reason API (Apple) | API de motivo obrigatório (required reason API) |
| role (an extension's), replacement | papel; substituta: "uma substituta assume o papel `back`" |
| rollout's share (a staged rollout's) | parcela: "na parcela de um lançamento gradual" |
| rollout, staged rollout | lançamento, lançamento gradual |
| round trip (to the worker) | ida e volta |
| route handler (Next.js), server component (React) | manipulador de rota, componente de servidor |
| runner | executor |
| runtime (where code runs: a browser, Node.js) | ambiente de execução |
| runtime (the layer, run time) | tempo de execução |
| Runtime API (the page) | Runtime API |
| sample (the playground's) | exemplo; the Samples menu reads Exemplos |
| sandbox | sandbox (m); App Sandbox as Apple names it |
| SBOM | SBOM (m): "um SBOM" |
| scaffold, scaffolder | gerar, gerador |
| scene (iOS) | cena |
| secret (CI) | segredo, as GitHub's Portuguese docs write it |
| second (a run's time) | s, the SI symbol: "Tempo 1,2 s" |
| self-signed | autoassinado |
| service account | conta de serviço |
| share extension (Apple) | extensão de compartilhamento |
| shell (a desktop's: open, reveal, trash) | shell (m): "as funções do shell" |
| shell (a polygon's outer ring) | anel externo |
| ship | publicar; incluir for files a package carries |
| sign in, sign out | entrar, sair: "Entrar com o GitHub" |
| sign-in (a way to sign in: GitHub, Apple) | forma de login |
| skill | skill (f): "a skill do crossbind" |
| slice (Rust) | slice (m) |
| sliver (a thin gap or overlap) | lasca |
| slot (a pointer's, a module's) | slot (m): o slot do ponteiro |
| snapshot (a preview's web build) | snapshot (m) |
| spatial index, spatial filter | índice espacial, filtro espacial |
| spec (a Nitro Module's) | spec (f): "uma spec em TypeScript" |
| specifier (an import's) | especificador de módulo |
| stack (memory) | pilha |
| staging folder | pasta de preparação |
| standalone package | pacote standalone |
| staple (Apple's notarization ticket) | anexar o ticket |
| start at login | iniciar com o sistema: "um app que inicie com o sistema" |
| static export (Next.js) | exportação estática |
| static library (a .a archive) | biblioteca estática |
| status tray (Linux) | bandeja de status |
| store review | revisão da loja |
| stream (data) | stream (m): "por streams" |
| streaming compile (wasm) | compilação em streaming (streaming compile) |
| string | string (f): "uma string", as pt-br.react.dev keeps it |
| struct (C, C++) | struct (f): "uma struct de C"; a class is classe |
| sublicense | sublicenciar |
| submission (a store's) | envio |
| tarball | tarball (m) |
| target | alvo: "a plataforma-alvo" |
| team (Apple) | equipe de desenvolvimento |
| template (C++) | template (m) |
| template (create-crossbind) | modelo: "Comece com um modelo" |
| tenant | locatário |
| test card (an image) | imagem de teste |
| tester | quem testa o app; as a group, o grupo de teste; as Google Play's own word, testadores |
| third-party | de terceiros |
| thread, main thread | thread (f), thread principal |
| tiepoint (GeoTIFF) | ponto de amarração |
| tile (an image's, a map's) | bloco; a web map's tiles: tiles (m) |
| token | token (m) |
| tool (a project's: Vite, Rsbuild, webpack…) | ferramenta: "a ferramenta do projeto" |
| tool image (Rust's) | imagem de ferramenta |
| toolchain | toolchain (f): "a toolchain do Rust" |
| tooltip | dica de ferramenta |
| top frame | frame superior |
| track (Google Play) | faixa, as Google Play names it: faixa de teste, faixa de produção |
| track (GPS, GPX) | trajeto; a route is rota, a waypoint ponto de passagem |
| transliterate | transliterar |
| tray icon | ícone na bandeja |
| Try it (the tutorial's) | Experimente |
| Tutorial | Tutorial |
| umbrella package | pacote guarda-chuva |
| uncaught (an error) | não capturado |
| union (C) | union (f): "a union `PJ_COORD`" |
| upload, upload key | enviar, envio; chave de upload, as Google Play names it |
| updater | atualizador |
| upstream | upstream |
| usage description (Info.plist) | descrição de uso |
| user activity (Apple) | atividade de usuário |
| variadic | variádica: "uma função variádica" |
| variant (a library's) | variante |
| vendored copy (a library's) | cópia embutida: "as cópias que elas embutem" |
| viewshed | área de visibilidade |
| warm cache | cache quente |
| warning; problem (what a check finds) | aviso; problema (VS Code) |
| warranty | garantia |
| webview | webview (f) |
| well-formed (XML) | bem formado |
| worker, worker mode | worker (m), modo worker |
| workflow, job (GitHub Actions) | workflow (m), job (m) |
| workspace (npm, pnpm) | workspace (m) |
| workspace root | raiz do workspace |
| wrapper | wrapper (m): "um pequeno wrapper" |

## Release notes

A translated note, releases/crossbind/pt-BR/<version>.md, keeps its English block for block: the same headings,
paragraphs, list items and code blocks, and each inline code span and link target as written (test/changelog.test.mjs
checks). A bold lead-in is translated with its sentence. The headings read:

| English | Brazilian Portuguese |
|---|---|
| Highlights | Destaques |
| Breaking changes | Mudanças incompatíveis |
| Migration notes | Notas de migração |
| Fixes | Correções |
| Known limitations | Limitações conhecidas |
| None. / None known. | Nenhum., Nenhuma. by the heading's noun / Nenhuma conhecida. |
| What is in it, Upgrading (entries before the notes) | O que inclui, Atualização |
