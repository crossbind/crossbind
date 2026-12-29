# German glossary

How the site speaks German. Every German string follows it, and a new term is added here before a page uses it.
Microsoft's German localization style guide (aka.ms/german-styleguide) is the base for gender-neutral wording,
compounds and spelling after the official rules of 2024 (Amtliches Regelwerk des Rats für deutsche Rechtschreibung);
the reader is addressed as de.react.dev and Astro's German docs address theirs; Duden gives a loanword's article and
plural where it lists the word.

## Voice

- Germany's German, which every German-speaking reader reads every day, with the locale `de`, the language's own (the
  same output as `de-DE`): 1.234, 12.345,6, 1,2 MB, 65 %, 30. November 2026, and ß (schließen, Straße). Never
  Austria's forms (`de-AT`: 1 234, Jänner) nor Switzerland's (`de-CH`: 1'234, 12'345.6, ss for ß). German-speaking
  developers on GitHub live 79% in Germany, 12% in Switzerland and 9% in Austria (GitHub Innovation Graph, 2026 Q2).
- The reader is "du", in lower case, with dein and dir, as de.react.dev and Astro's German docs write: "Füge bei Bedarf
  C++ und Rust hinzu." Microsoft's guide, MDN and Google's German docs write Sie; the site does not.
- Every button and link label is the infinitive, as German interfaces write them, whether it acts in a tool
  (Ausführen, Kopieren, Schließen, Zurücksetzen, Anmelden) or invites the reader (Loslegen, Anleitung lesen, Im
  Playground ausprobieren). Prose names a control as it reads, in quotation marks: Klicke noch einmal auf „Ausführen“.
  A demo's title is an infinitive as well: „Die Kodierungen lesen, die TextDecoder ablehnt“.
- People are named without a gender wherever a natural wording exists, as Microsoft's guide asks: "Mitwirkende"
  (contributors), "wer die App testet" (testers), "wer die App nutzt" (its users), "selbst" (yourself), "das Team".
  Where no wording reads naturally, the generic masculine: Nutzer, Entwickler. Never a gender star, colon, underscore
  or capital I (Nutzer*innen, Nutzer:innen, Nutzer_innen, NutzerInnen), nor a paired form (Entwicklerinnen und
  Entwickler). A compound keeps its usual stem: Entwicklerkonto, Benutzername.
- Code is never translated, its comments and strings included. Commands, file names, package names, API names and
  config keys stay as they are, and so does the hero's terminal.
- An English term that stays takes the article and the plural this glossary gives it: der Bundler (die Bundler), das
  Binding (die Bindings), die App (die Apps), der Worker (die Worker), das Crate (die Crates), das Repository (die
  Repositorys). A product or library name takes none: "crossbind baut …", "mit SQLite", "in Vite". A name in inline
  code follows the noun that says what it is: die Datei `crossbind.config.js`, die Funktion `initNative`.
- An English verb takes German endings (Amtliches Regelwerk 2024): committen, committet, gepusht, geparst; an English
  verb and particle keep the particle in lower case: Add-on, Roll-out.
- A compound with a name, an abbreviation, a symbol or a number in it, or with an English term of several words, is
  hyphenated through all its parts (Durchkopplung, Amtliches Regelwerk §§ 40, 44, 50): C++-Bibliothek,
  React-Native-App, npm-Paket, Node-API-Add-on, crossbind-App, WASI-0.3-Befehl, Pull-Request-Text. Microsoft's guide
  keeps a product name whole before the hyphen (Visual Studio-Plug-in); the site follows the official rules. An English
  word and a German word join with a hyphen (Header-Datei, Worker-Modus, Build-Ziel), as Microsoft's guide joins mixed
  compounds; established words stay solid (Quellcode, Webseite).
- A placeholder never takes an ending or an article that depends on its value: word the sentence so the value stands
  alone ("{count} fertige Bibliotheken", "die Bibliothek {name}", "von {name}"), never "{name}s".
- A sentence with release data in it (a version, a count, the npm tag, a row only a published package brings) is a
  template in the page's source, `fill('…', values)`, and the catalog keys the template: translate the template, keep
  every placeholder, and translate the sentence a stable release shows as well as the beta one.
