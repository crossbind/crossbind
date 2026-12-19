#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBIntercom;

void crossbind_extension_intercom(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "intercom", {"initialize", "login", "loginGuest", "present", "logout"}, CBIntercom);
}
