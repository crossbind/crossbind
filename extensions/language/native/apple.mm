#import <Foundation/Foundation.h>
#include <TargetConditionals.h>
#if TARGET_OS_IPHONE
#import <UIKit/UIKit.h>
#endif

#include "language.h"

namespace crossbind::language {
namespace {

// The app's own entry of it, which the system's settings write as well.
NSString *const LANGUAGES = @"AppleLanguages";

#if TARGET_OS_IPHONE
// UIKit reads its direction as the app starts: bars, sheets and gestures take the new language's here, and before iOS 17
// at the next start.
void turn() {
    if (@available(iOS 17.0, *)) {
        NSString *language = [NSBundle preferredLocalizationsFromArray:NSBundle.mainBundle.localizations
                                                        forPreferences:NSLocale.preferredLanguages].firstObject;
        const BOOL isRtl = [NSLocale characterDirectionForLanguage:language] == NSLocaleLanguageDirectionRightToLeft;
        for (UIScene *scene in UIApplication.sharedApplication.connectedScenes) {
            if (![scene isKindOfClass:UIWindowScene.class]) continue;
            ((UIWindowScene *)scene).traitOverrides.layoutDirection = isRtl ? UITraitEnvironmentLayoutDirectionRightToLeft
                                                                            : UITraitEnvironmentLayoutDirectionLeftToRight;
        }
    }
}
#endif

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
#if TARGET_OS_IPHONE
    onMainThread([done = std::move(done)] {
        turn();
        read(done);
    });
#else
    read(std::move(done));
#endif
}

}  // namespace crossbind::language
