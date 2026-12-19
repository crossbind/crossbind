#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBFirebaseFunctions;

void crossbind_extension_firebase_functions(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "firebase-functions", {"call"}, CBFirebaseFunctions);
}
