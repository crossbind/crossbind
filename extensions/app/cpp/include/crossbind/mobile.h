#pragma once

#include <crossbind/extension.h>
#import <Foundation/Foundation.h>

// The Xcode target implements each entry as a Swift function with a C symbol.
// The arguments and results cross the boundary as Foundation's JSON types.
namespace crossbind::mobile {
using Reply = void (^)(id, NSString *);
using Entry = void(NSString *, NSDictionary *, Reply);

inline std::string text(NSString *string) {
    NSData *data = [string dataUsingEncoding:NSUTF8StringEncoding];
    return data.length ? std::string(static_cast<const char *>(data.bytes), data.length) : std::string();
}

inline Value value(id item) {
    if (!item || item == NSNull.null) return {};
    if ([item isKindOfClass:NSString.class]) return text(item);
    if ([item isKindOfClass:NSNumber.class]) {
        if (CFGetTypeID((__bridge CFTypeRef)item) == CFBooleanGetTypeID()) return [item boolValue] != NO;
        return [item doubleValue];
    }
    if ([item isKindOfClass:NSArray.class]) {
        Value::Array array;
        for (id element in item) array.push_back(value(element));
        return array;
    }
    Value::Object object;
    for (NSString *key in item) object.emplace_back(text(key), value([item objectForKey:key]));
    return object;
}

inline void bind(Registry &registry, const std::string &name, std::initializer_list<const char *> methods, Entry *entry) {
    for (auto method : methods) {
        registry.function(name + "." + method, [entry, method](Call call) {
            auto json = call.options().json();
            NSData *data = [NSData dataWithBytes:json.data() length:json.size()];
            id options = [NSJSONSerialization JSONObjectWithData:data options:0 error:nil];
            if (![options isKindOfClass:NSDictionary.class]) return call.reject("Expected an options object");
            onMainThread([entry, method, options, call] {
                entry([NSString stringWithUTF8String:method], options, ^(id result, NSString *error) {
                    if (error) call.reject(text(error));
                    else call.resolve(value(result));
                });
            });
        });
    }
}
// Swift retains the message callback while a watch is active. The host cancels
// the call on navigation too, including when cancellation races with setup.
using Stop = void (^)(void);
using Stream = void(NSString *, NSDictionary *, Reply, void (^)(Stop));

inline void watch(Registry &registry, const std::string &name, std::initializer_list<const char *> methods, Stream *entry) {
    for (auto method : methods) {
        registry.function(name + "." + method, [entry, method](Call call) {
            auto json = call.options().json();
            NSData *data = [NSData dataWithBytes:json.data() length:json.size()];
            id options = [NSJSONSerialization JSONObjectWithData:data options:0 error:nil];
            if (![options isKindOfClass:NSDictionary.class]) return call.reject("Expected an options object");
            onMainThread([entry, method, options, call] {
                entry([NSString stringWithUTF8String:method], options, ^(id item, NSString *error) {
                    if (error) call.reject(text(error));
                    else call.send(value(item));
                }, ^(Stop stop) {
                    call.onCancel([stop] { onMainThread([stop] { stop(); }); });
                });
            });
        });
    }
}
}  // namespace crossbind::mobile
