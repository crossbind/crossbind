// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in German, keyed by its English.
export default {
    'Use HTTPS for `CROSSBIND_REMOTE_URL`. HTTP is allowed only on `localhost`, `127.0.0.1` and `[::1]`.':
        'Verwende HTTPS für `CROSSBIND_REMOTE_URL`. HTTP ist nur für `localhost`, `127.0.0.1` und `[::1]` zulässig.',
    'Remote builds': 'Remote-Builds',
    'Run toolchain commands on crossbind cloud or on a server you operate.':
        'Führe Toolchain-Befehle in der crossbind cloud oder auf einem eigenen Server aus.',
    'Run toolchain commands on crossbind cloud or on a server you operate. Crossbind cloud includes 60 build minutes a month per account. Select a runner in the environment or in [machine settings](/reference/cli/config/).':
        'Führe Toolchain-Befehle in der crossbind cloud oder auf einem eigenen Server aus. Die crossbind cloud enthält 60 Build-Minuten pro Monat und Konto. Wähle einen Runner in der Umgebung oder in den [lokalen Einstellungen](/reference/cli/config/).',
    'Where compilation runs': 'Wo kompiliert wird',
    'Docker runs container steps by default. macOS and iOS steps that use Xcode still run on your Mac. A runner changes where a tool runs and leaves the project’s outputs in the usual folder.':
        'Docker führt Container-Schritte standardmäßig aus. macOS- und iOS-Schritte, die Xcode nutzen, laufen weiterhin auf deinem Mac. Ein Runner ändert, wo ein Tool läuft, und lässt die Ausgaben des Projekts im gewohnten Ordner.',
    'Crossbind cloud': 'Crossbind cloud',
    'Use `CROSSBIND_CLOUD_TOKEN` for a cloud token in CI. Keep it in the job’s secret settings.':
        'Verwende `CROSSBIND_CLOUD_TOKEN` für ein Cloud-Token in der CI. Bewahre es in den Secret-Einstellungen des Jobs auf.',
    'Your own server': 'Dein eigener Server',
    'Keep the token generated at startup. For a hosted service, [crossbind remote init](/reference/cli/runner/) writes deployment files. Set `CROSSBIND_REMOTE_URL` to the server address and `CROSSBIND_REMOTE_TOKEN` to its token. For several servers, supply comma-separated addresses and tokens in matching order. Give each server its own token.':
        'Bewahre das Token auf, das beim Start erzeugt wird. Für einen gehosteten Dienst schreibt [crossbind remote init](/reference/cli/runner/) Bereitstellungsdateien. Setze `CROSSBIND_REMOTE_URL` auf die Serveradresse und `CROSSBIND_REMOTE_TOKEN` auf ihr Token. Für mehrere Server gib kommagetrennte Adressen und Tokens in passender Reihenfolge an. Gib jedem Server sein eigenes Token.',
    'Reuse a local container': 'Einen lokalen Container wiederverwenden',
    '[docker-exec](/reference/cli/docker/) reuses a container in the workspace. Deleting it also interrupts any other projects currently using it.':
        '[docker-exec](/reference/cli/docker/) verwendet einen Container im Workspace wieder. Ihn zu löschen unterbricht auch alle anderen Projekte, die ihn gerade nutzen.',
    'What travels': 'Was übertragen wird',
    'A remote build sends what its steps read: from the workspace, the source, header, build and output folders of the project and its dependencies, and the package that holds each file a command names; from outside the workspace, each package linked in, whole. JavaScript and TypeScript files, `node_modules`, `.git` and credential files such as `.env`, `.npmrc` and `.netrc` stay on the machine. Keep other private files out of those folders, and use a runner you trust.':
        'Ein Remote-Build sendet, was seine Schritte lesen: aus dem Workspace die Quell-, Header-, Build- und Ausgabeordner des Projekts und seiner Abhängigkeiten sowie das Paket, das jede in einem Befehl genannte Datei enthält; von außerhalb des Workspace jedes eingebundene Paket, vollständig. JavaScript- und TypeScript-Dateien, `node_modules`, `.git` und Dateien mit Zugangsdaten wie `.env`, `.npmrc` und `.netrc` bleiben auf dem Rechner. Halte andere private Dateien aus diesen Ordnern heraus und nutze einen Runner, dem du vertraust.',
    'See [runner limits](/reference/cli/runner/#limits) for image versions, concurrency and file transfers.':
        'Image-Versionen, Parallelität und Dateiübertragungen findest du unter [Runner-Grenzen](/reference/cli/runner/#limits).',
};
