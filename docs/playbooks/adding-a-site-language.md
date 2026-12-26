# Playbook — Add a language to crossbind.dev

> **Site maintainer** — Use this workflow to put crossbind.dev in another language, or to bring a language up to date
> after the English changed.

## Goal

The site in the language, whole: every page under `/<code>/`, the demo apps' and the playground's words, the share
image and a translation of every changelog section. A language joins the site only once all of it is translated, and
the site's tests fail on a string that is missing or older than its English, so a reader never lands on a page that is
half in the language and a language never falls behind the English.

Turkish (`tr`) is the reference language: a new language mirrors its catalogs, `src/i18n/tr/` in `landing/`,
`tooling/learn/` (the lessons, which the crossbind app shows too) and `app/` (the app's own words), file for file and
key for key. `scripts/site/i18n.mjs` does the bookkeeping; the translation and its checks are yours.

## When to use

- A new language: all of the steps below, in one pull request.
- The English changed (a page, a component's words, a release note): the tests name what each language lacks. Update
  Turkish first, in the catalog of the page or component that changed, then every other language with `keys` and
  `write` (step 3), in the same commit as the English.

## 1. Before the first string

- **The code.** Two letters, and a region where the language needs one: `ja`, `zh-CN`, `pt-BR`. It names the folder
  (`src/i18n/<code>/` in `landing/`, `tooling/learn/` and `app/`), the address (`/<code>/`), the release notes (`releases/crossbind/<code>/`) and the
  playground's sign-in return (`playground-<code>`).
- **The locale** that writes the language's numbers and dates, `LANGUAGES`' `locale`: `ja-JP`, `zh-CN`, `pt-BR`.
- **Script.** The site's font, Geist, has Latin, Latin Extended, Cyrillic and Vietnamese letters:
  `landing/src/fonts.css` gives each subset its own face, whose `unicode-range` has a page download the Cyrillic files
  only where it shows Cyrillic, as Russian does, and the Vietnamese ones only where it shows Vietnamese letters. A
  language in another script names
  system fonts for it in `SCRIPT_FACES` in `landing/src/theme.js` (a font for Chinese, Japanese or Korean is several
  megabytes to download). The page's `lang`, which the site sets, picks the right glyphs where scripts share code
  points. Arabic has a web font instead, Readex Pro, self-hosted from `@fontsource-variable/readex-pro` as Geist is:
  `landing/src/fonts.css` gives its Arabic letters alone a face, whose `unicode-range` has a page download it only
  where the page shows Arabic, and the font stacks in `landing/src/theme.js` name it after Geist. Arabic's letters rise
  above and hang below Latin's, so its headlines take a line-height of 1.2 and none of its headings the site's tracking
  (`:lang(ar)` in `landing/src/styles.css`). Its locale decides its digits, `ar` writing 12,345.6 and `ar-EG`
  ١٢٬٣٤٥٫٦, and its comma and semicolon, ، and ؛, go in `SEPARATORS`.
- **Separators.** What the code writes between the parts it joins comes from `SEPARATORS` in
  `tooling/learn/src/i18n/languages.js`: between a list's items, between the parts of one description, where English puts a
  semicolon, between a label and its value, after a sentence that another follows, and between two words. A language
  whose marks differ from English's gives its own there: Chinese writes 、，；：。 and no space, so its hero headline's
  two parts join with none, and French puts a narrow no-break space (U+202F) before its semicolon and a no-break space
  (U+00A0) before its colon. A demo joins what it shows by `separatorsOf(lang)`, never by a written `', '` or `': '`;
  a landing test fails on one.
- **Direction.** A language whose script runs from the right, as Arabic, Hebrew and Persian do, takes `dir: 'rtl'` in
  `LANGUAGES`: its pages carry `dir="rtl"`, as the 404 page `scaffold` writes does, and lay out from the right, as the
  site's styles say start and end, never left and right (`margin-inline-start`, `inset-inline-end`,
  `text-align: start`); a style added later does the same. What reads left to right in every language stays so, each
  a run of its own: code, commands, file and package names, versions and addresses (`pre`, `code` and the `.ltr`
  class), and a chart keeps its picture's sides. An arrow the code draws along the line turns round (`.flips`); one in
  a catalog string is the translation's to write, ← where the English has →. On such a page a filled-in value and an
  inline code span are runs of their own (between U+2068 and U+2069), so a name, a number or a list keeps its order in
  the sentence. A term the translation leaves in Latin letters and that ends in a sign, as `C++` and `Node.js 24.20+` do,
  shows the sign at its left (++C) unless a left-to-right mark (U+200E) follows it, which the translation writes there
  and `write` keeps as its escape. Before the translation exists, `check-overflow.mjs --rtl` (step 6) lays the English
  pages out from the right, to show what the layout still lacks.
- **Plurals.** A page marks a count's noun with its English singular and plural, `plural('{count} file', '{count}
  files')`, and the count takes one of their translations by the language's rule (`isSingular` in
  `tooling/learn/src/i18n/languages.js`). A language with more forms (Arabic, Russian, Polish) is named in `PLURAL_FORMS` there
  before its first string. Its catalog then holds each count's forms under the English plural, one for each of the
  language's CLDR plural categories (Arabic's zero, one, two, few, many and other), each keeping `{count}`: `keys` asks
  for them, `write` refuses a form that is missing or loses a placeholder, and the site picks the count's own form by
  `Intl.PluralRules`, never another in its place. Spanish, French, Italian and Brazilian Portuguese keep their two: their CLDR
  `many` is for round millions alone. A count a page does not mark, as `{count} vertices` or `and {count} more`, is one
  string in every language; where the language's words agree with the number, mark it with `plural()` before
  translating it.

