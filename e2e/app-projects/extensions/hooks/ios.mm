// iOS hands a running app a link of a site its association names as a user activity of the web: the hook hands the
// scene's delegate one, as iOS does, where xcrun simctl openurl stops at SpringBoard's question to its user. And the
// alert up, as its user reads it, and its button pressed: the run's way to the preview extension's question on iOS,
// where no public way presses an alert's button and an alert's views are no elements of accessibility until an
// assistive technology runs. The press dismisses the alert, then runs the action's own handler, as a tap on it does,
// through UIAlertAction's handler key, which the fixture alone reads.
#include "crossbind/extension.h"

#include <cmath>

#import <UIKit/UIKit.h>
#import <WebKit/WebKit.h>

namespace {

using crossbind::Call;
using crossbind::Value;

std::string textOf(NSString *text) { return text.UTF8String ?: ""; }

// The preview's pill window, on the app window's scene above its alerts, while it shows.
UIWindow *pillWindow() {
    UIWindow *app = (__bridge UIWindow *)crossbind::appWindow();
    for (UIWindow *each in app.windowScene.windows) {
        if (each.windowLevel == UIWindowLevelAlert + 1 && !each.hidden) return each;
    }
    return nil;
}

UIViewController *topOf(UIWindow *window) {
    UIViewController *top = window.rootViewController;
    while (top.presentedViewController) top = top.presentedViewController;
    return top;
}

// The top alert, of the pill's window first, which the preview's own alerts come from, and the window it is in.
UIAlertController *alertUp(std::string *in = nullptr) {
    for (UIWindow *window : {pillWindow(), (__bridge UIWindow *)crossbind::appWindow()}) {
        UIViewController *top = window ? topOf(window) : nil;
        if (![top isKindOfClass:UIAlertController.class]) continue;
        if (in) *in = window == (__bridge UIWindow *)crossbind::appWindow() ? "app" : "pill";
        return (UIAlertController *)top;
    }
    return nil;
}

UIButton *pillOf(UIWindow *window) {
    for (UIView *each in window.rootViewController.view.subviews) {
        if ([each isKindOfClass:UIButton.class]) return (UIButton *)each;
    }
    return nil;
}

// The preview's Permissions, a table in a navigation controller that a window presents, and that window.
UITableViewController *permissionsUp(std::string *in = nullptr) {
    for (UIWindow *window : {pillWindow(), (__bridge UIWindow *)crossbind::appWindow()}) {
        for (UIViewController *shown = window.rootViewController.presentedViewController; shown; shown = shown.presentedViewController) {
            UIViewController *top = [shown isKindOfClass:UINavigationController.class] ? ((UINavigationController *)shown).topViewController : nil;
            if (![top isKindOfClass:UITableViewController.class]) continue;
            if (in) *in = window == pillWindow() ? "pill" : "app";
            return (UITableViewController *)top;
        }
    }
    return nil;
}

// Its rows' words, in order, each with its switch where it has one.
std::vector<std::pair<std::string, UISwitch *>> rowsOf(UITableViewController *table) {
    std::vector<std::pair<std::string, UISwitch *>> rows;
    [table.tableView layoutIfNeeded];
    for (NSInteger row = 0; row < [table.tableView numberOfRowsInSection:0]; row += 1) {
        UITableViewCell *cell = [table.tableView cellForRowAtIndexPath:[NSIndexPath indexPathForRow:row inSection:0]];
        id words = cell.contentConfiguration;
        rows.emplace_back([words isKindOfClass:UIListContentConfiguration.class] ? textOf(((UIListContentConfiguration *)words).text) : "",
            [cell.accessoryView isKindOfClass:UISwitch.class] ? (UISwitch *)cell.accessoryView : nil);
    }
    return rows;
}

Value permissionsState() {
    std::string in;
    UITableViewController *table = permissionsUp(&in);
    if (!table) return Value();
    Value::Array rows;
    for (const auto &[words, control] : rowsOf(table)) rows.emplace_back(Value::Object{{"words", words}, {"on", control ? Value(static_cast<bool>(control.on)) : Value()}});
    return Value::Object{{"title", textOf(table.title)}, {"in", in}, {"rows", rows}, {"done", table.navigationItem.rightBarButtonItem != nil}};
}

// A switch of Permissions turned as a tap turns it, which sends its change; or its Done.
std::optional<std::string> pressInPermissions(UITableViewController *table, const std::string &item) {
    if (item == "Done") {
        UIBarButtonItem *done = table.navigationItem.rightBarButtonItem;
        if (!done) return "crossbind e2e: Permissions has no Done";
        [UIApplication.sharedApplication sendAction:done.action to:done.target from:done forEvent:nil];
        return std::nullopt;
    }
    for (const auto &[words, control] : rowsOf(table)) {
        if (words != item || !control) continue;
        [control setOn:!control.on animated:NO];
        [control sendActionsForControlEvents:UIControlEventValueChanged];
        return std::nullopt;
    }
    return "crossbind e2e: Permissions has no switch " + item;
}

}  // namespace

