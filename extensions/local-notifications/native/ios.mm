#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBLocalNotifications;

void crossbind_extension_local_notifications(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "local-notifications", {"requestPermission", "schedule", "cancel"}, CBLocalNotifications);
}
