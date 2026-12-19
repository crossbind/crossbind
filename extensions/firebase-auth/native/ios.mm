#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBFirebaseAuth;

void crossbind_extension_firebase_auth(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "firebase-auth", {"signInAnonymously", "createUser", "signIn", "getCurrentUser", "getIdToken", "signOut"}, CBFirebaseAuth);
}