// What the alert up shows, or null: its title and message, its actions and the one Return presses.
void questionUp(Call call) {
    crossbind::onMainThread([call] {
        std::string in;
        UIAlertController *alert = alertUp(&in);
        if (!alert) {
            call.resolve();
            return;
        }
        Value::Array titles;
        for (UIAlertAction *action in alert.actions) titles.emplace_back(textOf(action.title));
        const Value preferred = alert.preferredAction ? Value(textOf(alert.preferredAction.title)) : Value();
        call.resolve(Value::Object{{"texts", Value::Array{textOf(alert.title), textOf(alert.message)}}, {"buttons", titles}, {"preferred", preferred}, {"focused", Value()},
            {"window", in}});
    });
}

// An alert's action run as a tap on it runs it: the alert dismissed, then the action's own handler.
std::optional<std::string> pressAction(UIAlertController *alert, const std::string &button, std::function<void()> then) {
    UIAlertAction *pressed = nil;
    for (UIAlertAction *action in alert.actions) {
        if (textOf(action.title) == button) pressed = action;
    }
    if (!pressed) return "crossbind e2e: the alert has no action " + button;
    id handler = nil;
    @try {
        handler = [pressed valueForKey:@"handler"];
    } @catch (NSException *exception) {
        return "crossbind e2e: UIAlertAction has no handler key: " + textOf(exception.reason);
    }
    // A Cancel with no handler of its own dismisses its alert alone, as a tap on it does.
    if (!handler && pressed.style != UIAlertActionStyleCancel) return "crossbind e2e: the action " + button + " has no handler";
    void (^run)(UIAlertAction *) = handler;
    [alert.presentingViewController dismissViewControllerAnimated:NO
                                                       completion:^{
                                                           if (run) run(pressed);
                                                           then();
                                                       }];
    return std::nullopt;
}

// The top alert, known by its words, the project's name among them, pressed at the action of this title.
void pressInQuestion(Call call) {
    const std::string button = call.options()["button"].asString();
    const std::string words = call.options()["words"].asString();
    const double ms = call.options()["ms"].asNumber(0);
    const auto press = [button, words](std::function<void(std::optional<std::string>)> done) {
        UIAlertController *alert = alertUp();
        if (!alert || textOf(alert.title) != words) return done("crossbind e2e: no alert up asks " + words);
        const std::optional<std::string> failure = pressAction(alert, button, [done] { done(std::nullopt); });
        if (failure) done(failure);
    };
    if (ms > 0) {
        call.resolve();
        dispatch_after(dispatch_time(DISPATCH_TIME_NOW, static_cast<int64_t>(ms * NSEC_PER_MSEC)), dispatch_get_main_queue(), ^{
            press([](std::optional<std::string>) {});
        });
        return;
    }
    crossbind::onMainThread([call, press] {
        press([call](std::optional<std::string> failure) {
            if (failure) call.reject(*failure);
            else call.resolve();
        });
    });
}

void handLinkAsIos(crossbind::Call call) {
    const std::string url = call.options()["url"].asString();
    crossbind::onMainThread([call, url] {
        UIWindowScene *scene = nil;
        for (UIScene *each in UIApplication.sharedApplication.connectedScenes) {
            if ([each isKindOfClass:UIWindowScene.class]) scene = (UIWindowScene *)each;
        }
        id<UISceneDelegate> delegate = scene.delegate;
        if (![delegate respondsToSelector:@selector(scene:continueUserActivity:)]) {
            call.reject("crossbind e2e: no scene of the app's continues a user activity");
            return;
        }
        NSUserActivity *activity = [[NSUserActivity alloc] initWithActivityType:NSUserActivityTypeBrowsingWeb];
        activity.webpageURL = [NSURL URLWithString:@(url.c_str())];
        [delegate scene:scene continueUserActivity:activity];
        call.resolve();
    });
}

