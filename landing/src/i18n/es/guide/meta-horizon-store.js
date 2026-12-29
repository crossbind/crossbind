// The guide's "Meta Horizon Store" page (src/guide/pages/meta-horizon-store.js) in Spanish, keyed by its English.
export default {
    'Meta Horizon Store': 'Meta Horizon Store',
    "Release a Quest app in the Meta Horizon Store, from your organization's verification and a private testing channel to Meta's review.":
        'Publica una app de Quest en la Meta Horizon Store, desde la verificación de tu organización y un canal de prueba privado hasta la revisión de Meta.',
    "`crossbind upload meta-horizon-store -p android` builds the app's APK and puts it on a private testing channel of the Meta Horizon Store. `crossbind release meta-horizon-store -p android` copies the tested build to the store's own channel, with no build. Meta reviews a new app before it goes out to everyone.":
        '`crossbind upload meta-horizon-store -p android` compila el APK de la app y lo pone en un canal de prueba privado de la Meta Horizon Store. `crossbind release meta-horizon-store -p android` copia la compilación probada al canal propio de la tienda, sin volver a compilar. Meta revisa una app nueva antes de que llegue a todo el mundo.',
    'What it needs': 'Qué necesita',
    "The store's extension: `crossbind add @crossbind/extension-meta-horizon-store` installs and lists it. An app in a window also takes [`quest()`](/guide/virtual-reality/#quest).":
        'La extensión de la tienda: `crossbind add @crossbind/extension-meta-horizon-store` la instala y la incluye en la lista. Una app en una ventana lleva también [`quest()`](/guide/virtual-reality/#quest).',
    "An app in [Meta's dashboard](https://developers.meta.com/vr/manage/). Its App ID is under **Development › API**.":
        'Una app en [el panel de Meta](https://developers.meta.com/vr/manage/). Su App ID está en **Development › API**.',
    "[Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), the program that sends the build.":
        '[El `ovr-platform-util` de Meta](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), el programa que envía la compilación.',
    'A [release key](/guide/google-play/#upload-key). Keep a copy of it and its password: Meta takes each update [signed with the key of the first build](https://developers.meta.com/vr/resources/publish-mobile-app-signing/) alone.':
        'Una [clave de publicación](/guide/google-play/#upload-key). Guarda una copia de ella y de su contraseña: Meta solo acepta cada actualización [firmada con la clave de la primera compilación](https://developers.meta.com/vr/resources/publish-mobile-app-signing/).',
    '`ageGroup` says who the app is for: `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`. Unless the program is on the `PATH`, say where it is:':
        '`ageGroup` dice para quién es la app: `TEENS_AND_ADULTS`, `MIXED_AGES` o `CHILDREN`. Si el programa no está en el `PATH`, indica dónde está:',
    '`crossbind store meta-horizon-store` lists what is left to do at any time, with what each channel has now.':
        '`crossbind store meta-horizon-store` muestra en cualquier momento lo que queda por hacer, con lo que tiene ahora cada canal.',
    'Verifying your organization': 'Verificar tu organización',
    "Meta publishes no app of [an organization it has not verified](https://developers.meta.com/vr/resources/publish-organization-verification/), so start with this. If you have no registered business, answer **No / I'm not sure** when the dashboard asks. [Admin verification](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) then checks your own photo ID:":
        "Meta no publica ninguna app de [una organización que no ha verificado](https://developers.meta.com/vr/resources/publish-organization-verification/), así que empieza por aquí. Si no tienes una empresa registrada, responde **No / I'm not sure** cuando el panel lo pregunte. La [verificación del administrador](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) comprueba entonces tu propio documento de identidad con foto:",
    'The name and the date of birth of your Meta account have to match the ID. Correct them first: the date can change four times in all, a week apart.':
        'El nombre y la fecha de nacimiento de tu cuenta de Meta tienen que coincidir con los del documento. Corrígelos antes: la fecha se puede cambiar cuatro veces en total, con una semana entre cambios.',
    "Have the ID itself at hand, a passport, a driver's license or an identity card, and a phone with a camera.":
        'Ten a mano el propio documento, sea el pasaporte, el permiso de conducir o el documento de identidad, y un teléfono con cámara.',
    'The token': 'El token',
    "Meta takes builds with your account's token. Make one in the dashboard under **Account › Account settings › Get Oculus platform utility token**. The first upload in a terminal asks for it, and the system keychain keeps it; `crossbind config delete META_HORIZON_STORE_TOKEN` removes it. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        'Meta acepta compilaciones con el token de tu cuenta. Crea uno en el panel, en **Account › Account settings › Get Oculus platform utility token**. La primera subida en una terminal lo pide y el llavero del sistema lo guarda; `crossbind config delete META_HORIZON_STORE_TOKEN` lo elimina. El programa de Meta recibe el token en su línea de comandos, donde otros usuarios de la máquina pueden verlo mientras se ejecuta.',
    'Testing on a headset': 'Probar en un visor',
    'The testing channel an upload puts the build on: `alpha`, `beta`, `rc` or one of your own.':
        'El canal de prueba en el que una subida pone la compilación: `alpha`, `beta`, `rc` o uno propio.',
    'The text of `store/meta-horizon-store/release_notes.txt` goes with the build as its release notes. Then:':
        'El texto de `store/meta-horizon-store/release_notes.txt` acompaña a la compilación como notas de la versión. Después:',
    'Under **Release Channels** in the dashboard, invite your testers by email. Invite your own account too, and accept the invitation: Meta lists a channel to its members alone, even where you own the app, and a release needs to see its builds.':
        'En **Release Channels**, en el panel, invita por correo a quienes van a probar la app. Invita también a tu propia cuenta y acepta la invitación: Meta muestra un canal solo a sus miembros, aunque la app sea tuya, y una publicación necesita ver sus compilaciones.',
    "Wait until Meta has checked the build. Its results are on the build's page in the dashboard.":
        'Espera a que Meta haya comprobado la compilación. Los resultados están en su página del panel.',
    'Remove the app from the headset if `crossbind app open` put it there. That build has another key, so the one from the store does not install over it. Its data goes with it.':
        'Quita la app del visor si la puso ahí `crossbind app open`. Esa compilación tiene otra clave, así que la de la tienda no se instala encima. Sus datos se borran con ella.',
    'Install the app from the store with the invited account, and try all of it, with the controllers and with your hands.':
        'Instala la app desde la tienda con la cuenta invitada y pruébala entera, con los mandos y con las manos.',
    "The app's page": 'La página de la app',
    "Meta takes the page in its dashboard alone, under the app's submission, so crossbind sends none of it. The name takes 40 characters, the short description 500 and the long one 1500. Prepare these pictures as PNG ([Meta's rules](https://developers.meta.com/vr/resources/asset-guidelines/)):":
        'Meta acepta la página solo en su panel, dentro del envío de la app, así que crossbind no envía nada de ella. El nombre admite 40 caracteres, la descripción corta 500 y la larga 1500. Prepara estas imágenes en PNG ([las reglas de Meta](https://developers.meta.com/vr/resources/asset-guidelines/)):',
    'Store image': 'Imagen de la tienda',
    Pixels: 'Píxeles',
    'Hero cover': 'Portada principal (hero)',
    '3000 × 900': '3000 × 900',
    'Landscape cover': 'Portada horizontal',
    '2560 × 1440': '2560 × 1440',
    'Square cover': 'Portada cuadrada',
    '1440 × 1440': '1440 × 1440',
    'Portrait cover': 'Portada vertical',
    '1008 × 1440': '1008 × 1440',
    Icon: 'Icono',
    '512 × 512': '512 × 512',
    'Logo, transparent': 'Logotipo, transparente',
    'at most 9000 × 1440': 'como máximo 9000 × 1440',
    'Five screenshots': 'Cinco capturas de pantalla',
    "The covers carry the app's title, away from the edges. The screenshots show five different scenes of the app as it is, with no text or frame added. Two more parts of the submission:":
        'Las portadas llevan el título de la app, lejos de los bordes. Las capturas muestran cinco escenas distintas de la app tal como es, sin texto ni marco añadidos. Otras dos partes del envío:',
    "**Age rating**: An app that another store has rated can [use the same IARC certificate](https://developers.meta.com/vr/policy/app-policies/), if its content and features are the same. Play Console shows its number under **App content › Content rating**. Without one, the dashboard opens IARC's questionnaire, which is free.":
        '**Clasificación por edades**: Una app que otra tienda ya ha clasificado puede [usar el mismo certificado de la IARC](https://developers.meta.com/vr/policy/app-policies/) si su contenido y sus funciones son los mismos. Play Console muestra su número en **App content › Content rating**. Sin certificado, el panel abre el cuestionario de la IARC, que es gratuito.',
    "**Data use**: Only an app that takes user data through Meta's Platform SDK needs a [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/).":
        '**Uso de datos**: Solo una app que obtiene datos de usuarios mediante el Platform SDK de Meta necesita un [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/).',
    "Meta's review": 'La revisión de Meta',
    '**Submit for Review** stays off until the Production channel has a build. Copy the one your testers have there:':
        '**Submit for Review** sigue desactivado hasta que el canal Production tiene una compilación. Copia ahí la que tiene tu grupo de prueba:',
    'For a new app, [nothing goes out yet](https://developers.meta.com/vr/resources/publish-release-channels/). Fill in the rest of the submission first:':
        'Con una app nueva, [todavía no se publica nada](https://developers.meta.com/vr/resources/publish-release-channels/). Rellena antes el resto del envío:',
    'Why the app needs each permission the dashboard lists, such as the camera, the microphone or the location. Name the feature that uses it.':
        'Por qué necesita la app cada permiso que muestra el panel, como la cámara, el micrófono o la ubicación. Nombra la función que lo usa.',
    'Whether the app shows ads.': 'Si la app muestra anuncios.',
    'For an app with a sign-in, a test account with something in it to look at. Make one for the review alone, as the reviewer may delete it.':
        'Para una app con inicio de sesión, una cuenta de prueba con algo dentro que ver. Crea una solo para la revisión, ya que quien la revisa puede borrarla.',
    "A contact address you read: Meta's questions go there.":
        'Una dirección de contacto que leas: ahí llegan las preguntas de Meta.',
    'Then press **Submit for Review**, [at least two weeks](https://developers.meta.com/vr/resources/publish-submit/) before the day the app is to be out. You set the release date once Meta has approved the app.':
        'Después pulsa **Submit for Review**, [al menos dos semanas](https://developers.meta.com/vr/resources/publish-submit/) antes del día en que la app deba salir. La fecha de publicación la eliges cuando Meta ha aprobado la app.',
    Updates: 'Actualizaciones',
    'Once Meta has approved the app, `crossbind release meta-horizon-store` gives the newest tested build to everyone at once. To start with a share of the users, set up a [phased release](https://developers.meta.com/vr/resources/publish-phased-releases/) in the dashboard: the command takes no `--rollout`.':
        'Una vez que Meta ha aprobado la app, `crossbind release meta-horizon-store` da la compilación probada más reciente a todo el mundo a la vez. Para empezar con una parte de los usuarios, configura un [lanzamiento por fases](https://developers.meta.com/vr/resources/publish-phased-releases/) en el panel: el comando no admite `--rollout`.',
    'From CI': 'Desde CI',
    "CI asks nothing, so it takes the token from `CROSSBIND_META_HORIZON_STORE_TOKEN`, a secret. Meta's program has to be on the `PATH` there. The release key goes in as it does for [Google Play](/guide/google-play/#ci). Meta calls its Linux program experimental.":
        'La CI no pregunta nada, así que toma el token de `CROSSBIND_META_HORIZON_STORE_TOKEN`, un secreto. El programa de Meta tiene que estar ahí en el `PATH`. La clave de publicación se da como para [Google Play](/guide/google-play/#ci). Meta llama experimental a su programa para Linux.',
    'The [meta-horizon-store](/extensions/meta-horizon-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        'La extensión [meta-horizon-store](/extensions/meta-horizon-store/) es este publicador; una extensión propia con ese nombre lo reemplaza ([Extensiones](/guide/using-extensions/#replace)). Referencia completa: [Tiendas](/reference/app/stores/).',
};
