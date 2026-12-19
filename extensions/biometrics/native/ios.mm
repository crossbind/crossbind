#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBBiometrics;

void crossbind_extension_biometrics(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "biometrics", {"isAvailable", "authenticate"}, CBBiometrics);
}