- Numbers and dates are written the `de` way: a decimal comma (1,2 MB, 1,2 s), a point between thousands from four
  digits up (1.234), a no-break space before the percent sign (65 %, as `Intl.NumberFormat('de')` writes it),
  "30. November 2026". A version keeps its points: WASI 0.3, 2.0.0-beta.85. A coordinate pair is '{x}; {y}', as each
  number takes a decimal comma. A size keeps its multiplication sign between spaces (1024 × 1024), and a ratio is
  written with -mal: "etwa 10-mal so lange", "etwa 34-mal langsamer".
- Quotation marks are „these“, with ‚these‘ inside them. A dash is the en dash with a space on each side – as here;
  never the em dash.
- A count's noun follows CLDR's German rule, which the site's `isSingular` keeps: 1 is singular, 0 and 1,5 are plural:
  "1 Datei", "0 Dateien", "1,5 Stunden".
- A heading or a title capitalizes its first word and every noun, as German spelling does: "Schnellstart", "Threads
  und Worker", "Zeiger und Speicher".
- A comparison's title writes "crossbind vs. <tool>", with the point Duden gives „vs.“. A reason to pick a tool is a
  whole sentence in du: "Du willst dieselbe App auch auf Smartphones." After a tool's name it reads "passt, wenn …".
- The headline reads "Die plattformübergreifende\nToolchain für JavaScript".
- The three claims are "Dein Stack bleibt", "C++ & Rust ohne Bindings" and "In Stores veröffentlichen".
- Upper case goes through the page's language (`toLocaleUpperCase(lang)`): ß becomes SS, umlauts stay: SCHLIESSEN,
  ÜBERSICHT.
- A link to a guide page names the page as its German title does: "[Threads und Worker](/guide/threads/)".
- Product UI labels stay as the product shows them in English, each in quotation marks, a path's steps joined by ›:
  „Settings“ › „Accounts“ › „Manage Certificates“, „Release apps to testing tracks“. So do the menus the app host
  makes itself, which it names in English: die Menüs „Edit“, „View“ und „Window“.
- The prompt a reader pastes into their agent is in du too, as Microsoft's guide writes prompts to an AI: "Lies die
  Anleitung unter {url} und befolge sie, um crossbind zu diesem Projekt hinzuzufügen."
- Privacy, Terms and License are translated for information: each says "Diese Übersetzung dient nur zur Information;
  verbindlich ist der englische Text." (DocumentPage, from the page's `bindingInEnglish`), and its dates and periods
  are translated as written. The MIT License has no official German translation; its copyright line keeps the notice
  and the names as written and says the rest as the footer does: Copyright (c) 2026 Buğra Sarı und die
  crossbind-Mitwirkenden.

## Terms

On first use the English stays in parentheses when a reader may know only it: "Verschneidung (Overlay)". The
parentheses go in the first body sentence of a page that uses the term, never in a heading, a table cell or the
page's description. A term German developers use in English stays English, with its article and plural: der Build,
der Bundler, das Binding, der Callback, das Framework, der Hook, der String, der Worker.

