#import <Foundation/Foundation.h>

#include "language.h"

namespace crossbind::language {
namespace {

// The app's own entry of it, which the system's settings write as well.
NSString *const LANGUAGES = @"AppleLanguages";

}  // namespace

void read(Done done) {
    Value::Array preferred;
    for (NSString *tag in NSLocale.preferredLanguages) preferred.emplace_back(tag.UTF8String);
    NSArray *own = [NSUserDefaults.standardUserDefaults persistentDomainForName:NSBundle.mainBundle.bundleIdentifier][LANGUAGES];
    NSString *chosen = own.firstObject ?: @"";
    done(std::nullopt, Value::Object{{"preferred", std::move(preferred)}, {"chosen", chosen.UTF8String}});
}

void choose(std::string code, Done done) {
    if (code.empty()) [NSUserDefaults.standardUserDefaults removeObjectForKey:LANGUAGES];
    else [NSUserDefaults.standardUserDefaults setObject:@[@(code.c_str())] forKey:LANGUAGES];
    read(std::move(done));
}

}  // namespace crossbind::language
