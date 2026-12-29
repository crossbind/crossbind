// The guide's "Meta Horizon Store" page (src/guide/pages/meta-horizon-store.js) in French, keyed by its English.
export default {
    'Meta Horizon Store': 'Meta Horizon Store',
    "Release a Quest app in the Meta Horizon Store, from your organization's verification and a private testing channel to Meta's review.":
        'Publiez une app Quest sur le Meta Horizon Store, de la vérification de votre organisation et d’un canal de test privé jusqu’à l’examen de Meta.',
    "`crossbind upload meta-horizon-store -p android` builds the app's APK and puts it on a private testing channel of the Meta Horizon Store. `crossbind release meta-horizon-store -p android` copies the tested build to the store's own channel, with no build. Meta reviews a new app before it goes out to everyone.":
        '`crossbind upload meta-horizon-store -p android` compile l’APK de l’app et le place sur un canal de test privé du Meta Horizon Store. `crossbind release meta-horizon-store -p android` copie le build testé sur le canal propre du store, sans nouveau build. Meta examine une nouvelle app avant qu’elle parvienne à tout le monde.',
    'What it needs': 'Ce qu’il faut',
    "The store's extension: `crossbind add @crossbind/extension-meta-horizon-store` installs and lists it. An app in a window also takes [`quest()`](/guide/virtual-reality/#quest).":
        'L’extension du store\u00a0: `crossbind add @crossbind/extension-meta-horizon-store` l’installe et l’ajoute à la liste. Une app dans une fenêtre demande aussi [`quest()`](/guide/virtual-reality/#quest).',
    "An app in [Meta's dashboard](https://developers.meta.com/vr/manage/). Its App ID is under **Development › API**.":
        'Une app dans [le tableau de bord de Meta](https://developers.meta.com/vr/manage/). Son App ID se trouve sous **Development › API**.',
    "[Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), the program that sends the build.":
        '[Le `ovr-platform-util` de Meta](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), le programme qui envoie le build.',
    'A [release key](/guide/google-play/#upload-key). Keep a copy of it and its password: Meta takes each update [signed with the key of the first build](https://developers.meta.com/vr/resources/publish-mobile-app-signing/) alone.':
        'Une [clé de publication](/guide/google-play/#upload-key). Gardez-en une copie, avec son mot de passe\u00a0: Meta n’accepte chaque mise à jour que [signée avec la clé du premier build](https://developers.meta.com/vr/resources/publish-mobile-app-signing/).',
    '`ageGroup` says who the app is for: `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`. Unless the program is on the `PATH`, say where it is:':
        '`ageGroup` indique à qui l’app s’adresse\u00a0: `TEENS_AND_ADULTS`, `MIXED_AGES` ou `CHILDREN`. Si le programme n’est pas dans le `PATH`, indiquez où il se trouve\u00a0:',
    '`crossbind store meta-horizon-store` lists what is left to do at any time, with what each channel has now.':
        '`crossbind store meta-horizon-store` affiche à tout moment ce qu’il reste à faire, avec ce que contient chaque canal.',
    'Verifying your organization': 'Faire vérifier votre organisation',
    "Meta publishes no app of [an organization it has not verified](https://developers.meta.com/vr/resources/publish-organization-verification/), so start with this. If you have no registered business, answer **No / I'm not sure** when the dashboard asks. [Admin verification](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) then checks your own photo ID:":
        "Meta ne publie aucune app d’[une organisation qu’elle n’a pas vérifiée](https://developers.meta.com/vr/resources/publish-organization-verification/)\u202f; commencez donc par là. Si vous n’avez pas d’entreprise enregistrée, répondez **No / I'm not sure** lorsque le tableau de bord pose la question. La [vérification de l’administrateur](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) contrôle alors votre propre pièce d’identité avec photo\u00a0:",
    'The name and the date of birth of your Meta account have to match the ID. Correct them first: the date can change four times in all, a week apart.':
        'Le nom et la date de naissance de votre compte Meta doivent correspondre à la pièce d’identité. Corrigez-les d’abord\u00a0: la date peut changer quatre fois en tout, à une semaine d’intervalle.',
    "Have the ID itself at hand, a passport, a driver's license or an identity card, and a phone with a camera.":
        'Ayez sous la main la pièce elle-même, passeport, permis de conduire ou carte d’identité, et un téléphone avec appareil photo.',
    'The token': 'Le jeton',
    "Meta takes builds with your account's token. Make one in the dashboard under **Account › Account settings › Get Oculus platform utility token**. The first upload in a terminal asks for it, and the system keychain keeps it; `crossbind config delete META_HORIZON_STORE_TOKEN` removes it. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        'Meta accepte les builds avec le jeton de votre compte. Créez-en un dans le tableau de bord, sous **Account › Account settings › Get Oculus platform utility token**. Le premier envoi dans un terminal le demande et le trousseau du système le conserve\u202f; `crossbind config delete META_HORIZON_STORE_TOKEN` le supprime. Le programme de Meta reçoit le jeton sur sa ligne de commande, où d’autres utilisateurs de la machine peuvent le voir pendant son exécution.',
    'Testing on a headset': 'Tester sur un casque',
    'The testing channel an upload puts the build on: `alpha`, `beta`, `rc` or one of your own.':
        'Le canal de test sur lequel un envoi place le build\u00a0: `alpha`, `beta`, `rc` ou l’un des vôtres.',
    'The text of `store/meta-horizon-store/release_notes.txt` goes with the build as its release notes. Then:':
        'Le texte de `store/meta-horizon-store/release_notes.txt` accompagne le build comme notes de version. Ensuite\u00a0:',
    'Under **Release Channels** in the dashboard, invite your testers by email. Invite your own account too, and accept the invitation: Meta lists a channel to its members alone, even where you own the app, and a release needs to see its builds.':
        'Sous **Release Channels**, dans le tableau de bord, invitez par e-mail les personnes qui testent l’app. Invitez aussi votre propre compte et acceptez l’invitation\u00a0: Meta ne montre un canal qu’à ses membres, même si l’app est à vous, et une publication doit voir ses builds.',
    "Wait until Meta has checked the build. Its results are on the build's page in the dashboard.":
        'Attendez que Meta ait contrôlé le build. Les résultats figurent sur la page du build, dans le tableau de bord.',
    'Remove the app from the headset if `crossbind app open` put it there. That build has another key, so the one from the store does not install over it. Its data goes with it.':
        'Supprimez l’app du casque si `crossbind app open` l’y a installée. Ce build a une autre clé, celui du store ne s’installe donc pas par-dessus. Ses données disparaissent avec lui.',
    'Install the app from the store with the invited account, and try all of it, with the controllers and with your hands.':
        'Installez l’app depuis le store avec le compte invité et essayez-la en entier, avec les manettes et avec les mains.',
    "The app's page": 'La page de l’app',
    "Meta takes the page in its dashboard alone, under the app's submission, so crossbind sends none of it. The name takes 40 characters, the short description 500 and the long one 1500. Prepare these pictures as PNG ([Meta's rules](https://developers.meta.com/vr/resources/asset-guidelines/)):":
        'Meta n’accepte la page que dans son tableau de bord, dans la soumission de l’app\u202f; crossbind n’en envoie donc rien. Le nom peut compter 40\u00a0caractères, la description courte 500 et la longue 1500. Préparez ces images en PNG ([les règles de Meta](https://developers.meta.com/vr/resources/asset-guidelines/))\u00a0:',
    'Store image': 'Image du store',
    Pixels: 'Pixels',
    'Hero cover': 'Couverture principale (hero)',
    '3000 × 900': '3000 × 900',
    'Landscape cover': 'Couverture paysage',
    '2560 × 1440': '2560 × 1440',
    'Square cover': 'Couverture carrée',
    '1440 × 1440': '1440 × 1440',
    'Portrait cover': 'Couverture portrait',
    '1008 × 1440': '1008 × 1440',
    Icon: 'Icône',
    '512 × 512': '512 × 512',
    'Logo, transparent': 'Logo, transparent',
    'at most 9000 × 1440': 'au plus 9000 × 1440',
    'Five screenshots': 'Cinq captures d’écran',
    "The covers carry the app's title, away from the edges. The screenshots show five different scenes of the app as it is, with no text or frame added. Two more parts of the submission:":
        'Les couvertures portent le titre de l’app, loin des bords. Les captures montrent cinq scènes différentes de l’app telle qu’elle est, sans texte ni cadre ajouté. Deux autres parties de la soumission\u00a0:',
    "**Age rating**: An app that another store has rated can [use the same IARC certificate](https://developers.meta.com/vr/policy/app-policies/), if its content and features are the same. Play Console shows its number under **App content › Content rating**. Without one, the dashboard opens IARC's questionnaire, which is free.":
        '**Classification par âge**\u00a0: Une app déjà classée par un autre store peut [utiliser le même certificat IARC](https://developers.meta.com/vr/policy/app-policies/) si son contenu et ses fonctionnalités sont identiques. La Play Console affiche son numéro sous **App content › Content rating**. Sans certificat, le tableau de bord ouvre le questionnaire de l’IARC, qui est gratuit.',
    "**Data use**: Only an app that takes user data through Meta's Platform SDK needs a [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/).":
        '**Utilisation des données**\u00a0: Seule une app qui obtient des données d’utilisateurs par le Platform SDK de Meta a besoin d’un [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/).',
    "Meta's review": 'L’examen de Meta',
    '**Submit for Review** stays off until the Production channel has a build. Copy the one your testers have there:':
        '**Submit for Review** reste désactivé tant que le canal Production n’a pas de build. Copiez-y celui de votre groupe de test\u00a0:',
    'For a new app, [nothing goes out yet](https://developers.meta.com/vr/resources/publish-release-channels/). Fill in the rest of the submission first:':
        'Pour une nouvelle app, [rien n’est encore publié](https://developers.meta.com/vr/resources/publish-release-channels/). Remplissez d’abord le reste de la soumission\u00a0:',
    'Why the app needs each permission the dashboard lists, such as the camera, the microphone or the location. Name the feature that uses it.':
        'Pourquoi l’app a besoin de chaque autorisation que liste le tableau de bord, comme la caméra, le micro ou la position. Nommez la fonctionnalité qui l’utilise.',
    'Whether the app shows ads.': 'Si l’app affiche des publicités.',
    'For an app with a sign-in, a test account with something in it to look at. Make one for the review alone, as the reviewer may delete it.':
        'Pour une app avec connexion, un compte de test qui contient quelque chose à voir. Créez-le pour l’examen seul, car la personne qui examine l’app peut le supprimer.',
    "A contact address you read: Meta's questions go there.":
        'Une adresse de contact que vous lisez\u00a0: les questions de Meta y arrivent.',
    'Then press **Submit for Review**, [at least two weeks](https://developers.meta.com/vr/resources/publish-submit/) before the day the app is to be out. You set the release date once Meta has approved the app.':
        'Cliquez ensuite sur **Submit for Review**, [au moins deux semaines](https://developers.meta.com/vr/resources/publish-submit/) avant le jour où l’app doit sortir. Vous fixez la date de sortie une fois l’app approuvée par Meta.',
    Updates: 'Mises à jour',
    'Once Meta has approved the app, `crossbind release meta-horizon-store` gives the newest tested build to everyone at once. To start with a share of the users, set up a [phased release](https://developers.meta.com/vr/resources/publish-phased-releases/) in the dashboard: the command takes no `--rollout`.':
        'Une fois l’app approuvée par Meta, `crossbind release meta-horizon-store` donne le build testé le plus récent à tout le monde en même temps. Pour commencer par une partie des utilisateurs, réglez un [déploiement par étapes](https://developers.meta.com/vr/resources/publish-phased-releases/) dans le tableau de bord\u00a0: la commande n’accepte pas `--rollout`.',
    'From CI': 'Depuis la CI',
    "CI asks nothing, so it takes the token from `CROSSBIND_META_HORIZON_STORE_TOKEN`, a secret. Meta's program has to be on the `PATH` there. The release key goes in as it does for [Google Play](/guide/google-play/#ci). Meta calls its Linux program experimental.":
        'La CI ne demande rien, elle prend donc le jeton dans `CROSSBIND_META_HORIZON_STORE_TOKEN`, un secret. Le programme de Meta doit s’y trouver dans le `PATH`. La clé de publication se fournit comme pour [Google Play](/guide/google-play/#ci). Meta qualifie son programme Linux d’expérimental.',
    'The [meta-horizon-store](/extensions/meta-horizon-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        'L’extension [meta-horizon-store](/extensions/meta-horizon-store/) est cet éditeur\u202f; votre propre extension portant ce nom la remplace ([Extensions](/guide/using-extensions/#replace)). Référence complète\u00a0: [Stores](/reference/app/stores/).',
};
