#include <crossbind/extension.h>

void crossbind_extension_firebase_messaging(crossbind::Registry &registry) {
    for (auto method : {"requestPermission", "getToken", "subscribe", "unsubscribe", "onMessage", "onNotificationOpened", "onTokenRefresh"}) {
        registry.function(std::string("firebase-messaging.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("firebase-messaging", method, std::move(call));
        });
    }
}
