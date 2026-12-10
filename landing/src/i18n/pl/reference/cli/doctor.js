// The reference's "crossbind doctor" page (src/reference/pages/cli/doctor.js) in Polish, keyed by its English.
export default {
    'crossbind doctor': 'crossbind doctor',
    doctor: 'doctor',
    'Checks this machine and the project for what a build needs.':
        'Sprawdza, czy ten komputer i projekt mają to, czego potrzebuje budowanie.',
    "`crossbind doctor` checks this machine and the project for what crossbind's builds need.":
        '`crossbind doctor` sprawdza, czy ten komputer i projekt mają to, czego potrzebuje budowanie crossbind.',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        'Sprawdza, czy ten komputer i projekt w bieżącym folderze mają to, czego potrzebują budowania crossbind: Node; Docker albo runnery z `RUNNER=REMOTE`; na Macu Xcode, CMake i `@crossbind/bridge-tools`; czy konfiguracja i rozszerzenia projektu się wczytują; a w przypadku aplikacji jej narzędzie, `adb` i to, czego potrzebuje każdy instalator. Rozszerzenie może dodać własne kontrole, tak jak `@crossbind/extension-conan` sprawdza `conan` w `PATH`.',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        'Każda kontrola wypisuje wiersz: `✓`, gdy kończy się powodzeniem, `!` dla ostrzeżenia, które zatrzymuje niektóre budowania, albo `✗` dla problemu, który zatrzymuje budowanie, razem z tym, co zrobić. Gdy znajdzie problem, kończy działanie z kodem zakończenia 1. O nic nie pyta i niczego nie zmienia, więc może działać też w CI; poza projektem sprawdza tylko komputer. Sklepy i klucze, którymi podpisywana jest aplikacja, sprawdzisz poleceniami `crossbind app store` i `crossbind app key`.',
};