## 2. Start the language and decide its words

```bash
node scripts/site/i18n.mjs scaffold <code>
node scripts/site/i18n.mjs status <code>
```

`scaffold` writes the language's index modules, copies of Turkish's, its `GLOSSARY.md` with every term Turkish decided
and no answer yet, and `landing/public/<code>/404.html` in English to translate. `status` lists each catalog with the
strings and words it lacks, the release notes to translate and the wiring still to do.

Fill in `GLOSSARY.md` before translating, and add a term to it before the first page that uses it. Its **Voice** says,
each with an example:

- which variety of the language the site writes, where it has several, and the locale that writes its numbers: Spanish
  writes one Spanish that every country uses, with `es` (1234 and 12.345,6), not Spain's `es-ES` or Latin America's
  `es-419` (1,234 and 12,345.6) alone; French writes France's, with `fr` (1 234 grouped by U+202F, 65 %), as Belgium
  does, not Canada's `fr-CA` (grouped by U+00A0) or Switzerland's `fr-CH` (65%); Arabic writes Modern Standard Arabic,
  which every Arabic-reading country reads, with `ar` (Latin digits, 12,345.6), not Egypt's `ar-EG` or Saudi Arabia's
  `ar-SA` (١٢٬٣٤٥٫٦);
- how the site addresses the reader, buttons included, how a control that acts in a tool is labelled, and how prose
  names one: Japanese quotes it in 「」, as in もう一度「実行」を押してください; German says du, as de.react.dev and Astro's
  German docs do, and labels every button in the infinitive (Ausführen, Loslegen); French says vous, as fr.react.dev,
  fr.vuejs.org and MDN's French pages do, and names a control in « »: Cliquez à nouveau sur « Exécuter »; Arabic
  addresses nobody with a gendered verb, as Microsoft's Arabic style guide asks, writing يمكنك with a verbal noun or
  the passive (يمكنك إضافة C++ و Rust، يُضاف), labels a button with a verbal noun (تشغيل) and names it in « »:
  يمكنك النقر على «تشغيل»; Indonesian says Anda, as id.react.dev's glossary and Microsoft's Indonesian style guide do,
  labels a button with the imperative (Jalankan, Salin) and names it in “ ”: Tekan “Jalankan” lagi; Russian says вы in
  lower case, as ru.react.dev does, labels a button in the infinitive (Запустить, Копировать) and names it in « »:
  нажмите «Запустить» ещё раз; Korean writes 합니다체 and asks in ~하세요, as ko.react.dev and MDN's Korean pages do,
  leaves the reader unnamed (never 당신), labels a control in a tool with a noun (실행, 복사) and an invitation with a
  noun in ~하기 (시작하기), and names a control by its label and what it is: 실행 버튼을 다시 누르세요; Vietnamese says
  bạn, as Microsoft's Vietnamese style guide and Vue's Vietnamese docs do, labels a button with a verb (Chạy, Sao chép)
  and names it in “ ”: Nhấn “Chạy” lần nữa; Italian says tu, as Microsoft's Italian style guide and it.react.dev do,
  labels a button in the imperative (Esegui, Copia) and names it in « »: premi di nuovo «Esegui»; Traditional Chinese
  says 你, never 您, as MDN's Traditional Chinese guide and zh-hant.react.dev do, labels a control in a tool with the
  bare verb (執行, 複製) and names it in 「」: 再按一次「執行」; Polish says ty, its pronoun in capitals where it is
  written (Ty, Twój), as Microsoft's Polish style guide, Firefox and Google write it, labels a button in the imperative
  (Uruchom, Kopiuj) and names it by what it is and its label in „ ”: naciśnij przycisk „Uruchom” jeszcze raz;
