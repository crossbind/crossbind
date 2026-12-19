// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in Arabic, keyed by its English.
export default {
    'crossbind docker-exec': 'crossbind docker-exec',
    'docker-exec': 'docker-exec',
    'Reuse a Docker container across builds in a workspace.':
        'إعادة استخدام حاوية Docker عبر عمليات البناء في مساحة العمل.',
    'Reuse a Docker container across builds in a workspace. Select the runner with `CROSSBIND_RUNNER=docker-exec`.':
        'إعادة استخدام حاوية Docker عبر عمليات البناء في مساحة العمل. ويُختار المشغّل عبر `CROSSBIND_RUNNER=docker-exec`.',
    'The first build starts the container and leaves it available. A stopped container with the same name can block a later build. Remove it when no builds are running.':
        'يبدأ أول بناء الحاوية ويتركها متاحة. وقد تمنع حاوية متوقفة بالاسم نفسه بناءً لاحقًا. وتُحذف حين لا تجري أي عملية بناء.',
    'Show the commands for reusable containers.': 'عرض أوامر الحاويات القابلة لإعادة الاستخدام.',
    'Remove the containers owned by this workspace. This can interrupt a running build in another project in the same workspace.':
        'إزالة الحاويات التي تملكها مساحة العمل هذه. وقد يقطع ذلك بناءً قيد التشغيل في مشروع آخر في مساحة العمل نفسها.',
};
