#import <UIKit/UIKit.h>
#include "crossbind/extension.h"

@interface CBTestCalendar : UIViewController {
@public
    std::optional<crossbind::Call> result;
    UIDatePicker *picker;
}
@end

@implementation CBTestCalendar
- (void)viewDidLoad {
    [super viewDidLoad];
    self.view.backgroundColor = UIColor.systemBackgroundColor;
    self.title = @"Date";
    picker = [UIDatePicker new];
    picker.datePickerMode = UIDatePickerModeDate;
    picker.preferredDatePickerStyle = UIDatePickerStyleInline;
    picker.translatesAutoresizingMaskIntoConstraints = NO;
    [self.view addSubview:picker];
    [NSLayoutConstraint activateConstraints:@[
        [picker.centerXAnchor constraintEqualToAnchor:self.view.centerXAnchor],
        [picker.centerYAnchor constraintEqualToAnchor:self.view.centerYAnchor],
        [picker.widthAnchor constraintLessThanOrEqualToAnchor:self.view.safeAreaLayoutGuide.widthAnchor],
    ]];
    self.navigationItem.leftBarButtonItem = [[UIBarButtonItem alloc] initWithBarButtonSystemItem:UIBarButtonSystemItemCancel
        target:self action:@selector(cancel)];
    self.navigationItem.rightBarButtonItem = [[UIBarButtonItem alloc] initWithBarButtonSystemItem:UIBarButtonSystemItemDone
        target:self action:@selector(done)];
}

- (void)finish:(crossbind::Value)value {
    if (!result) return;
    auto call = *result;
    result.reset();
    [self dismissViewControllerAnimated:YES completion:^{ call.resolve(value); }];
}
- (void)cancel { [self finish:nullptr]; }
- (void)done {
    NSDateFormatter *format = [NSDateFormatter new];
    format.locale = [NSLocale localeWithLocaleIdentifier:@"en_US_POSIX"];
    format.dateFormat = @"yyyy-MM-dd";
    [self finish:[format stringFromDate:picker.date].UTF8String];
}
@end

void crossbind_extension_calendar(crossbind::Registry &registry) {
    // XCUITest can report dark on a headless simulator while even UIScreen
    // continues to report light. Exercise UIKit's real trait propagation
    // on the same mounted tree without changing the device preference.
    if ([NSProcessInfo.processInfo.environment[@"CROSSBIND_TEST_APPEARANCE"] isEqualToString:@"1"]) {
        registry.onWindow([](const crossbind::Window &window) {
            UIWindow *host = (__bridge UIWindow *)window.native();
            host.overrideUserInterfaceStyle = UIUserInterfaceStyleLight;
            UIAction *toggle = [UIAction actionWithHandler:^(__kindof UIAction *action) {
                UIWindow *window = ((UIView *)action.sender).window;
                window.overrideUserInterfaceStyle = window.overrideUserInterfaceStyle == UIUserInterfaceStyleDark
                    ? UIUserInterfaceStyleLight : UIUserInterfaceStyleDark;
            }];
            UIButton *button = [UIButton buttonWithType:UIButtonTypeSystem primaryAction:toggle];
            [button setTitle:@"Theme" forState:UIControlStateNormal];
            button.translatesAutoresizingMaskIntoConstraints = NO;
            [host addSubview:button];
            [NSLayoutConstraint activateConstraints:@[
                [button.topAnchor constraintEqualToAnchor:host.safeAreaLayoutGuide.topAnchor],
                [button.leadingAnchor constraintEqualToAnchor:host.safeAreaLayoutGuide.leadingAnchor constant:12],
                [button.heightAnchor constraintEqualToConstant:44],
            ]];
        });
    }
    registry.function("calendar.open", [](crossbind::Call call) {
        crossbind::onMainThread([call] {
            auto window = crossbind::windowOf(call.page().windowId());
            if (!window || window->page().id() != call.page().id()) return call.reject("calendar: page closed");
            UIViewController *host = ((__bridge UIWindow *)window->native()).rootViewController;
            if (host.presentedViewController) return call.reject("calendar: another screen is open");
            CBTestCalendar *calendar = [CBTestCalendar new];
            calendar->result = call;
            UINavigationController *screen = [[UINavigationController alloc] initWithRootViewController:calendar];
            screen.modalPresentationStyle = UIModalPresentationFullScreen;
            [host presentViewController:screen animated:YES completion:nil];
            __weak UIViewController *weak = screen;
            call.onCancel([weak] { crossbind::onMainThread([weak] { [weak dismissViewControllerAnimated:NO completion:nil]; }); });
        });
    });
}
