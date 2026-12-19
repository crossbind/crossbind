#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBGoogleSignIn;
extern "C" void CBGoogleURL(NSString *url);

void crossbind_extension_google_sign_in(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "google-sign-in", {"signIn", "signOut"}, CBGoogleSignIn);
    if (registry.options()["scheme"].isString()) {
        registry.onOpenUrl([](const crossbind::OpenUrl &open) { CBGoogleURL([NSString stringWithUTF8String:open.url.c_str()]); });
    }
}
