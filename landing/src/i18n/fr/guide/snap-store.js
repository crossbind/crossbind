// The guide's "Snap Store" page (src/guide/pages/snap-store.js) in French, keyed by its English.
export default {
    'Snap Store': 'Snap Store',
    'Release a Linux app in the Snap Store with one command, to its testers first and then to everyone, with its page kept in files.':
        'Publiez une app Linux sur le Snap Store en une seule commande, d’abord auprès de son groupe de test puis pour tout le monde, et gardez sa page dans des fichiers.',
    "`crossbind upload snap-store -p linux` builds the Linux app's snaps, x64 and arm64, and puts them out to the testers of a Snap Store channel, `edge` unless you name another; `crossbind release snap-store -p linux` then puts them out to everyone.":
        '`crossbind upload snap-store -p linux` compile les snaps de l’app Linux, x64 et arm64, et les met à la disposition du groupe de test d’un canal du Snap Store, `edge` sauf si vous en nommez un autre\u202f; `crossbind release snap-store -p linux` les publie ensuite pour tout le monde.',
    'What it needs': 'Ce qu’il faut',
    'Both extensions: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` installs and lists them.':
        'Les deux extensions\u00a0: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` les installe et les liste.',
    "The snap's name, registered to your account on [the Store's page](https://dashboard.snapcraft.io/register-snap/). It is the `name` in `crossbind.config.js`, in lower case with a hyphen for each underscore and dot.":
        'Le nom du snap, enregistré pour votre compte sur [la page du Store](https://dashboard.snapcraft.io/register-snap/). C’est le `name` de `crossbind.config.js`, en minuscules, avec un trait d’union à la place de chaque tiret bas et de chaque point.',
    'A [sign-in](#sign-in) to that account.': 'Une [connexion](#sign-in) à ce compte.',
    'The upload checks all of it before the build, and `crossbind store snap-store` lists it at any time, with what each channel has now.':
        'L’envoi vérifie tout cela avant le build, et `crossbind store snap-store` l’affiche à tout moment, avec ce que contient chaque canal.',
    'Signing in': 'Connexion',
    "The Snap Store takes uploads from an Ubuntu One account. The first upload in a terminal signs you in to it in your browser, on Ubuntu One's own page, so crossbind never sees your password. The browser has to run on the same machine. The system keychain keeps the sign-in, which lasts a year; `crossbind config delete SNAP_STORE_CREDENTIALS` removes it.":
        'Le Snap Store accepte les envois d’un compte Ubuntu One. Le premier envoi dans un terminal vous y connecte dans votre navigateur, sur la page d’Ubuntu One elle-même\u202f; crossbind ne voit donc jamais votre mot de passe. Le navigateur doit tourner sur la même machine. Le trousseau du système conserve la connexion, valable un an\u202f; `crossbind config delete SNAP_STORE_CREDENTIALS` la supprime.',
    'Channels and rollouts': 'Canaux et déploiements progressifs',
    'The testing channel an upload puts the snaps on: `edge`, `beta` or `candidate`. A prerelease version, such as `1.2.3-beta.1`, goes to `edge` and `beta` alone.':
        'Le canal de test où un envoi place les snaps\u00a0: `edge`, `beta` ou `candidate`. Une préversion, comme `1.2.3-beta.1`, ne va que sur `edge` et `beta`.',
    'Testers get the app with `sudo snap install <name> --edge`. The Store checks each snap, and a person may look at the first one and at one with a new permission: the upload says so, and the snap goes out to its channel once it is let through.':
        'Le groupe de test obtient l’app avec `sudo snap install <name> --edge`. Le Store contrôle chaque snap, et une personne peut examiner le premier, ainsi que celui qui demande une nouvelle autorisation\u00a0: l’envoi le signale, et le snap paraît sur son canal une fois accepté.',
    '`crossbind release snap-store` puts the newest snaps the testing channels have on `stable`, with no build, after the [page](#page). `--rollout 10` gives them to that percent of the devices first, and a release with a higher `--rollout`, or none, raises it.':
        '`crossbind release snap-store` envoie d’abord la [page](#page), puis place sur `stable`, sans build, les snaps les plus récents des canaux de test. `--rollout 10` les donne d’abord à ce pourcentage des appareils, et une publication avec un `--rollout` plus élevé, ou sans, l’augmente.',
    "The app's page": 'La page de l’app',
    "The first snap brings its title, summary and description to the page. A release or `crossbind store snap-store --send` adds the app's icon where the page has none. `store/snap-store` holds the rest, in one language, as the Snap Store shows a page in one:":
        'Le premier snap apporte à la page son titre, son résumé et sa description. Une publication ou `crossbind store snap-store --send` ajoute l’icône de l’application si la page n’en a pas. `store/snap-store` contient le reste, dans une seule langue, car le Snap Store n’affiche une page que dans une langue\u00a0:',
    '`crossbind store snap-store --send` sends what differs from the page the Store has, and a release sends it too. What the folder leaves out stays as the Store has it. Images are PNG or JPEG, and one the Store would refuse stops the command before anything goes.':
        '`crossbind store snap-store --send` envoie ce qui diffère de la page du Store, et une publication l’envoie aussi. Ce que le dossier omet reste tel que le Store l’a. Les images sont au format PNG ou JPEG, et une image que le Store refuserait arrête la commande avant tout envoi.',
    Permissions: 'Autorisations',
    "The user turns on the camera and the microphone of a snap, as [`snap()`](/extensions/snap/#permissions) says. The Store's reviewers can turn one on from the start for an app that needs it: ask in [the Store's forum](https://forum.snapcraft.io/c/store-requests/19).":
        'L’utilisateur active la caméra et le micro d’un snap, comme l’explique [`snap()`](/extensions/snap/#permissions). L’équipe de validation du Store peut en activer un d’emblée pour une app qui en a besoin\u00a0: demandez-le sur [le forum du Store](https://forum.snapcraft.io/c/store-requests/19).',
    'From CI': 'Depuis la CI',
    "CI asks nothing, so it takes the sign-in from `CROSSBIND_SNAP_STORE_CREDENTIALS`, a secret that holds what this command of Canonical's snapcraft prints:":
        'La CI ne demande rien\u00a0: elle prend donc la connexion dans `CROSSBIND_SNAP_STORE_CREDENTIALS`, un secret qui contient ce qu’affiche cette commande de snapcraft, l’outil de Canonical\u00a0:',
    "The snaps build in crossbind's linux image, so any Linux runner with Docker uploads them. A release builds nothing and runs anywhere.":
        'Les snaps se compilent dans l’image linux de crossbind\u00a0: tout runner Linux avec Docker peut donc les envoyer. Une publication ne compile rien et fonctionne partout.',
    'The [snap-store](/extensions/snap-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        'L’extension [snap-store](/extensions/snap-store/) est cet éditeur\u202f; votre propre extension portant ce nom la remplace ([Extensions](/guide/using-extensions/#replace)). Référence complète\u00a0: [Stores](/reference/app/stores/).',
};