- how a word for people takes grammatical gender, where the language gives it one: Spanish names people without one
  where a natural wording exists ("quienes la prueban" for testers) and takes the generic masculine elsewhere; French
  does the same and writes no point médian ("les personnes qui testent l’app"); Italian does the same, a neutral wording
  first as Microsoft's Italian style guide gives it ("chi testa l’app"), and writes neither a doubled form nor ə; Polish
  does the same ("dla osób, które nie chcą programu instalacyjnego"), keeps Google Play Console's testerzy for a
  testing track's testers, and gives the reader no gender either, with no past tense of ty, as Microsoft's Polish
  style guide asks ("Nie pamiętasz hasła?"); Arabic names people in the plural
  (المطورون) or by what they do (من يختبرون التطبيق), never with a slash;
- what stays as written: code, the comments in code, commands, file, package and API names, config keys, and a
  product's own labels as the product shows them, quoted as the language quotes a control: German writes „Settings“ ›
  „Accounts“ and Arabic «Settings» › «Accounts»;
- which developer terms stay English and which are translated (binding, worker, hook, bundler, header...), following
  an established developer documentation glossary in the language where there is one, and a glossary's entry for its
  own sense alone: Indonesian takes Microsoft's pustaka and kerangka kerja, but keeps thread, as Microsoft's alur is a
  flow; Russian takes ru.react.dev's хук, колбэк and бандлер, and MDN's term where ru.react.dev has none, as
  Microsoft's обработчик is an event handler; Vietnamese writes them as Vue's Vietnamese docs do, an everyday concept
  in Vietnamese (thư viện, trình duyệt) and the words its developers say in English as they are (file, build, package,
  cache, thread), as Microsoft's tệp, bản dựng and bộ đệm ẩn are not what they say; Italian keeps the terms it.react.dev
  keeps (hook, callback, bundler) and takes Microsoft's where its developers say them (file di intestazione, gestore);
  Traditional Chinese writes Taiwan's words (程式碼, 檔案, 預設), never the mainland's, and takes the term MDN's
  Traditional Chinese pages write (函式庫, 綁定, 除錯), Microsoft's only where they have none, as its 程式庫 and 繫結
  are not what Taiwan's developers write; Polish takes pl.react.dev's term where its glossary has one (hook, funkcja
  zwrotna) and keeps the words its developers say in English as Polish nouns (binding, bindingu; worker, workera),
  never Microsoft's struktura, punkt zaczepienia or proces roboczy for a framework, a hook or a worker;
- how the language attaches its grammar to a name or an English term, and that a placeholder never takes it: word the
  sentence so `{count}` or `{name}` stands alone. Where nouns have a gender, each English term that stays takes one
  article and plural, given in the glossary: German's das Binding, die Bindings and die README. French elides de and
  le before a vowel, so a placeholder takes neither: "la bibliothèque {name}", never "de {name}". Arabic joins no prefix
  (ال، و، ب، ل) to a Latin word, inline code or a placeholder: و stands apart (Vite و Rollup), ب and ل take an Arabic
  word between (باستخدام Vite، لمكتبة {name}), and ال gives way to a noun that says what the name is (الدالة
  `initNative`). Indonesian hangs no affix and no -nya on one: "pustaka {name}", never "{name}-nya". Korean's particle
  takes the form the word before it is read with (React를, Electron을, zlib은: zlib is read 지립), a noun stands
  between where the reading is unsure (COOP/COEP 헤더를), and a placeholder takes a particle of one form (에, 의) or a
  noun between: "{name} 라이브러리를"; Polish gives a name no ending, as Microsoft's Polish style guide asks: a noun
  that says what it is takes the case (bibliotekę React, w systemie Android, z narzędziem Vite), and a placeholder
  takes one too: "w bibliotece {name}";
- whether a space stands where the language's script meets a Latin word, a number, inline code or a placeholder:
  Japanese puts a half-width space there, as Microsoft's style guide and the React, Vue and Vite Japanese docs do
  (crossbind で構築, 3 件), and none beside its full-width punctuation;
- spellings the language's own guides disagree on, decided once with the source named: Japanese keeps Microsoft's long
  vowels (ユーザー, ライブラリ) and writes katakana compounds solid, as the React and Vue Japanese docs do (ヘッダーファイル),
  where Microsoft's guide spaces them; German hyphenates a compound through all its parts (React-Native-App,
  Node-API-Add-on), as its official rules of 2024 do, where Microsoft's guide keeps a product name whole; Russian
  writes ё wherever it is read (всё, ещё), as ru.react.dev's rules do, where Microsoft's guide writes е;
