#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBGoogleUMP;

void crossbind_extension_google_ump(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "google-ump", {"requestConsent", "getStatus", "showPrivacyOptions"}, CBGoogleUMP);
}