// The preview's pill as its user sees it on iOS: its window above the app's, its words and where it is on the screen,
// and its menu while it is open; the pill tapped as its own action, and an item of its menu pressed as a tap on it
// runs, now or once ms passed, as when a page's own dialog will hold the page.
Value indicatorState() {
    UIWindow *window = pillWindow();
    UIButton *pill = window ? pillOf(window) : nil;
    if (!pill) return Value::Object{{"up", false}};
    const CGRect frame = [pill convertRect:pill.bounds toCoordinateSpace:window.screen.coordinateSpace];
    const CGFloat scale = window.screen.scale;
    Value::Object state{{"up", true}, {"words", textOf(pill.configuration.title ?: pill.currentTitle)}, {"label", textOf(pill.accessibilityLabel)},
        {"level", static_cast<double>(window.windowLevel)}, {"appLevel", static_cast<double>(((__bridge UIWindow *)crossbind::appWindow()).windowLevel)},
        {"frame", Value::Array{frame.origin.x * scale, frame.origin.y * scale, frame.size.width * scale, frame.size.height * scale}}};
    UIViewController *top = topOf(window);
    if ([top isKindOfClass:UIAlertController.class] && ((UIAlertController *)top).preferredStyle == UIAlertControllerStyleActionSheet) {
        UIAlertController *menu = (UIAlertController *)top;
        Value::Array actions;
        for (UIAlertAction *action in menu.actions) actions.emplace_back(textOf(action.title));
        state.emplace_back("menu", Value::Object{{"title", textOf(menu.title)}, {"message", textOf(menu.message)}, {"items", actions}});
    }
    const Value permissions = permissionsState();
    if (!permissions.isNull()) state.emplace_back("permissions", permissions);
    return Value(std::move(state));
}

void indicatorUp(Call call) {
    crossbind::onMainThread([call] { call.resolve(indicatorState()); });
}

namespace {

// How often, and how many times, a press looks whether the menu it waits for came up whole.
constexpr int64_t UP_POLL_MS = 50;
constexpr int UP_TRIES = 100;

// The menus a press waits for, which no other press takes; on the main thread.
NSHashTable<UIAlertController *> *waitedFor;

UIAlertController *menuOf(UIViewController *shown) {
    const bool isMenu = [shown isKindOfClass:UIAlertController.class] && ((UIAlertController *)shown).preferredStyle == UIAlertControllerStyleActionSheet;
    return isMenu ? (UIAlertController *)shown : nil;
}

// then gets whether the menu came up whole and is not going away, once it is no longer coming up: no presentation of
// the pill's window tells its end to another.
void onceUp(UIAlertController *menu, int tries, void (^then)(bool isUp)) {
    if (!menu.isBeingPresented || tries <= 0) {
        then(!menu.isBeingPresented && !menu.isBeingDismissed && menu.presentingViewController != nil);
        return;
    }
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, UP_POLL_MS * static_cast<int64_t>(NSEC_PER_MSEC)), dispatch_get_main_queue(), ^{ onceUp(menu, tries - 1, then); });
}

// then once no menu of the pill's window is coming up, going away or waited for by another press, or once the tries ran
// out: what a press in turn waits for where a press at once is refused.
void onceMenuStill(int tries, void (^then)(void)) {
    UIWindow *window = pillWindow();
    UIAlertController *menu = window ? menuOf(topOf(window)) : nil;
    const bool isMoving = menu && (menu.isBeingPresented || menu.isBeingDismissed || [waitedFor containsObject:menu]);
    if (!isMoving || tries <= 0) return then();
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, UP_POLL_MS * static_cast<int64_t>(NSEC_PER_MSEC)), dispatch_get_main_queue(), ^{ onceMenuStill(tries - 1, then); });
}

}  // namespace