- numbers, dates, punctuation and quotation marks the language's way, and what stands in for English's semicolon and
  dash: Japanese writes 、。（） and 「」, 。 for a semicolon, and ： between a name and what it says of it; French puts a
  no-break space (U+00A0) before a colon and inside « », and a narrow one (U+202F) before ; ! ?; Arabic writes ، ؛ ؟
  and « », and a dash between clauses becomes ، or a colon; Russian puts a no-break space before its em dash (Файл —
  это…) and writes « » with „ “ inside them; Polish writes „ ” with « » inside them and an en dash with a space on each
  side between clauses, and keeps a one-letter word (a, i, o, u, w, z) off a line's end with a no-break space, which
  the site sets as a Polish catalog loads (`typeset` in `tooling/learn/src/i18n/languages.js`), so the catalogs keep plain spaces;
- the apostrophe, where the language writes one and its guides differ, straight or typographic, decided once: French
  writes ’, as fr.react.dev does, and the guide's search reads ' and ’ alike (`landing/src/guide/search.js`);
- how a count's noun takes its number where the site parts from CLDR's plural rule: CLDR files a Brazilian Portuguese 0
  with 1 and usage is split, but the site writes "0 arquivos", so `isSingular` in `tooling/learn/src/i18n/languages.js` takes 0
  as plural for `pt-BR` (`ZERO_IS_PLURAL`), and "1,5 hora" keeps CLDR's singular. A language that writes its plural
  forms (step 1) gives an example of each, every one with its number: Polish 1 plik, 2 pliki, 5 plików and 1,5 pliku;
  Russian 1 файл, 2 файла, 5 файлов, 0 файлов and 1,5 файла;
  Arabic writes one and two in words, keeping the number in parentheses as Android's own strings do: 0 ملف، ملف واحد
  (1)، ملفان (2)، 3 ملفات، 11 ملفًا، 100 ملف;
- the counter a counted noun takes, where the language counts with counters: Japanese writes 3 件 for results, 12 行
  for lines and 2 個 for files and packages, and as it has one plural form, its singular entry reads as the plural;
  Korean puts the noun first and joins the counter to the number (파일 3개, 12줄, 결과 3건), and with one plural form
  too, its singular entry reads as the plural;
- the headline in two parts, in the language's own word order. The second part receives the accent. Each part
  stays together while it fits and occupies one line in the share image, which scales down to 40 px. Check the
  platform band at 1280 × 800 and 1366 × 768 with `scripts/site/check-overflow.mjs`.
- where a line may break. Chinese and Japanese join the two parts without a space and allow wrapping within a part
  on narrow screens. Korean spaces its words, yet a browser breaks it between any
  two syllables too (데스|크톱), so its pages break at spaces alone, as Apple's Korean site does: `word-break: keep-all`
  under `:lang(ko)` in `landing/src/styles.css`, where a word wider than its box still breaks;
- upper case through the page's language (`toLocaleUpperCase(lang)`): German's ß becomes SS (SCHLIESSEN), and French
  keeps its accents (ÉTAPE, À CÔTÉ). Arabic has no letter case, so an English label in capitals is plain Arabic
  (المستند for THE DOCUMENT);
- place names in sample data: the language's own name where it has one, every other as written: German writes Peking
  and Tokio, and Mumbai as it is, and Arabic بكين and طوكيو;
- Privacy, Terms and License: translated for information, the English being binding, which the page says.

## 3. Translate the catalogs

For each catalog `status` lists:

```bash
node scripts/site/i18n.mjs keys <code> guide/quick-start.js > keys.json
# translations.json: an array in the order of keys.json; null keeps a string as written
node scripts/site/i18n.mjs write <code> guide/quick-start.js translations.json
```

`write` refuses a translation that loses a placeholder, an inline code span or a link target, names it and writes
nothing. It writes a no-break space or another character a reader cannot see as its escape, so the catalog shows it.

- A sentence with release data in it (a version, a count, the npm tag) is a template: translate the template, keep its
  placeholders, and translate the sentence a stable release shows as well as the beta one.
- A link keeps its target; its text names the page as the page's translated title does.
- A line break in a string (`\n`) is one the layout uses, as the hero's headline does: put it where the language's
  word order breaks the line.
- A tight spot is written to its space, not word for word: buttons, menu items, the playground's Samples menu (21
  characters at most, which a test holds; a full-width character takes the room of two, which the test does not count,
  so check the menu open in a screenshot), and the hero's headline, each part of which the share image draws on one
  line.

