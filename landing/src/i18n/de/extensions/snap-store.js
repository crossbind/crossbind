// The snap-store extension's page, its README (extensions/snap-store/README.md), in German, keyed by its English.
export default {
    'snap-store': 'snap-store',
    "Sends a Linux app's snaps to a testing channel of the Snap Store, puts what the testers have out to everyone, and sends the app's page.":
        'Sendet die Snaps einer Linux-App an einen Testkanal des Snap Store, gibt für alle frei, was die Testgruppe hat, und sendet die Seite der App.',
    npm: 'npm',
    Source: 'Quelle',
    Install: 'Installation',
    "That installs both with the app's package manager and lists them in the app's `crossbind.config.js`:":
        'Das installiert beide mit dem Paketmanager der App und listet sie in der `crossbind.config.js` der App:',
    Use: 'Verwendung',
    'An upload builds a snap for each architecture and puts it on a testing channel: `edge` unless `--channel` names `beta` or `candidate`. A release puts the newest snaps the testing channels have on `stable`, with no build, and `--rollout` gives them to a percent of the devices first. The page in `store/snap-store` goes with a release, or alone with `crossbind store snap-store --send`.':
        'Ein Upload baut ein Snap für jede Architektur und stellt es auf einen Testkanal: `edge`, sofern `--channel` nicht `beta` oder `candidate` nennt. Eine Freigabe stellt ohne Build die neuesten Snaps der Testkanäle auf `stable`, und `--rollout` gibt sie zuerst einem Prozentsatz der Geräte. Die Seite in `store/snap-store` geht mit einer Freigabe mit oder allein mit `crossbind store snap-store --send`.',
    Platforms: 'Plattformen',
    'A Linux app, which [`snap()`](/extensions/snap/) packs.':
        'Eine Linux-App, die [`snap()`](/extensions/snap/) verpackt.',
    "[The guide](/guide/snap-store/) has what it needs, how it signs in and the page's files.":
        '[Der Leitfaden](/guide/snap-store/) enthält, was sie braucht, wie sie sich anmeldet und welche Dateien die Seite hat.',
};