void pressIndicator(Call call) {
    const std::string item = call.options()["item"].asString();
    const double ms = call.options()["ms"].asNumber(0);
    const bool isInTurn = call.options()["inTurn"].asBool(false);
    auto press = [item](std::function<void(std::optional<std::string>)> done) {
        if (UITableViewController *permissions = permissionsUp()) return done(pressInPermissions(permissions, item));
        UIWindow *window = pillWindow();
        UIButton *pill = window ? pillOf(window) : nil;
        if (!pill) return done("crossbind e2e: no pill is up");
        if (!waitedFor) waitedFor = [NSHashTable weakObjectsHashTable];
        // A menu up already is pressed as its user presses an open one: once it came up whole, while it is not going
        // away, and where no other press waits for it. Else a tap at the pill's middle, which reaches the pill alone where
        // nothing the pill's window presents covers it, and the menu that tap opened, once it came up whole.
        UIAlertController *menu = menuOf(topOf(window));
        if (menu && (menu.isBeingPresented || menu.isBeingDismissed || [waitedFor containsObject:menu])) {
            return done("crossbind e2e: the pill's menu is coming up or going away, or another press waits for it");
        }
        if (!menu) {
            const CGPoint middle = [pill convertPoint:CGPointMake(CGRectGetMidX(pill.bounds), CGRectGetMidY(pill.bounds)) toView:window];
            UIView *hit = [window hitTest:middle withEvent:nil];
            if (![hit isDescendantOfView:pill]) return done("crossbind e2e: the pill is covered by " + textOf(NSStringFromClass(hit.class)));
            [pill sendActionsForControlEvents:UIControlEventTouchUpInside];
            if (item == "menu") return done(std::nullopt);
            menu = menuOf(topOf(window));
            if (!menu) return done("crossbind e2e: the pill opened no menu");
        } else if (item == "menu") {
            return done(std::nullopt);
        }
        [waitedFor addObject:menu];
        onceUp(menu, UP_TRIES, ^(bool isUp) {
            [waitedFor removeObject:menu];
            if (!isUp) return done("crossbind e2e: the pill's menu went away before its press");
            // A menu left in a pill's window that its preview's end hid is no user's to press.
            if (pillWindow() != window) return done("crossbind e2e: the pill's menu is in a window no longer shown");
            done(pressAction(menu, item, [] {}));
        });
    };
    if (ms > 0) {
        call.resolve();
        dispatch_after(dispatch_time(DISPATCH_TIME_NOW, static_cast<int64_t>(ms * NSEC_PER_MSEC)), dispatch_get_main_queue(), ^{
            // An armed press answers no step: what it refused is noted at the run's endpoint.
            press([item](std::optional<std::string> failure) {
                if (!failure) return;
                const std::string noted = Value(Value::Object{{"event", "press"}, {"item", item}, {"failure", *failure}}).json();
                crossbind::invoke("e2e-hooks.ask", Value::Object{{"path", "/report"}, {"body", noted}}, [](std::optional<std::string>, Value) {});
            });
        });
        return;
    }
    crossbind::onMainThread([call, press, isInTurn] {
        const auto answer = [call](std::optional<std::string> failure) {
            if (failure) call.reject(*failure);
            else call.resolve();
        };
        if (!isInTurn) return press(answer);
        onceMenuStill(UP_TRIES, ^{ press(answer); });
    });
}

// A switch of Permissions held, with the sheet whose action it sends, while the preview ends by the app's own code,
// then turned: a change that comes as its preview ends.
void pressAfterEnd(Call call) {
    const std::string words = call.options()["item"].asString();
    crossbind::onMainThread([call, words] {
        UITableViewController *table = permissionsUp();
        UISwitch *held = nil;
        if (table) {
            for (const auto &[each, control] : rowsOf(table)) {
                if (each == words) held = control;
            }
        }
        if (!held) {
            call.reject("crossbind e2e: Permissions has no switch " + words + " to hold");
            return;
        }
        crossbind::invoke("preview.close", Value::Object{}, [call, held, table](std::optional<std::string> failure, Value) {
            crossbind::onMainThread([call, held, table, failure] {
                [held setOn:!held.on animated:NO];
                [held sendActionsForControlEvents:UIControlEventValueChanged];
                if (failure) call.reject(*failure);
                else call.resolve(Value::Object{{"on", static_cast<bool>(held.on)}, {"sheet", textOf(NSStringFromClass(table.class))}});
            });
        });
    });
}

void gesture(Call call) {
    NSString *script = @(call.options()["script"].asString().c_str());
    crossbind::onMainThread([call, script] {
        [(__bridge WKWebView *)crossbind::appWebView() evaluateJavaScript:script completionHandler:^(id, NSError *error) {
            if (error) call.reject(textOf(error.localizedDescription));
            else call.resolve();
        }];
    });
}

