#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBSentry;

void crossbind_extension_sentry(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "sentry", {"initialize", "captureMessage", "captureException"}, CBSentry);
}
