#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBFirebaseFirestore;

extern "C" crossbind::mobile::Stream CBFirebaseFirestoreWatch;

void crossbind_extension_firebase_firestore(crossbind::Registry &registry) {
    crossbind::mobile::watch(registry, "firebase-firestore", {"onDocument"}, CBFirebaseFirestoreWatch);
    crossbind::mobile::bind(registry, "firebase-firestore", {"getDocument", "setDocument", "deleteDocument"}, CBFirebaseFirestore);
}