namespace {

// The indicator and each alert the app's windows show now, as a note of this tag.
Value noteOf(const std::string &tag) {
    Value::Array alerts;
    for (UIWindow *window : {pillWindow(), (__bridge UIWindow *)crossbind::appWindow()}) {
        for (UIViewController *shown = window.rootViewController.presentedViewController; shown; shown = shown.presentedViewController) {
            if (![shown isKindOfClass:UIAlertController.class]) continue;
            alerts.emplace_back(Value::Object{{"window", window == pillWindow() ? "pill" : "app"}, {"title", textOf(((UIAlertController *)shown).title)}});
        }
    }
    return Value::Object{{"event", "later"}, {"tag", tag}, {"indicator", indicatorState()}, {"alerts", alerts}};
}

// Whether the app's windows show an alert of each of these titles, which the pill's menu, a sheet, is not, and
// Permissions where asked, with nothing they show coming up or going away.
bool isUpWhole(std::vector<std::string> titles, bool isPermissions) {
    for (UIWindow *window : {pillWindow(), (__bridge UIWindow *)crossbind::appWindow()}) {
        for (UIViewController *shown = window.rootViewController.presentedViewController; shown; shown = shown.presentedViewController) {
            if (shown.isBeingPresented || shown.isBeingDismissed) return false;
            UIAlertController *alert = [shown isKindOfClass:UIAlertController.class] ? (UIAlertController *)shown : nil;
            if (alert.preferredStyle == UIAlertControllerStyleAlert) std::erase(titles, textOf(alert.title));
        }
    }
    return titles.empty() && (!isPermissions || permissionsUp() != nil);
}

// then once isUpWhole holds, or once the tries ran out, as a press waits for its menu.
void onceUpWhole(std::vector<std::string> titles, bool isPermissions, int tries, void (^then)(void)) {
    if (tries <= 0 || isUpWhole(titles, isPermissions)) return then();
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, UP_POLL_MS * static_cast<int64_t>(NSEC_PER_MSEC)), dispatch_get_main_queue(), ^{
        onceUpWhole(titles, isPermissions, tries - 1, then);
    });
}

}  // namespace

// The indicator and what the app shows over the page noted at the run's endpoint once ms passed, as when the page's own
// dialog will hold the page; a file input of the page clicked as its user's click, the picker it brings up read, and
// closed as its user's Cancel closes it.
void noteLater(const std::string &endpoint, Call call) {
    const double ms = call.options()["ms"].asNumber();
    const std::string tag = call.options()["tag"].asString();
    call.resolve();
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, static_cast<int64_t>(ms * NSEC_PER_MSEC)), dispatch_get_main_queue(), ^{
        crossbind::fetch("POST", endpoint + "/report?role=app", {{"Content-Type", "application/json"}}, noteOf(tag).json(), [](std::optional<std::string>, crossbind::FetchResponse) {});
    });
}

// The same note, as a step's press in turn takes it: once the alerts of the titles given and, where asked, Permissions are
// up whole, five seconds at most, and answered once the endpoint has it.
void noteWhenUp(const std::string &endpoint, Call call) {
    const std::string tag = call.options()["note"].asString();
    std::vector<std::string> titles;
    if (!call.options()["alerts"].isNull()) {
        for (const Value &title : call.options()["alerts"].asArray()) titles.push_back(title.asString());
    }
    const bool isPermissions = call.options()["permissions"].asBool(false);
    crossbind::onMainThread([endpoint, call, tag, titles, isPermissions] {
        onceUpWhole(titles, isPermissions, UP_TRIES, ^{
            crossbind::fetch("POST", endpoint + "/report?role=app", {{"Content-Type", "application/json"}}, noteOf(tag).json(),
                [call](std::optional<std::string> failure, crossbind::FetchResponse) {
                    if (failure) call.reject(*failure);
                    else call.resolve();
                });
        });
    });
}

// WebKit's own picker for a file input, which it presents over the app's window.
void pickerUp(Call call) {
    crossbind::onMainThread([call] {
        UIViewController *top = topOf((__bridge UIWindow *)crossbind::appWindow());
        const bool isPicker = top != ((__bridge UIWindow *)crossbind::appWindow()).rootViewController && ![top isKindOfClass:UIAlertController.class];
        call.resolve(isPicker ? Value(textOf(NSStringFromClass(top.class))) : Value());
    });
}

void dismissPicker(Call call) {
    crossbind::onMainThread([call] {
        UIViewController *top = topOf((__bridge UIWindow *)crossbind::appWindow());
        [top.presentingViewController dismissViewControllerAnimated:NO completion:^{ call.resolve(); }];
    });
}

// The status bar's style as the system draws it now, over the page, and the web view's color under its page.
void statusBar(Call call) {
    crossbind::onMainThread([call] {
        UIWindow *app = (__bridge UIWindow *)crossbind::appWindow();
        WKWebView *web = (__bridge WKWebView *)crossbind::appWebView();
        const UIStatusBarStyle style = app.windowScene.statusBarManager.statusBarStyle;
        CGFloat red = 0, green = 0, blue = 0, alpha = 0;
        [[web.underPageBackgroundColor resolvedColorWithTraitCollection:web.traitCollection] getRed:&red green:&green blue:&blue alpha:&alpha];
        const char *words = style == UIStatusBarStyleLightContent ? "light" : style == UIStatusBarStyleDarkContent ? "dark" : "default";
        call.resolve(Value::Object{{"style", words}, {"dark", app.traitCollection.userInterfaceStyle == UIUserInterfaceStyleDark},
            {"under", Value::Array{std::round(red * 255), std::round(green * 255), std::round(blue * 255), alpha}}});
    });
}
