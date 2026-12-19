#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBPostHog;

void crossbind_extension_posthog(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "posthog", {"initialize", "identify", "capture", "reset", "flush"}, CBPostHog);
}
