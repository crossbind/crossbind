// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in Arabic, keyed by its English.
export default {
    'crossbind docker': 'crossbind docker',
    docker: 'docker',
    'Manages the long-lived toolchain containers RUNNER=DOCKER_EXEC runs steps in.':
        'يدير حاويات سلسلة الأدوات طويلة العمر التي يشغّل فيها RUNNER=DOCKER_EXEC الخطوات.',
    '`crossbind docker` manages the toolchain containers `RUNNER=DOCKER_EXEC` runs build steps in.':
        'يدير `crossbind docker` حاويات سلسلة الأدوات التي يشغّل فيها `RUNNER=DOCKER_EXEC` خطوات البناء.',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        'حاوية واحدة لكل صورة سلسلة أدوات ومشروع. وقيمة `[image]` هي `web` (الافتراضية) أو `android` أو `android-app` أو `linux` أو `windows`.',
    Command: 'الأمر',
    Does: 'ما يفعله',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        'ينشئ الحاوية طويلة العمر التي يشغّل فيها `RUNNER=DOCKER_EXEC` الخطوات',
    'starts it': 'يبدؤها',
    'stops it': 'يوقفها',
    'removes it': 'يزيلها',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'يشغّل برنامجًا واحدًا في صورة web كما تفعل خطوة البناء، في `.crossbind/build`',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        'لا يحتاج الافتراضي، `RUNNER=DOCKER_RUN`، إلى أي من هذه: إذ يبدأ حاوية جديدة من الصورة المثبَّتة الإصدار لكل خطوة.',
};
