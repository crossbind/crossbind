#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBFirebaseStorage;

void crossbind_extension_firebase_storage(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "firebase-storage", {"upload", "getDownloadURL", "deleteObject"}, CBFirebaseStorage);
}