## 4. Translate the release notes

```bash
node scripts/site/i18n.mjs notes <code> notes-<code>
# translate each file in place: the summary line, then the body, block for block
node scripts/site/i18n.mjs note <code> notes-<code>
```

A translation keeps its English's blocks: the same headings, as `GLOSSARY.md`'s Release notes table names them, the
same paragraphs, list items and code blocks, and every inline code span and link target. `note` writes
`releases/crossbind/<code>/<version>.md` with `translates:`, the hash of the English it translates, so an edit to the
English later names the translation again. A new release's note is translated into every language in the note's own
commit (`releasing-crossbind.md`).

## 5. Wire it up

- `tooling/learn/src/i18n/languages.js`: the language in `LANGUAGES` (`code`, its name in its own language, `locale`,
  `dir: 'rtl'` where its script runs from the right, and `catchall` where the language has pages for more than one
  region: the hreflang its pages also answer to, for its readers in the other regions, as `zh-Hant` for `zh-TW` takes a
  Traditional Chinese reader in Hong Kong there), where a landing test shows: English first, then the others by
  their own names as `Intl.Collator('und')` sorts them, the order of the language menu (English · Bahasa Indonesia ·
  Deutsch · Español · Français · Italiano · Polski · Português (Brasil) · Tiếng Việt · Türkçe · Русский · العربية ·
  한국어 · 日本語 · 简体中文 · 繁體中文).
  And in the `LOADERS` of `landing/src/i18n/index.js` and `app/src/i18n/index.js`, quoted where the code has a region: `'zh-CN': () => import('./zh-CN/index.js')`.
- `app/system-texts.mjs`: the language's `system.js`, whose texts the build writes into the app for the system to show.
- `app/store/`: the language's folder in each store, named as the store names it, with the listing's texts, the release
  notes and the pictures. `pnpm --filter @crossbind/app exec crossbind store app-store`, `google-play` and
  `microsoft-store` tell what a store would refuse, and send nothing.
- crossbind cloud, whose repository is its own: the sign-in page and the code's mail take the app's language from
  `tooling/cloud/worker/i18n/`.
- `tooling/cloud-contracts/account.js`: the code in `PLAYGROUND_LANGUAGES`, so a sign-in from the language's playground
  comes back to it.
- `landing/public/<code>/404.html`: its title, sentence and link in the language.
- The share image, once the site is prepared (`pnpm --filter @crossbind/landing dev` or `build`):
  `node scripts/site/render-share-image.mjs <code>` writes `landing/public/<code>/og.png` and fails when the words do
  not fit.
- `landing/test/i18n.test.mjs` holds each language's headline, page title and share image text to one
  wording: add the language to the Spanish and Turkish test, where the title and the share image text read the
  headline as written, as French is, with its no-break space before the share image text's colon, or give it a test of
  its own, as Chinese has.
- `node scripts/site/i18n.mjs status <code>`: every box ticked.

## 6. Check

```bash
pnpm --filter @crossbind/landing test
pnpm --filter @crossbind/landing build
node scripts/site/check-site-links.mjs landing/dist
```

CI runs the site's tests and build on an offline fixture of an older release, where pages show sentences the live
release does not; run them there too, then prepare from the live release again:

```bash
cd landing
CROSSBIND_SITE_RELEASE_FIXTURE=../scripts/release/test/fixtures/site-release/beta.json \
    node ../scripts/site/prepare-site.mjs --config ./release.config.js --out-dir ./generated
pnpm test
node ../scripts/site/prepare-site.mjs --config ./release.config.js --out-dir ./generated
```

Then look at the language: serve the build (`pnpm --filter @crossbind/landing preview`) and run

```bash
node scripts/site/check-overflow.mjs http://localhost:4173 overflow-<code> /<code>/ /<code>/guide/quick-start/ \
    /<code>/playground/ /<code>/ports/ /<code>/extensions/ /<code>/examples/
```

which fails where a page scrolls sideways or a text runs out of its box, at eight widths from a phone's to a large
desktop's, and saves a screenshot of each. Read the home page, the navbar with its menus open, a guide page, the
playground and a library's page in the screenshots at 320 and 1366 pixels wide, beside the English. A right-to-left
page is held to its left edge as well.

## 7. Ship

- crossbind cloud first: a page in the language sends a sign-in back to `playground-<code>`, which an older cloud
  does not know, so deploy the Worker with the new `PLAYGROUND_LANGUAGES` before the site.
- One pull request for the language. From then on, a change to the site's English, and every release note, changes
  every language in the same commit.