| English | German |
|---|---|
| About panel (macOS) | Fenster „Über“ |
| accelerator (a menu item's) | Tastenkürzel (das): "deren Tastenkürzel die Seite ändern darf" |
| access key (a storage's) | Zugriffsschlüssel (der) |
| action sheet (Apple) | Action Sheet (das), Action Sheets |
| addon (Node-API) | Add-on (das), Add-ons: Node-API-Add-on |
| agent (coding) | Coding-Agent (der), Coding-Agenten; Agent |
| allowlist | Allowlist (die): "Eine URL-Allowlist mit dem eigenen Parser von libcurl" |
| ambient module (TypeScript) | Ambient-Modul (das) |
| amplification (XML entities) | Verstärkung: Verstärkungsgrenze |
| app | App (die), Apps: "die App", "eine Desktop-App" |
| App Group (Apple) | App Group (die), as Apple names it |
| App Review, Data safety, required reason API (the stores' own names) | as written: "die Angaben für Data safety" |
| Apple ID, Apple Account | Apple-ID (die); Apple Account (der) where the English uses Apple's newer name |
| area of use (a CRS's) | Gültigkeitsbereich |
| array | Array (das), Arrays: "ein JavaScript-Array" |
| as is (a license's) | „wie besehen“: "DIE SOFTWARE WIRD „WIE BESEHEN“ BEREITGESTELLT" |
| attack names (billion laughs, quadratic blowup) | as written, hyphenated in a compound: "der Billion-Laughs-Angriff" |
| attribute (Rust; a GIS feature's; XML) | Attribut (das); (attribute) on first use for Rust |
| autolinking (React Native) | Autolinking (das) |
| Back (Android's) | Zurück-Taste: "die Zurück-Taste von Android"; a page takes it: übernehmen |
| backslash | Backslash (der): "0x5C, dem Backslash-Byte" |
| balloon (a Windows tray icon's notification) | Sprechblase: "eine Sprechblase des Tray-Symbols" |
| band (a raster's) | Band (das), Bänder: Rasterband |
| bind, bound (a C++ or Rust name) | in JavaScript verfügbar machen, in JavaScript verfügbar: "Öffentliche Member sind in JavaScript verfügbar" |
| binding | Binding (das), Bindings: "die generierten Bindings" |
| blob | Blob (der), Blobs |
| Boolean, Number, BigInt (JavaScript's types) | as written in code; in prose Boolean (der), Booleans, and Number (die): "eine 64-Bit-Number" |
| bounding box | Begrenzungsrahmen |
| bridge (generated) | Bridge (die), Bridges |
| browser engine, web engine | Browser-Engine (die), Web-Engine (die) |
| bucket (R2's) | Bucket (der), Buckets |
| budget (an error budget) | Spielraum: Fehlerspielraum |
| buffer (memory) | Puffer (der); in a title, Speicher: "Zeiger und Speicher" |
| build (verb) | bauen: "crossbind baut C++ für jedes Ziel" |
| build (noun) | Build (der), Builds: "der erste Build" |
| build number | Build-Nummer (die) |
| bundle (a bundler's output), bundle id (Apple) | Bundle (das), Bundles; Bundle-ID (die): "der Bundle-Schritt" |
| bundler | Bundler (der), Bundler |
| button (a dialog's) | Schaltfläche: "der Index der Schaltfläche" |
| CA bundle | CA-Bundle (das) |
| cache | Cache (der), Caches |
| callback | Callback (der), Callbacks |
| certificate error | Zertifikatsfehler (der) |
| Changelog | Änderungsprotokoll (das) |
| certificate, certificate signing request (CSR) | Zertifikat, Zertifikatsignieranforderung (CSR) |
| channel (an extension's: `app:part`, opened by the app) | Kanal (der): "der Kanal `app:part`" |
| check (a run that checks) | Prüfung (die), Prüfungen: "Es läuft immer nur eine Prüfung oder Installation" |
| check (one `crossbind doctor` runs); it passes | Prüfung; bestehen: "wenn sie bestanden ist" (GitHub Docs, VS Code) |
| checksum | Prüfsumme |
| chroma subsampling | Farbunterabtastung; (Chroma-Subsampling) on first use |
| chunk (PNG) | Chunk (der), Chunks |
| city names (sample data) | the German name where German has one (Peking, Moskau, Singapur, Tokio); every other as written (Mumbai, Sydney) |
| clean build | Clean Build (der); in a compound with hyphens: "Clean-Build-Zeit" |
| client component (React) | Client-Komponente (Client Component) |
| climb, descent (a track's) | Aufstieg, Abstieg |
| codec, encoder, decoder | Codec (der), Codecs; Encoder (der), Encoder; Decoder (der), Decoder |
| collection | Sammlung (die), Sammlungen: "Sammlungen und Bytes" |
| colour scheme (light, dark) | Farbschema (das) |
| command-line tool | Kommandozeilen-Tool (das), Kommandozeilen-Tools |
| commit (a file to the repository) | committen: "committe sie ins Repository" |
| compile (noun), compiler | Kompilieren (das), Kompilierung; Compiler (der) |
| config (a tool's) | Konfiguration: "die Konfiguration des Tools" |
| config plugin (Expo) | Config-Plugin (das), Config-Plugins |
| conformal, equal-area (projections) | winkeltreu, flächentreu |
| connects to port (the URL lab's row) | Zielport: "Port der Verbindung" broke inside Verbindung at 320 px |
| console | Konsole |
| constructor | Konstruktor |
| consumer (a project that uses a library) | nutzendes Projekt: "ein Projekt, das die Bibliothek nutzt" |
| container | Container (der), Container |
| context menu | Kontextmenü (das) |
| contour lines | Höhenlinien |
| contract (an extension's) | Vertrag: "der Vertrag der Erweiterung" |
| contribution (to a channel) | Beitrag (der), Beiträge |
| coordinate pair | {x}; {y}: a semicolon between the two, as each number takes a decimal comma |
| copyright notice, permission notice | Urheberrechtsvermerk, Erlaubnisvermerk |
| coverage (GEOS, polygons that share borders) | Abdeckung; (Coverage) on first use |
| crate | Crate (das), Crates |
| credentials (a store's, an upload's) | Zugangsdaten (die) |
| cross-origin isolation | Cross-Origin-Isolierung |
| data files (assets) | Datendateien |
| dataset (GDAL) | Datensatz |
| debug build, release build, dev build | Debug-Build, Release-Build, Entwicklungs-Build; a build for its users is a Release-Build too, as page-feel's table says it: "Build zur Veröffentlichung" made the table scroll sideways at 320 px |
| decompress | dekomprimieren |
| deploy, deployment, deploy key | bereitstellen, Bereitstellung (die), Bereitstellungsschlüssel (der): "ein Ordner für die Bereitstellung"; a product's name stays: Deno Deploy |
| descriptor (an extension's) | Deskriptor (der) |
| designated requirement (code signing) | Designated Requirement, as Apple names it |
| destructor | Destruktor |
| dev server | Entwicklungsserver |
| Developer Mode (iOS) | Entwicklermodus, as Apple's German writes it |
| device | Gerät |
| device page (crossbind cloud's) | Geräteseite |
| digest (a container image's) | Digest (der): "per Digest festgelegt" |
| digest (a hash function's output) | Hashwert; the function by its name: Hash-Algorithmus |
| dictionary (compression) | Wörterbuch |
| Docs | Dokumentation |
| document picker, storage picker, export sheet (the system's) | Dokumentauswahl, Speicherauswahl, Exportfenster |
| driver (GDAL) | Treiber |
| drop (files on a page) | ablegen; drops: abgelegte Dateien |
| edge runtime | Edge-Laufzeitumgebung (die), Edge-Laufzeitumgebungen |
| effect (React) | Effekt, as de.react.dev writes React's own concepts |
| element (XML) | Element |
| encode, decode (an image, a codec) | kodieren, dekodieren; Kodierung, Dekodierung: "JPEG-Kodierung und -Dekodierung" |
| encoding (text), code page | Kodierung (die), Kodierungen, as the German Wikipedia's Zeichenkodierung; Codepage |
| entitlement (Apple) | Entitlement (das), Entitlements |
| entity (XML) | Entität: externe Entität, Parameterentität |
| entry (an extension's native code) | Einstiegspunkt (der) |
| enum | Enum (das), Enums: "das Enum `GEOSBufCapStyles`" |
| enum value | Enum-Wert (der), Enum-Werte |
| environment variable | Umgebungsvariable (die), Umgebungsvariablen |
| escape hatch | Ausweg |
| event | Ereignis (das), Ereignisse; an API's event name stays as written |
| exception | Ausnahme |
| executable | ausführbare Datei |
| execution alias (a Windows app's) | Ausführungsalias |
| exit code | Exit-Code, as the CLI page writes it (VS Code: Exitcode) |
| export compliance (App Store Connect) | Exportkonformität |
| extension | Erweiterung |
| extension point (iOS) | Erweiterungspunkt (der) |
| facade (typed) | Fassade: "eine typisierte Fassade" |
| fail closed | im Zweifel ablehnen: "lehnt im Zweifel ab" |
| feature (a GIS vector record) | Objekt, as QGIS's German names it |
| feature (Cargo) | Feature (das), Features: "die Cargo-Features" |
| file input (`<input type=file>`) | Dateieingabe |
| file picker (a page's, the host's) | Dateiauswahl |
| flag (compiler) | Flag (das), Flags: "die Compiler-Flags" |
| fluent (a method that returns `*this`) | verkettbar: "verkettbare Methoden" |
| footprint (a raster's) | Umriss |
| frame (HTML, a page's) | Frame (der): "der oberste Frame der Seite" |
| frame (zstd) | Frame (der), Frames |
| framework | Framework (das), Frameworks |
| free (a license's: "free under the MIT license") | kostenlos und frei, both, as the MIT license grants both: "kostenlos und frei nutzbar unter der MIT-Lizenz"; beside "open source", kostenlos alone: "kostenlos und Open Source" |
| free (a price: a Free plan, a free Personal Team) | kostenlos |
| free (memory) | freigeben |
| full screen (a page's) | Vollbild; an element's: Element-Vollbild |
| full trust (a Windows app's) | volle Vertrauenswürdigkeit: "eine App mit voller Vertrauenswürdigkeit" |
| garbage collector | Garbage Collector (der) |
| garbled text | Zeichensalat |
| gate (a capability's) | Zugangssperre |
| geodesic, rhumb line | Geodäte, Loxodrome |
| geotransform (GDAL) | Geotransformation |
| global shortcut | globales Tastenkürzel |
| glue code | Glue-Code (der) |
| Google sign-in | Google-Anmeldung |
| graticule | Gradnetz |
| grid file (PROJ) | Grid-Datei |
| Guide | Leitfaden (der), Leitfäden |
| handle (a native object's) | Handle (das), Handles |
| handler (a parser's callback) | Handler (der): Start-Handler |
| handshake (TLS) | Handshake (der): TLS-Handshake |
| hash | Hash (der), Hashes |
| header (a file format's: JPEG, gzip, a blob's) | Header (der): "der JPEG-Header" |
| header (C, C++) | Header-Datei, always with "Datei" |
| header (HTTP) | HTTP-Header (der); named ones: die COOP/COEP-Header |
| heading (a direction) | Kurs |
| heap (memory) | Heap (der); the stack is Stack (der) |
| held event, hold (an event) | zurückgehaltenes Ereignis; zurückhalten: "`holdEvent` hält es zurück" |
| helper (a module's) | Hilfsfunktion: "die Hilfsfunktionen des Moduls" |
| hillshade | Schummerung |
| hillshade, slope, aspect, roughness, colour relief (gdaldem) | Schummerung, Neigung, Exposition, Rauheit, Farbrelief |
| holder, issuer (a certificate's, a key's) | Inhaber (der), Aussteller (der): "die Aussteller-ID (Issuer ID)" |
| hook | Hook (der), Hooks |
| host (the machine a build runs on) | Rechner: "ein Build auf dem eigenen Rechner" |
| host (the app's native side) | Host (der) |
| host (a server that serves the site) | Server |
| host (a URL's part) | Host (der) |
| hosting provider | Hosting-Anbieter (der), Hosting-Anbieter |
| hostname | Hostname (der), Hostnamen |
| hot reload | Hot Reload (der) |
| idempotent | idempotent |
| identity (a package's, a signer's) | Identität (die): "mit der Identität, die Partner Center der App gibt" |
| image (a container's) | Image (das), Images: Toolchain-Image |
| import (verb) | importieren |
| installer | Installer (der), Installer; setup program: Setup-Programm |
| integration extension | Integrationserweiterung (die), Integrationserweiterungen |
| issue (GitHub) | Issue (das), Issues: "erstelle ein Issue" |
| JavaScript-only (a demo's) | Nur JavaScript |
| JSON merge patch | JSON Merge Patch (der) |
| keychain | Schlüsselbund (der) |
| known issues | bekannte Probleme |
| launcher (a program that starts another) | Launcher (der), Launcher |
| layer (GIS) | Layer (der), Layer |
| legacy provider (OpenSSL) | Legacy-Provider, as OpenSSL names it |
| lesson, step (the tutorial's) | Lektion, Schritt |
| liability, liable | Haftung, haften |
| library | Bibliothek |
| link (native code), linker | linken, Linker (der): "der Code wird gelinkt" |
| listing (a store's) | Store-Eintrag |
| loader (JavaScript) | Loader (der): JavaScript-Loader |
| lockfile | Lockfile (das), Lockfiles |
| log (what a program writes) | Log (das), Logs; a log callback: Log-Callback |
| Mac | Mac (der): "auf einem Mac" |
| machine (a computer), VM | Rechner: "dieser Rechner"; virtuelle Maschine |
| Machine settings (~/.crossbind/config.json) | lokale Einstellungen |
| macro | Makro (das), Makros |
| main export (a package's) | Hauptexport (der) |
| main process (a desktop app's) | Hauptprozess (der) |
| member (a class's) | Member (der), Member: "Öffentliche Member" |
| menu bar, notification area, status tray | Menüleiste (macOS), Infobereich (Windows), Statusbereich (Linux) |
| menu item, submenu, separator, standard menu | Eintrag, Untermenü, Trennlinie, Standardmenü |
| metadata | Metadaten |
| middleware | Middleware (die) |
| mount | einbinden: "den Ordner in den Container einbinden"; the noun (a container's, a runner's): Mount (der), Mounts; a mount point: Einhängepunkt |
| multithreaded, single-threaded | mit mehreren Threads, mit einem Thread; in a compound Multithread-, Single-Thread-: Multithread-Build |
| mutex | Mutex (der), Mutexe |
| namespace (XML) | Namensraum |
| native | nativ |
| native view | native View (die), native Views |
| NDK (Android's) | NDK (das): "das NDK" |
| NoData value | NoData-Wert (der), NoData-Werte |
| none (a value) | keine |
| northing | Hochwert |
| notarize (Apple) | notarisieren |
| notices (the license texts an app carries) | Lizenzhinweise |
| notification center (Apple) | Mitteilungszentrale (die) |
| on the wire | auf der Leitung: "auf der Leitung lesbar" |
| optional (`std::optional`) | optionaler Wert; in a sample's title, Optional: "Fehler und Optionals" |
| optional peer (dependency) | optionale Peer-Abhängigkeit |
| origin (a page's) | Ursprung (der), Ursprünge: "Dateien, die ein Ursprung geschrieben hat" |
| out-parameter | Ausgabeparameter |
| output (a run's) | Ausgabe |
| overlay (GEOS: intersection, union, difference) | Verschneidung; (Overlay) on first use |
| overload | Überladung |
| override point | Überschreibungspunkt (der), Überschreibungspunkte |
| overrides (crossbind.overrides.js) | Überschreibungen |
| overview (a raster's) | Übersicht; (Overview) on first use |
| Owner, Lens (EXIF) | Besitzer, Objektiv |
| package | Paket: npm-Paket |
| package source (an extension's role) | Paketquelle (die), Paketquellen |
| package store (Conan's) | Paketspeicher (der) |
| packager (an extension's: it makes a form, as a `.dmg` or an MSIX package, from an output) | Packager (der), Packager |
| page thread, the page's thread | Thread der Seite: "behalte das Modul im Thread der Seite" |
| page update, update of the page | Seiten-Update (das), Seiten-Updates |
| parse, parser | parsen, Parser (der) |
| part (an app's, `app:part`) | Teil (der): "ein nativer App-Teil" |
| Personal Team (Apple) | Personal Team, as Apple names it |
| pitfalls, Limits, Where to next (sections) | Stolperfallen, Grenzen, Wie geht es weiter |
| pixel size | Pixelgröße (die) |
| plain Rust | reines Rust |
| playground | Playground (der), as MDN's German pages name it: the page's name and the navbar's label; its address stays /de/playground/ |
| playbook (docs/playbooks) | Playbook (das), Playbooks |
| plugin | Plugin (das), Plugins: Bundler-Plugin |
| pod (CocoaPods) | Pod (der), Pods |
| pointer | Zeiger; a Git LFS pointer file: Git-LFS-Zeigerdatei |
| port (a crossbind port) | Not used since ADR-0021 (8 Dec 2026): Bibliothek (die), Bibliotheken; "Bibliotheken von crossbind" where it must be told from another's. The guide page "Prebuilt libraries" is "Vorkompilierte Bibliotheken". |
| port (a library rewritten in another language) | Portierung (die): "proj4js, die JavaScript-Portierung" |
| post-quantum | Post-Quanten-: Post-Quanten-Kryptografie |
| prebuilt | vorkompiliert; a ready-made library: fertige Bibliothek |
| predictor (compression) | Prädiktor |
| prerelease | Vorabversion (Prerelease) |
| preset | Preset (das), Presets |
| preview (a project's, in the crossbind app) | Vorschau |
| principal class | Hauptklasse |
| privacy manifest (Apple) | Datenschutzmanifest (das) |
| private key, public key | privater Schlüssel, öffentlicher Schlüssel |
| production | Produktion: "in der Produktion" |
| progressive, baseline (JPEG) | progressiv, Baseline |
| projection, projected CRS | Projektion, projiziertes CRS |
| promise | Promise (das), Promises |
| prompt (the line a reader pastes into their agent) | the reader's own words to the agent, in du as the page is: "Lies die Anleitung unter {url} und befolge sie, um crossbind zu diesem Projekt hinzuzufügen."; the word itself: Prompts |
| provenance (npm) | Herkunftsnachweis |
| proxy | Proxy (der), Proxys |
| publish (to an app store) | veröffentlichen: "In App-Stores veröffentlichen"; bringen right after a veröffentlichen, as on the hero |
| public (a package's headers or API) | öffentlich; public and private stay as C++ keywords for members |
| publisher (a store's extension) | Publisher (der), Publisher |
| push, push token, silent push | Push (der), Pushes; Push-Token (das); stiller Push |
| raw results (a benchmark's) | Rohdaten |
| reader, writer (a library's) | Reader (der), Writer (der), their plurals as written |
| README | README (die), READMEs: "die README des Plugins" |
| recipe | Rezept |
| recipe revision (Conan) | Rezeptrevision |
| redirect | Weiterleitung (die), Weiterleitungen |
| registry (npm, crates.io, container images) | Registry (die), Registrys: die npm-Registry |
| release (a version) | Version |
| release notes | Versionshinweise (die): "[Versionshinweise]" |
| release (putting one out), GitHub release | Veröffentlichung; GitHub-Release (das) |
| release (to a store: `crossbind app release`) | freigeben, Freigabe: "für alle freigeben" |
| release build | Release-Build (der) |
| release train | Release-Train (der) |
| relief, shaded relief | Relief, schattiertes Relief |
| repository | Repository (das), Repositorys |
| reproject, reprojection | umprojizieren, Umprojektion |
| reserve (memory) | reservieren: "JavaScript reserviert den Speicher" |
| Return, Escape (keys) | Eingabetaste, Esc-Taste |
| roaming folder (Windows) | Roamingordner |
| role (an extension's), replacement | Rolle; Ersatz: "ein Ersatz übernimmt die Rolle `back`" |
| rollout, staged rollout | Roll-out (das), gestaffeltes Roll-out |
| round trip (to the worker) | Roundtrip (der) |
| route (an extension's) | Route (die), Routen |
| runner | Runner (der), Runner |
| runtime (where code runs: a browser, Node.js) | Laufzeitumgebung; Umgebung in the home page's heading, "Vom nativen Quellcode in jede Umgebung.", where "Laufzeitumgebung." ran 20 px out of a 320 px line |
| runtime (the layer, run time) | Laufzeit |
| Runtime API (the page) | Runtime-API |
| sample (the playground's) | Beispiel; the Samples menu reads Beispiele |
| sandbox | Sandbox (die); App Sandbox as Apple names it |
| save panel (macOS) | Speichern-Dialog (der) |
| SBOM | SBOM (die): "eine SBOM" |
| scaffold, scaffolder | anlegen, Projektgenerator |
| secret (CI) | Secret (das), Secrets |
| second (a run's time) | s, the SI symbol: "Dauer 1,2 s" |
| self-signed | selbstsigniert |
| serve (an origin, a URL) | ausliefern: "ein ausgelieferter Ursprung" |
| service account | Dienstkonto |
| setter | Setter (der), Setter |
| share extension, share sheet, share target | Share-Erweiterung (die); Teilen-Menü (das); Teilen-Ziel (das) |
| shell (a desktop's: open, reveal, trash) | Shell (die): "die Funktionen der Shell" |
| shell (a polygon's outer ring) | Außenring |
| ship | veröffentlichen; ausliefern for files a package carries |
| sign in, sign out | anmelden, abmelden |
| Sign in with Apple | „Mit Apple anmelden“, as Apple's German names it |
| sign-in (a way to sign in: GitHub, Apple) | Anmeldemethode |
| skill | Skill (der), Skills: "der crossbind-Skill" |
| slice (Rust) | Slice (der), Slices |
| sliver (a thin gap or overlap) | Splitterpolygon |
| slot (a pointer's, a module's) | Slot (der): Zeiger-Slot |
| snapshot (a preview's web build) | Snapshot (der) |
| spatial index, spatial filter | räumlicher Index, räumlicher Filter |
| spec (a Nitro Module's) | Spec (die): "eine TypeScript-Spec" |
| specifier (an import's) | Modulbezeichner |
| stack (memory) | Stack (der) |
| staging folder | Staging-Ordner |
| staple (Apple's notarization ticket) | das Ticket anheften |
| start at login | Autostart (der) |
| static export (Next.js) | statischer Export |
| static library (a .a archive) | statische Bibliothek |
| store review | Store-Prüfung (die): "ohne Store-Prüfung" |
| stream (data) | Stream (der): "als Stream" |
| streaming compile (wasm) | Streaming-Kompilierung |
| string | String (der), Strings |
| strip (a binary's symbols) | Symbole entfernen |
| struct (C, C++) | Struct (das), Structs: "ein C-Struct"; a class is Klasse |
| sublicense | unterlizenzieren |
| submission (a store's) | Einreichung |
| SWIG interface file (`.i`) | SWIG-Interface-Datei |
| tag (TIFF, git, npm) | Tag (das), Tags: "zwei TIFF-Tags", "mit dem Tag aus `v` und der Version" |
| tarball | Tarball (der), Tarballs |
| target | Ziel: Build-Ziel |
| target (Xcode's), deployment target | Target (das), Targets: "ein eigenes Target im Xcode-Projekt"; Deployment-Target (das) |
| team (Apple) | Team (das) |
| template (C++) | Template (das), Templates |
| template (create-crossbind) | Vorlage: "Mit einer Vorlage loslegen" |
| tenant | Mandant |
| test card (an image) | Testbild |
| tester | wer die App testet; as a group, die Testgruppe |
| third-party | Drittanbieter: "Tools von Drittanbietern" |
| thread, main thread | Thread (der), Threads; Hauptthread |
| tiepoint (GeoTIFF) | Passpunkt |
| tile (an image's, a map's) | Kachel |
| token | Token (das), Tokens |
| tool (a project's: Vite, Rsbuild, webpack…) | Tool (das), Tools: "das Tool des Projekts" |
| tool image (Rust's) | Tool-Image (das) |
| toolchain | Toolchain (die), Toolchains |
| track (Google Play) | Track (der), as Google Play's German names it: Test-Track, Produktions-Track |
| track (GPS, GPX) | Track (der); a route is Route, a waypoint Wegpunkt |
| transliterate | transliterieren |
| trash (the system's) | Papierkorb (der) |
| tray icon | Tray-Symbol (das) |
| Try (the hero window's short link to the playground) | Testen: "Ausprobieren" ran 4 px past its link at 320 px |
| Try it (the tutorial's) | Ausprobieren |
| Tutorial | Tutorial (das), Tutorials |
| umbrella package | Sammelpaket |
| union (C) | Union (die), Unions: "die Union `PJ_COORD`" |
| upload, upload key | hochladen, Upload (der); Uploadschlüssel, as Google Play's German writes it |
| updater | Updater (der), Updater |
| upsert | Upsert (das) |
| upstream | Upstream (der); in a compound Upstream-Projekt |
| user activity, quick action (Apple) | Benutzeraktivität; Schnellaktion |
| variadic | variadisch: "eine variadische Funktion" |
| variant (a library's) | Variante |
| vendored copy (a library's) | mitgelieferte Kopie |
| vertex | Stützpunkt (der), Stützpunkte: "Voronoi-Diagramm der Stützpunkte" |
| viewer | Viewer (der), Viewer: "Ein Kachel-Viewer" |
| viewshed | Sichtbereich |
| warning; problem (what a check finds) | Warnung; Problem (VS Code) |
| warranty | Gewährleistung |
| wasm file | wasm-Datei (die), wasm-Dateien |
| watch (files, a dev server's) | überwachen |
| watch mode | Watch-Modus (der) |
| webview | Webview (die), Webviews |
| well-formed (XML) | wohlgeformt |
| Wi-Fi | WLAN (das) |
| widget (iOS, Android) | Widget (das), Widgets |
| worker, worker mode | Worker (der), Worker; Worker-Modus |
| workflow, job (GitHub Actions) | Workflow (der), Job (der) |
| workspace (npm, pnpm) | Workspace (der), Workspaces |
| workspace root | Workspace-Wurzel (die) |
| wrapper | Wrapper (der), Wrapper: "ein kleiner Wrapper" |

## Release notes

A translated note, releases/crossbind/de/<version>.md, keeps its English block for block: the same headings,
paragraphs, list items and code blocks, and each inline code span and link target as written (test/changelog.test.mjs
checks). A bold lead-in is translated with its sentence. The headings read:

| English | German |
|---|---|
| Highlights | Highlights |
| Breaking changes | Inkompatible Änderungen |
| Migration notes | Hinweise zur Migration |
| Fixes | Fehlerbehebungen |
| Known limitations | Bekannte Einschränkungen |
| None. / None known. | Keine. / Keine bekannt. |
| What is in it, Upgrading (entries before the notes) | Inhalt, Aktualisierung |
| Patch changes, Note on versions | Patch-Änderungen, Hinweis zu den Versionen |
| Reference: (a note's closing line) | Referenz: |
| For extension authors | Für die Entwicklung von Erweiterungen |

A section of the English docs that a note names keeps its English name, in quotation marks: „Publishing“ in
`docs/api/app.md`. Code blocks, their comments included, are copied as they are.
