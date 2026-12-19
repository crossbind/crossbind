#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBFirebaseMessaging;

extern "C" crossbind::mobile::Stream CBFirebaseMessagingWatch;

extern "C" void CBFirebaseNotice(NSString *, NSDictionary *);

static void notify(NSString *event, const crossbind::Value &payload, NSString *title, NSString *body) {
    auto json = payload.json();
    NSData *bytes = [NSData dataWithBytes:json.data() length:json.size()];
    NSDictionary *info = [NSJSONSerialization JSONObjectWithData:bytes options:0 error:nil];
    if (![info isKindOfClass:NSDictionary.class] || !info[@"gcm.message_id"]) return;
    NSMutableDictionary *data = [NSMutableDictionary dictionary];
    for (NSString *key in info) {
        if ([key hasPrefix:@"gcm."] || [key hasPrefix:@"google."] || [key isEqual:@"aps"]) continue;
        if ([info[key] isKindOfClass:NSString.class]) data[key] = info[key];
    }
    NSMutableDictionary *message = [@{@"messageId": info[@"gcm.message_id"], @"data": data} mutableCopy];
    if (title.length) message[@"title"] = title;
    if (body.length) message[@"body"] = body;
    CBFirebaseNotice(event, message);
}

void crossbind_extension_firebase_messaging(crossbind::Registry &registry) {
    registry.onNotification([](const crossbind::Notification &note) {
        if (!note.isRemote() || (note.isAnswered() && !note.isTap())) return;
        notify(note.isTap() ? @"onNotificationOpened" : @"onMessage", note.payload(),
               [NSString stringWithUTF8String:note.title().c_str()], [NSString stringWithUTF8String:note.body().c_str()]);
    });
    registry.onPushMessage([](const crossbind::Value &payload, crossbind::PushDone done) {
        notify(@"onMessage", payload, nil, nil);
        done.noData();
    });
    crossbind::mobile::watch(registry, "firebase-messaging", {"onMessage", "onNotificationOpened", "onTokenRefresh"}, CBFirebaseMessagingWatch);
    crossbind::mobile::bind(registry, "firebase-messaging", {"requestPermission", "getToken", "subscribe", "unsubscribe"}, CBFirebaseMessaging);
}
