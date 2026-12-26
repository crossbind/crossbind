// What the playground service answers with (tooling/cloud-contracts/playground.js) and what its compiler says of a project it
// will not take (tooling/playground/compiler/validate.js), in Polish, keyed by the English they send. A message that names
// a number stays English.
export default {
    'Send JSON.': 'Wyślij dane JSON.',
    'The body is not JSON.': 'Treść żądania nie jest w formacie JSON.',
    'The compiler is restarting; try again in a moment.':
        'Kompilator uruchamia się ponownie; spróbuj ponownie za chwilę.',
    'The compiler is busy; try again in a moment.': 'Kompilator jest zajęty; spróbuj ponownie za chwilę.',
    'The compiler failed; try again later.': 'Kompilator napotkał błąd; spróbuj ponownie później.',
    'The playground has run out of compiles for today; it opens again tomorrow.':
        'Piaskownica wyczerpała dzisiejszy limit kompilacji; będzie znów dostępna jutro.',
    'The playground is paused; the examples on this page still run.':
        'Piaskownica jest wstrzymana; przykłady na tej stronie nadal działają.',
    'Compiles are accepted from the playground page only.': 'Kompilacje są przyjmowane tylko ze strony Piaskownicy.',
    'This account was deleted; sign in again to make a new one.':
        'To konto zostało usunięte; zaloguj się ponownie, aby utworzyć nowe.',
    'This account or network may not compile here.': 'To konto lub ta sieć nie może tu kompilować.',
    'This account was signed out everywhere; sign in again.':
        'To konto zostało wylogowane wszędzie; zaloguj się ponownie.',
    'The browser check did not pass; reload the page and try again.':
        'Sprawdzenie przeglądarki nie powiodło się; odśwież stronę i spróbuj ponownie.',
    'Sign out from the playground page.': 'Wyloguj się na stronie Piaskownicy.',
    'crossbind cloud answers over https alone.': 'crossbind cloud odpowiada tylko przez https.',
    'Too many requests from this network; try again in a minute.':
        'Zbyt wiele żądań z tej sieci; spróbuj ponownie za minutę.',
    'Not found.': 'Nie znaleziono.',
    'Send {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}.':
        'Wyślij {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}.',
    'Each file must be text.': 'Każdy plik musi być tekstem.',
    'Send "packages" as a list of package ids.': 'Wyślij "packages" jako listę identyfikatorów pakietów.',
    'Send {"files": {...}, "packages": [...]} and nothing else.':
        'Wyślij {"files": {...}, "packages": [...]} i nic więcej.',
    'Nothing to bind: add a header or a Rust file under native/, or a package main.js imports.':
        'Nie ma do czego tworzyć bindingów: dodaj plik nagłówkowy lub plik Rust w native/ albo pakiet importowany przez main.js.',
};
