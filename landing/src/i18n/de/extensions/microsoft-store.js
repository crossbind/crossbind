// The microsoft-store extension's page, its README (extensions/microsoft-store/README.md), in German, keyed by its English.
export default {
    'microsoft-store': 'microsoft-store',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API, and submits them for certification.":
        'Sendet die MSIX-Pakete und den Store-Eintrag einer Windows-App über die Einreichungs-API von Partner Center an den Microsoft Store und reicht sie zur Zertifizierung ein.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/core-app-host`: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    '`crossbind app store` lists what only Partner Center does: reserving the app\'s name as an "MSIX or PWA app", whose identity goes in `app.windows.msix`; the Entra ID application its API takes, whose tenant the account\'s owner associates first; and what the app\'s first submission still wants there, its age ratings first. An upload builds the MSIX packages, x64 and arm64, and leaves them with the listing in `store/microsoft-store` in a submission of the app, not submitted yet; the app\'s first goes up the same way and is finished in Partner Center. A release puts the listing into that submission again and commits it for certification, with no build, and `--rollout` gives the packages to a share of the app\'s users first. `crossbind app store microsoft-store --send` sends the listing alone, with no build, in a submission of the packages Partner Center has, and stops at one an upload left, naming the release.':
        '`crossbind app store` listet auf, was nur Partner Center erledigt: den Namen der App als „MSIX or PWA app“ reservieren, deren Identität in `app.windows.msix` eingetragen wird; die Entra-ID-Anwendung, die seine API verlangt und deren Mandanten das Inhaberkonto zuerst verknüpft; und was die erste Einreichung der App dort noch braucht, allen voran die Altersfreigaben. Ein Upload baut die MSIX-Pakete für x64 und arm64 und legt sie mit dem Store-Eintrag aus `store/microsoft-store` in einer Einreichung der App ab, die noch nicht eingereicht ist; die erste Einreichung der App geht genauso hoch und wird in Partner Center abgeschlossen. Eine Freigabe legt den Store-Eintrag erneut in diese Einreichung und übergibt sie ohne Build zur Zertifizierung, und `--rollout` gibt die Pakete zuerst einem Anteil der Nutzer der App. `crossbind app store microsoft-store --send` sendet nur den Store-Eintrag, ohne Build, in einer Einreichung mit den Paketen, die Partner Center hat, und stoppt bei einer, die ein Upload hinterlassen hat, mit Verweis auf die Freigabe.',
    Platforms: 'Plattformen',
    'A Windows app.': 'Eine Windows-App.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "An extension named `microsoft-store` with a publisher takes its place, and `app: { without: ['microsoft-store'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Eine Erweiterung namens `microsoft-store` mit einem Publisher nimmt ihren Platz ein, und `app: { without: ['microsoft-store'] }` in `crossbind.config.js` lässt sie weg. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) sagt, was ein Publisher liefert.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) has what it needs, the listing's files and how an upload asks for what is missing.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) enthält, was sie braucht, die Dateien des Store-Eintrags und wie ein Upload nach Fehlendem fragt.',
};
