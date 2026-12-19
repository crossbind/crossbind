#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBAppleSignIn;

void crossbind_extension_apple_sign_in(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "apple-sign-in", {"signIn"}, CBAppleSignIn);
}
