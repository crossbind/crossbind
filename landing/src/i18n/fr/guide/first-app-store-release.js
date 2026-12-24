// The guide's "Your first App Store release" page (src/guide/pages/first-app-store-release.js) in French, keyed by its
// English.
export default {
    'Your first App Store release': 'Votre première publication sur l’App Store',
    'Take a new iOS or macOS app from its first upload to App Review: what to decide first, what crossbind sends, what you answer yourself and what a reviewer needs.':
        'Menez une nouvelle app iOS ou macOS de son premier envoi jusqu’à App Review\u00a0: ce qu’il faut décider d’abord, ce que crossbind envoie, ce à quoi vous répondez vous-même et ce qu’il faut pour la vérification.',
    'A first release has steps no later one has, and some of them only you can do, in App Store Connect. This page puts them in order. The [App Store](/guide/app-store/) page has each command, file and limit.':
        'Une première publication comporte des étapes que les suivantes n’ont plus, et vous seul pouvez en faire certaines, dans App Store Connect. Cette page les met dans l’ordre. La page [App Store](/guide/app-store/) contient chaque commande, chaque fichier et chaque limite.',
    Step: 'Étape',
    'Who does it': 'Qui s’en charge',
    '[Decide what stays](#decide): the app ID and the name':
        '[Décider de ce qui reste](#decide)\u00a0: l’identifiant de l’app et le nom',
    You: 'Vous',
    '[Upload a build](#upload) and create the app in App Store Connect':
        '[Envoyer un build](#upload) et créer l’app dans App Store Connect',
    'crossbind uploads, you fill in one form': 'crossbind envoie, vous remplissez un formulaire',
    '[Write the store page](#store-page)': '[Rédiger la fiche](#store-page)',
    'You write files, crossbind sends them': 'Vous écrivez les fichiers, crossbind les envoie',
    "[Answer App Store Connect's questions](#questions): price, privacy, rights":
        '[Répondre aux questions d’App Store Connect](#questions)\u00a0: prix, confidentialité, droits',
    'You, on its site': 'Vous, sur le site d’Apple',
    '[Prepare App Review](#review): a demo account, notes, a recording':
        '[Préparer App Review](#review)\u00a0: un compte de démonstration, des notes, un enregistrement',
    '[Try the TestFlight build](#try) as the reviewer will':
        '[Essayer le build de TestFlight](#try) comme lors de la vérification',
    'You, on a real device': 'Vous, sur un véritable appareil',
    '[Submit](#submit)': '[Soumettre](#submit)',
    'crossbind, when you run the command': 'crossbind, quand vous lancez la commande',
    'Decide what stays': 'Décider de ce qui reste',
    '**The app ID**, `app({ id })`. App Store Connect keeps it for good. Sign in with Apple and the links that open your app are tied to it too, so settle it before you set those up. Use a domain you own, reversed: `com.example.myapp`.':
        '**L’identifiant de l’app**, `app({ id })`. App Store Connect le garde définitivement. Sign in with Apple et les liens qui ouvrent votre app en dépendent aussi\u00a0: fixez-le avant de les mettre en place. Prenez un domaine qui vous appartient, à l’envers\u00a0: `com.example.myapp`.',
    '**The name in the store**, at most 30 characters. No other app may have it in the same language.':
        '**Le nom dans la boutique**, 30 caractères au maximum. Aucune autre app ne peut porter ce nom dans la même langue.',
    '**The name under the icon**, `app({ name })`. iOS shortens one that does not fit, and may drop its space. Look at it on a phone.':
        '**Le nom sous l’icône**, `app({ name })`. iOS raccourcit un nom trop long et peut en supprimer l’espace. Regardez-le sur un téléphone.',
    'Then check the app against the [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/). Start with these four:':
        'Comparez ensuite l’app aux [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/). Commencez par ces quatre points\u00a0:',
    'The app is finished: no demo, no beta, no placeholder text, no dead link (2.1, 2.2).':
        'L’app est terminée\u00a0: ni démo, ni bêta, ni texte provisoire, ni lien mort (2.1, 2.2).',
    'An app that lets people create an account lets them delete it too, inside the app (5.1.1).':
        'Une app qui permet de créer un compte permet aussi de le supprimer, dans l’app même (5.1.1).',
    "An app that signs people in with Google or another company's account also offers a login that lets them hide their email address, such as Sign in with Apple (4.8).":
        'Une app où l’on se connecte avec un compte Google ou celui d’une autre entreprise propose aussi une connexion qui permet de masquer son adresse e-mail, comme Sign in with Apple (4.8).',
    'The privacy policy is linked in the app as well as on its store page (5.1.1).':
        'La politique de confidentialité est accessible par un lien dans l’app comme sur la fiche (5.1.1).',
    'Upload a build and create the app': 'Envoyer un build et créer l’app',
    'Upload first, as the upload registers the app ID with Apple, and the form for a new app lists only registered ones:':
        'Commencez par l’envoi, car c’est lui qui enregistre l’identifiant de l’app auprès d’Apple, et le formulaire d’une nouvelle app ne propose que les identifiants enregistrés\u00a0:',
    'Run it in a terminal. It stops at the missing app and opens App Store Connect. Choose **Apps › + › New App**, tick iOS, and macOS if the app goes there too, and pick your app ID as the bundle ID. The SKU is a name for your own records, which nobody else sees: the app ID will do. Then press Enter in the terminal, and the upload goes on without building again.':
        'Lancez la commande dans un terminal. Elle s’arrête, puisque l’app n’existe pas, et ouvre App Store Connect. Choisissez **Apps › + › New App**, cochez iOS, ainsi que macOS si l’app y va aussi, et prenez l’identifiant de votre app comme identifiant de bundle. Le SKU est un nom pour vos propres dossiers, que personne d’autre ne voit\u00a0: l’identifiant de l’app convient. Appuyez ensuite sur Entrée dans le terminal, et l’envoi reprend sans nouvelle compilation.',
    'Write the store page': 'Rédiger la fiche',
    'The page is a folder of files in your project, `store/app-store` ([its files](/guide/app-store/#listing)). A first release needs a description, keywords, a support address, a privacy policy address, a category, the age rating, a copyright line and screenshots.':
        'La fiche est un dossier de fichiers dans votre projet, `store/app-store` ([ses fichiers](/guide/app-store/#listing)). Une première publication demande une description, des mots-clés, une adresse d’assistance, l’adresse de la politique de confidentialité, une catégorie, la classification par âge, une ligne de copyright et des captures d’écran.',
    "**Screenshots**: one set for the large iPhone (`APP_IPHONE_67`), one for the 13-inch iPad (`APP_IPAD_PRO_3GEN_129`) and one for the Mac (`APP_DESKTOP`). App Store Connect scales the iPhone's down for smaller ones: their tabs show the pictures faded, with 0 of 10, and that is fine. Show the app in use.":
        '**Captures d’écran**\u00a0: une série pour le grand iPhone (`APP_IPHONE_67`), une pour l’iPad 13 pouces (`APP_IPAD_PRO_3GEN_129`) et une pour le Mac (`APP_DESKTOP`). App Store Connect réduit celle de l’iPhone pour les modèles plus petits\u00a0: leurs onglets montrent les images estompées, avec 0 of 10, et c’est normal. Montrez l’app en cours d’utilisation.',
    '**Copyright**: the year and the person or company that owns the app, as `2026 Example Ltd.` Apple adds the © sign.':
        '**Copyright**\u00a0: l’année et la personne ou l’entreprise à qui appartient l’app, comme `2026 Example Ltd.` Apple ajoute le signe ©.',
    'Then look at the page in App Store Connect. Change what you do not like in the files and send again: the next send replaces what you type there. The icon shows once a build is attached, which the release does.':
        'Regardez ensuite la fiche dans App Store Connect. Ce qui ne vous plaît pas, modifiez-le dans les fichiers, puis renvoyez-les\u00a0: l’envoi suivant remplace ce que vous saisissez là-bas. L’icône apparaît dès qu’un build est associé, ce que fait la publication.',
    "Answer App Store Connect's questions": 'Répondre aux questions d’App Store Connect',
    'Apple takes these on its site alone. crossbind cannot see all of them, so go through the list yourself:':
        'Apple ne prend ces réponses que sur son site. crossbind ne peut pas toutes les voir\u00a0: parcourez donc la liste vous-même\u00a0:',
    '**Pricing and Availability**: the price, 0 for a free app, and the countries.':
        '**Pricing and Availability**\u00a0: le prix, 0 pour une app gratuite, et les pays.',
    '**App Privacy**: each kind of data that the app, your server and the code you use collect. Then press **Publish**: answers that are only saved do not count.':
        '**App Privacy**\u00a0: chaque type de données que collectent l’app, votre serveur et le code que vous utilisez. Cliquez ensuite sur **Publish**\u00a0: des réponses seulement enregistrées ne comptent pas.',
    "**App Information › Content Rights**: whether the app has or shows other people's content, and that you may use it.":
        '**App Information › Content Rights**\u00a0: si l’app contient ou affiche du contenu d’autrui, et que vous avez le droit de l’utiliser.',
    "**Business**: the agreements Apple asks you to accept, and whether you are a trader under European Union law. A trader's address, phone and email show on the store page there.":
        '**Business**\u00a0: les contrats qu’Apple vous demande d’accepter, et si vous êtes un professionnel (trader) au sens du droit de l’Union européenne. L’adresse, le téléphone et l’e-mail d’un professionnel y figurent sur la fiche.',
    "**App Compliance**: for China mainland, whether the app makes content with AI or needs a security assessment. An open answer holds the app back there alone ([Apple's page](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).":
        '**App Compliance**\u00a0: pour la Chine continentale, si l’app produit du contenu avec l’IA ou demande une évaluation de sécurité. Une réponse manquante ne retient l’app que là-bas ([page d’Apple](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).',
    "**App Store Version Release**, on the version's own page: whether an approved version goes out by itself or waits for you. By itself means that nobody asks you again.":
        '**App Store Version Release**, sur la page de la version\u00a0: si une version approuvée sort d’elle-même ou vous attend. D’elle-même signifie que personne ne vous redemande rien.',
    'Prepare App Review': 'Préparer App Review',
    'A person at Apple opens the app with nothing but what you send. Apple rejects a submission that leaves something out ([its list](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). Everything goes in `store/app-store/review_information/`:':
        'Chez Apple, une personne ouvre l’app avec pour seule aide ce que vous envoyez. Apple refuse une soumission à laquelle il manque quelque chose ([sa liste](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). Tout va dans `store/app-store/review_information/`\u00a0:',
    '**Your contact details**, in `private.json`: name, phone and email. Keep this file out of Git.':
        '**Vos coordonnées**, dans `private.json`\u00a0: nom, téléphone et e-mail. Gardez ce fichier hors de Git.',
    '**A demo account**, in `private.json` too, if the app has a login. It has to work every time, on several devices, until the review ends. A code sent by email or text message never reaches the reviewer, so give this one account a fixed code, and keep nothing of value in it.':
        '**Un compte de démonstration**, dans `private.json` lui aussi, si l’app demande de se connecter. Il doit fonctionner à chaque fois, sur plusieurs appareils, jusqu’à la fin de la vérification. Un code envoyé par e-mail ou par SMS n’arrive jamais à la personne qui vérifie\u00a0: donnez donc un code fixe à ce seul compte, et n’y gardez rien de précieux.',
    '**Something to look at**: put sample content in that account, enough to reach every feature and every permission the app asks for.':
        '**Quelque chose à voir**\u00a0: mettez des exemples de contenu dans ce compte, assez pour atteindre chaque fonctionnalité et chaque autorisation que l’app demande.',
    '**Notes**, in `notes.txt`: what the app is, how to sign in, where each permission is asked for, which services it uses and what you tested it on.':
        '**Des notes**, dans `notes.txt`\u00a0: ce qu’est l’app, comment se connecter, où chaque autorisation est demandée, quels services elle utilise et sur quoi vous l’avez testée.',
    '**A screen recording**, in `attachments/`: a minute that shows the main use and the permissions, one for iOS and one for macOS. Apple requires a video only of an app that needs other hardware, filmed with a camera. For any other app a recording helps where the main use takes more than opening it. Check it for your own location, messages and notifications.':
        '**Un enregistrement d’écran**, dans `attachments/`\u00a0: une minute qui montre l’usage principal et les autorisations, un pour iOS et un pour macOS. Apple n’exige une vidéo que pour une app qui a besoin d’un autre matériel, et filmée avec une caméra. Pour toute autre app, un enregistrement aide quand l’usage principal demande plus que d’ouvrir l’app. Vérifiez que votre position, vos messages et vos notifications n’y apparaissent pas.',
    '`crossbind store app-store --send` sends these too. Where the iOS and macOS apps differ, give each [its own notes and files](/reference/app/stores/#store-metadata-files).':
        '`crossbind store app-store --send` les envoie aussi. Si les apps iOS et macOS diffèrent, donnez à chacune [ses propres notes et fichiers](/reference/app/stores/#store-metadata-files).',
    'Try the TestFlight build': 'Essayer le build de TestFlight',
    'The build TestFlight has is the one the reviewer gets. Install it on a real device, not a simulator, and follow your own notes line by line:':
        'Le build de TestFlight est celui qui sera vérifié. Installez-le sur un véritable appareil, pas dans un simulateur, et suivez vos propres notes ligne par ligne\u00a0:',
    'Sign out, then sign in with the demo account.':
        'Déconnectez-vous, puis connectez-vous avec le compte de démonstration.',
    'Create a new account, and delete it.': 'Créez un nouveau compte, puis supprimez-le.',
    'Allow each permission, then refuse it: the app says what is missing and goes on.':
        'Accordez chaque autorisation, puis refusez-la\u00a0: l’app dit ce qui manque et continue.',
    'Open every link of the store page and of the app.': 'Ouvrez chaque lien de la fiche et de l’app.',
    'A fault you find here costs you an upload. The same fault costs a rejection once the reviewer finds it.':
        'Un défaut trouvé ici vous coûte un envoi. Le même défaut coûte un refus s’il est trouvé pendant la vérification.',
    Submit: 'Soumettre',
    'This attaches the newest TestFlight build, sends the page and hands each version to App Review. Apple reviews iOS and macOS apart, so one may go out before the other. It asks nothing first: when an agent works for you, have it wait for your word before this command.':
        'La commande associe le build TestFlight le plus récent, envoie la fiche et remet chaque version à App Review. Apple vérifie iOS et macOS séparément\u00a0: l’une peut donc sortir avant l’autre. Elle ne demande rien au préalable\u00a0: si un agent travaille pour vous, faites-lui attendre votre accord avant cette commande.',
    'While a version waits or is in review, its build and its screenshots stay as they are, and so do the name, the subtitle, the privacy policy address, the categories and the age rating, which both platforms share. Keep your server up, and leave the demo account and its content alone.':
        'Tant qu’une version attend ou est en cours de vérification, son build et ses captures d’écran restent tels quels, tout comme le nom, le sous-titre, l’adresse de la politique de confidentialité, les catégories et la classification par âge, que les deux plateformes partagent. Laissez votre serveur en marche, et ne touchez ni au compte de démonstration ni à son contenu.',
    "To take it back, choose **App Review** in App Store Connect's sidebar, then the submission, then **Cancel Submission**. A later release starts the review over.":
        'Pour la retirer, choisissez **App Review** dans la barre latérale d’App Store Connect, puis la soumission, puis **Cancel Submission**. Une publication ultérieure reprend la vérification depuis le début.',
    "After Apple's answer": 'Après la réponse d’Apple',
    '**Approved**: the version goes out by itself, or once you press **Release This Version**. Allow a day for it to show in every country. Then turn off the fixed code of the demo account, and put the store link on your site.':
        '**Approuvée**\u00a0: la version sort d’elle-même, ou lorsque vous cliquez sur **Release This Version**. Comptez un jour pour qu’elle apparaisse dans tous les pays. Désactivez ensuite le code fixe du compte de démonstration, et mettez le lien de la boutique sur votre site.',
    '**Rejected, and the reviewer missed something**: answer with **Reply to App Review**, on the App Review page. Say where to tap, or attach a recording. This needs no new build.':
        '**Refusée, alors que quelque chose a échappé à la vérification**\u00a0: répondez avec **Reply to App Review**, sur la page App Review. Dites où toucher l’écran, ou joignez un enregistrement. Aucun nouveau build n’est nécessaire.',
    '**Rejected, and the text or a picture is at fault**: cancel the submission, correct the files and run `crossbind release app-store` again.':
        '**Refusée à cause d’un texte ou d’une image**\u00a0: annulez la soumission, corrigez les fichiers et relancez `crossbind release app-store`.',
    '**Rejected, and the app is at fault**: correct it, cancel the submission, upload a new build, try it, and release again. The version number may stay: each upload takes the next build number.':
        '**Refusée à cause d’un défaut de l’app**\u00a0: corrigez-le, annulez la soumission, envoyez un nouveau build, essayez-le et publiez de nouveau. Le numéro de version peut rester le même\u00a0: chaque envoi prend le numéro de build suivant.',
};
