// Apple's own for the preview extension: the keychain keeps the app's token, CommonCrypto makes HMAC-SHA256 and SHA-256,
// ASWebAuthenticationSession shows the sign-in's page, never the default browser, and takes its return; a project's
// question, and Clear this project's data…'s, is a sheet of its window on macOS and an alert on iOS; and what shows that
// a preview is one is a pill in a window of the extension's own above the page on iOS, the window's title and a Preview
// menu in the menu bar on macOS.
#include "preview.h"

#include <cmath>
#include <cstdlib>
#include <map>
#include <memory>

#import <AuthenticationServices/AuthenticationServices.h>
#import <CommonCrypto/CommonDigest.h>
#import <CommonCrypto/CommonHMAC.h>
#import <Foundation/Foundation.h>
#import <Security/Security.h>
#import <WebKit/WebKit.h>
#if TARGET_OS_IPHONE
#import <UIKit/UIKit.h>
#else
#import <AppKit/AppKit.h>
#endif

@interface CBPreviewSheetAnchor : NSObject <ASWebAuthenticationPresentationContextProviding>
@end

@implementation CBPreviewSheetAnchor
- (ASPresentationAnchor)presentationAnchorForWebAuthenticationSession:(ASWebAuthenticationSession *)session {
    return (__bridge ASPresentationAnchor)crossbind::appWindow();
}
@end

#if TARGET_OS_IPHONE
// The pill's window, on the scene of the preview's, above the page, its alerts and the system's player: as large as the
// scene, so that what it presents is as well, and touched at the pill and at what it presents alone, a touch elsewhere
// going to the window below. Its pill opens the preview's menu.
@interface CBPreviewPillWindow : UIWindow
@property(nonatomic, weak) UIButton *pill;
@property(nonatomic, copy) NSString *project;
@property(nonatomic, copy) NSString *line;
// The preview's origin, and the kinds its user answered with whether each is allowed, which Permissions shows.
@property(nonatomic, copy) NSString *origin;
@property(nonatomic, copy) NSArray<NSString *> *kinds;
@property(nonatomic, copy) NSArray<NSNumber *> *states;
@end

// The preview's Permissions on iOS: a sheet of the system's, the project's name its title, a switch for each kind its
// user answered, on where Allow is kept, whose change is kept at once; the page reloads once the sheet closes, where a
// switch changed.
@interface CBPreviewPermissions : UITableViewController <UIAdaptivePresentationControllerDelegate>
@property(nonatomic, copy) NSString *origin;
@property(nonatomic, copy) NSArray<NSString *> *kinds;
@property(nonatomic, strong) NSMutableArray<NSNumber *> *states;
@property(nonatomic) BOOL isChanged;
@end

@implementation CBPreviewPermissions

- (NSInteger)tableView:(UITableView *)tableView numberOfRowsInSection:(NSInteger)section {
    return MAX(self.kinds.count, 1);
}

- (UITableViewCell *)tableView:(UITableView *)tableView cellForRowAtIndexPath:(NSIndexPath *)path {
    UITableViewCell *cell = [[UITableViewCell alloc] initWithStyle:UITableViewCellStyleDefault reuseIdentifier:nil];
    cell.selectionStyle = UITableViewCellSelectionStyleNone;
    UIListContentConfiguration *words = cell.defaultContentConfiguration;
    if (self.kinds.count == 0) {
        words.text = @(preview::said("Nothing asked yet.").c_str());
    } else {
        words.text = @(preview::controlWordOf(self.kinds[path.row].UTF8String).c_str());
        UISwitch *control = [UISwitch new];
        control.on = self.states[path.row].boolValue;
        control.tag = path.row;
        [control addTarget:self action:@selector(changed:) forControlEvents:UIControlEventValueChanged];
        cell.accessoryView = control;
    }
    cell.contentConfiguration = words;
    return cell;
}

- (void)changed:(UISwitch *)control {
    if (!preview::changeConsent(self.origin.UTF8String ?: "", self.kinds[control.tag].UTF8String, control.on)) {
        [control setOn:!control.on animated:YES];
        return;
    }
    self.states[control.tag] = @(control.on);
    self.isChanged = YES;
}

- (void)done {
    [self dismissViewControllerAnimated:YES completion:^{ [self closed]; }];
}

- (void)presentationControllerDidDismiss:(UIPresentationController *)presentation {
    [self closed];
}

- (void)closed {
    if (!self.isChanged) return;
    self.isChanged = NO;
    preview::reloadPreview();
}

@end

// Its controller, which leaves the screen's turns to the app's window below. While it shows, the web view below is opaque,
// so that it draws the background of the page's own color-scheme, at its edges as well, as the system's browser does,
// where the host's app color shows through it otherwise; and the status bar's style is kept to that background.
@interface CBPreviewPillController : UIViewController
@property(nonatomic, weak) UIWindow *below;
@property(nonatomic, strong) WKWebView *web;
@property(nonatomic) BOOL isBackgroundTaken;
- (void)follow:(WKWebView *)web;
- (void)letGo;
@end

@implementation CBPreviewPillWindow

- (UIView *)hitTest:(CGPoint)point withEvent:(UIEvent *)event {
    UIView *hit = [super hitTest:point withEvent:event];
    if (self.rootViewController.presentedViewController) return hit;
    return self.pill && [hit isDescendantOfView:self.pill] ? hit : nil;
}

- (UIViewController *)topPresenter {
    UIViewController *top = self.rootViewController;
    while (top.presentedViewController && !top.presentedViewController.isBeingDismissed) top = top.presentedViewController;
    return top;
}

// No menu over what the window presents already: the menu itself, or the consent's question until it is answered.
- (void)openMenu:(UIButton *)pill {
    if (self.rootViewController.presentedViewController) return;
    UIAlertController *menu = [UIAlertController alertControllerWithTitle:self.project message:self.line preferredStyle:UIAlertControllerStyleActionSheet];
    [menu addAction:[UIAlertAction actionWithTitle:@(preview::said("Reload").c_str()) style:UIAlertActionStyleDefault handler:^(UIAlertAction *) { preview::reloadPreview(); }]];
    [menu addAction:[UIAlertAction actionWithTitle:@(preview::said("Permissions…").c_str()) style:UIAlertActionStyleDefault handler:^(UIAlertAction *) { [self openPermissions]; }]];
    NSString *origin = self.origin;
    [menu addAction:[UIAlertAction actionWithTitle:@(preview::said("Clear this project's data…").c_str())
                                             style:UIAlertActionStyleDefault
                                           handler:^(UIAlertAction *) { preview::askToClear(origin.UTF8String ?: ""); }]];
    [menu addAction:[UIAlertAction actionWithTitle:@(preview::said("Close preview").c_str()) style:UIAlertActionStyleDefault handler:^(UIAlertAction *) { preview::closePreview(); }]];
    [menu addAction:[UIAlertAction actionWithTitle:@(preview::said("Cancel").c_str()) style:UIAlertActionStyleCancel handler:nil]];
    menu.popoverPresentationController.sourceView = pill;
    menu.popoverPresentationController.sourceRect = pill.bounds;
    [[self topPresenter] presentViewController:menu animated:YES completion:nil];
}

- (void)openPermissions {
    CBPreviewPermissions *permissions = [[CBPreviewPermissions alloc] initWithStyle:UITableViewStyleInsetGrouped];
    permissions.title = self.project;
    permissions.origin = self.origin;
    permissions.kinds = self.kinds;
    permissions.states = [self.states mutableCopy];
    permissions.navigationItem.rightBarButtonItem = [[UIBarButtonItem alloc] initWithBarButtonSystemItem:UIBarButtonSystemItemDone
                                                                                                   target:permissions
                                                                                                   action:@selector(done)];
    UINavigationController *sheet = [[UINavigationController alloc] initWithRootViewController:permissions];
    sheet.modalPresentationStyle = UIModalPresentationPageSheet;
    sheet.sheetPresentationController.detents = @[UISheetPresentationControllerDetent.mediumDetent];
    sheet.presentationController.delegate = permissions;
    [[self topPresenter] presentViewController:sheet animated:YES completion:nil];
}

@end

// Where black and white text have the same contrast with a color, by its relative luminance.
constexpr CGFloat EVEN_CONTRAST = 0.179;
static char underPageContext;

@implementation CBPreviewPillController

- (UIViewController *)shown {
    return self.below.rootViewController;
}

- (void)follow:(WKWebView *)web {
    self.web = web;
    if (!web.opaque) {
        self.isBackgroundTaken = YES;
        web.opaque = YES;
        // The host's color set on the scroll view holds WebKit's own of the page off its edges.
        web.scrollView.backgroundColor = nil;
    }
    [web addObserver:self forKeyPath:@"underPageBackgroundColor" options:0 context:&underPageContext];
    [self setNeedsStatusBarAppearanceUpdate];
}

// The web view as the host made it, once the pill goes.
- (void)letGo {
    WKWebView *web = self.web;
    if (!web) return;
    [web removeObserver:self forKeyPath:@"underPageBackgroundColor" context:&underPageContext];
    if (self.isBackgroundTaken) {
        web.opaque = NO;
        web.scrollView.backgroundColor = web.backgroundColor;
    }
    self.web = nil;
}

- (void)observeValueForKeyPath:(NSString *)keyPath ofObject:(id)object change:(NSDictionary *)change context:(void *)context {
    if (context != &underPageContext) {
        [super observeValueForKeyPath:keyPath ofObject:object change:change context:context];
        return;
    }
    [self setNeedsStatusBarAppearanceUpdate];
}

- (void)traitCollectionDidChange:(UITraitCollection *)previous {
    [super traitCollectionDidChange:previous];
    [self setNeedsStatusBarAppearanceUpdate];
}

- (UIStatusBarStyle)preferredStatusBarStyle {
    CGFloat red = 0, green = 0, blue = 0, alpha = 0;
    UIColor *under = [self.web.underPageBackgroundColor resolvedColorWithTraitCollection:self.traitCollection];
    if (!under || ![under getRed:&red green:&green blue:&blue alpha:&alpha]) return self.shown ? self.shown.preferredStatusBarStyle : UIStatusBarStyleDefault;
    const auto linear = [](CGFloat value) { return value <= 0.04045 ? value / 12.92 : std::pow((value + 0.055) / 1.055, 2.4); };
    const CGFloat luminance = 0.2126 * linear(red) + 0.7152 * linear(green) + 0.0722 * linear(blue);
    return luminance < EVEN_CONTRAST ? UIStatusBarStyleLightContent : UIStatusBarStyleDarkContent;
}

- (BOOL)prefersStatusBarHidden {
    return self.shown.prefersStatusBarHidden;
}

- (UIInterfaceOrientationMask)supportedInterfaceOrientations {
    return self.shown ? self.shown.supportedInterfaceOrientations : UIInterfaceOrientationMaskAll;
}

@end
#else
// Escape of a sheet whose Cancel is its default button: a button takes one key, and Return is the default's, so the
// sheet's keys reach this view for Escape, which presses Cancel.
@interface CBPreviewEscape : NSView
@property(nonatomic, weak) NSButton *cancel;
@end

@implementation CBPreviewEscape

- (BOOL)performKeyEquivalent:(NSEvent *)event {
    if (event.type != NSEventTypeKeyDown || ![event.charactersIgnoringModifiers isEqualToString:@"\x1b"]) return NO;
    [self.cancel performClick:nil];
    return YES;
}

@end

// The Preview menu's actions, and the origin of the preview its Permissions changes.
@interface CBPreviewMenuTarget : NSObject
@property(nonatomic, copy) NSString *origin;
@end

@implementation CBPreviewMenuTarget

- (void)reload:(id)sender {
    preview::reloadPreview();
}

- (void)closePreview:(id)sender {
    preview::closePreview();
}

- (void)clear:(id)sender {
    preview::askToClear(self.origin.UTF8String ?: "");
}

// A kind's check mark turned the other way: the answer kept, and the page reloaded so that the change holds for it.
- (void)change:(NSMenuItem *)sender {
    if (preview::changeConsent(self.origin.UTF8String ?: "", [sender.representedObject UTF8String] ?: "", sender.state != NSControlStateValueOn)) preview::reloadPreview();
}

@end
#endif

namespace preview {
namespace {

CBPreviewSheetAnchor *anchor;
ASWebAuthenticationSession *shown;

NSString *stringOf(const std::string &text) {
    return [[NSString alloc] initWithBytes:text.data() length:text.size() encoding:NSUTF8StringEncoding] ?: @"";
}

// The item of the app's token for a cloud: a generic password of the app's service, by the cloud's address; on macOS in
// the data protection keychain where the app's signing gives it one, as the Mac App Store's does.
NSMutableDictionary *itemOf(const std::string &cloud, bool isDataProtection) {
    NSMutableDictionary *item = [@{
        (__bridge id)kSecClass: (__bridge id)kSecClassGenericPassword,
        (__bridge id)kSecAttrService: stringOf(config().service),
        (__bridge id)kSecAttrAccount: stringOf(cloud),
    } mutableCopy];
#if !TARGET_OS_IPHONE
    if (isDataProtection) item[(__bridge id)kSecUseDataProtectionKeychain] = @YES;
#endif
    return item;
}

std::string wordsOf(OSStatus status) {
    NSString *message = CFBridgingRelease(SecCopyErrorMessageString(status, nullptr));
    return "the keychain answered " + std::to_string(status) + (message ? ": " + std::string(message.UTF8String) : "");
}

// Whether the app's signing gives it the data protection keychain, as the Mac App Store's does with the application
// identifier its profile names: asked once. A build without it, as a development build, keeps its token in the
// file-based keychain alone, which asks its user once a build; one with it never reads the file-based one.
bool hasDataProtection() {
#if TARGET_OS_IPHONE
    return true;
#else
    static const bool isGiven = [] {
        SecTaskRef task = SecTaskCreateFromSelf(nullptr);
        if (!task) return false;
        CFTypeRef identifier = SecTaskCopyValueForEntitlement(task, CFSTR("com.apple.application-identifier"), nullptr);
        CFRelease(task);
        if (!identifier) return false;
        CFRelease(identifier);
        return true;
    }();
    return isGiven;
#endif
}

// One keychain operation, on a queue of its own, as the file-based keychain may wait for its user's answer.
void inKeychain(std::function<OSStatus(bool isDataProtection)> operation, std::function<void(OSStatus)> done) {
    dispatch_async(dispatch_get_global_queue(QOS_CLASS_USER_INITIATED, 0), ^{
        done(operation(hasDataProtection()));
    });
}

}  // namespace

void hmacSha256(const std::string &key, const std::string &text, Digest done) {
    unsigned char digest[CC_SHA256_DIGEST_LENGTH];
    CCHmac(kCCHmacAlgSHA256, key.data(), key.size(), text.data(), text.size(), digest);
    done(std::nullopt, std::string(reinterpret_cast<const char *>(digest), sizeof digest));
}

void sha256(const std::string &text, Digest done) {
    unsigned char digest[CC_SHA256_DIGEST_LENGTH];
    CC_SHA256(text.data(), static_cast<CC_LONG>(text.size()), digest);
    done(std::nullopt, std::string(reinterpret_cast<const char *>(digest), sizeof digest));
}

std::string randomBytes(std::size_t count) {
    std::string bytes(count, '\0');
    arc4random_buf(bytes.data(), count);
    return bytes;
}

void readSecret(const std::string &cloud, std::function<void(Failure failure, std::optional<std::string> secret)> done) {
    auto found = std::make_shared<std::optional<std::string>>();
    inKeychain(
        [cloud, found](bool isDataProtection) {
            NSMutableDictionary *item = itemOf(cloud, isDataProtection);
            item[(__bridge id)kSecReturnData] = @YES;
            item[(__bridge id)kSecMatchLimit] = (__bridge id)kSecMatchLimitOne;
            CFTypeRef result = nullptr;
            const OSStatus status = SecItemCopyMatching((__bridge CFDictionaryRef)item, &result);
            if (status == errSecSuccess) {
                NSData *data = CFBridgingRelease(result);
                *found = std::string(static_cast<const char *>(data.bytes), data.length);
            }
            return status;
        },
        [found, done](OSStatus status) {
            if (status == errSecSuccess || status == errSecItemNotFound) done(std::nullopt, *found);
            else done(wordsOf(status), std::nullopt);
        });
}

void writeSecret(const std::string &cloud, const std::string &secret, Done done) {
    inKeychain(
        [cloud, secret](bool isDataProtection) {
            NSData *data = [NSData dataWithBytes:secret.data() length:secret.size()];
            NSMutableDictionary *item = itemOf(cloud, isDataProtection);
            const OSStatus updated = SecItemUpdate((__bridge CFDictionaryRef)item, (__bridge CFDictionaryRef) @{(__bridge id)kSecValueData: data});
            if (updated != errSecItemNotFound) return updated;
            item[(__bridge id)kSecValueData] = data;
            // On this device alone, once it was first unlocked: no backup takes it to another.
#if TARGET_OS_IPHONE
            item[(__bridge id)kSecAttrAccessible] = (__bridge id)kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly;
#else
            if (isDataProtection) item[(__bridge id)kSecAttrAccessible] = (__bridge id)kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly;
#endif
            return SecItemAdd((__bridge CFDictionaryRef)item, nullptr);
        },
        [done](OSStatus status) { done(status == errSecSuccess ? Failure() : Failure(wordsOf(status))); });
}

void deleteSecret(const std::string &cloud, Done done) {
    inKeychain([cloud](bool isDataProtection) { return SecItemDelete((__bridge CFDictionaryRef)itemOf(cloud, isDataProtection)); },
        [done](OSStatus status) { done(status == errSecSuccess || status == errSecItemNotFound ? Failure() : Failure(wordsOf(status))); });
}

namespace {

#if TARGET_OS_IPHONE
constexpr int64_t SHEET_CHECK_MS = 50;
constexpr int SHEET_CHECKS = 40;

UIViewController *topOf(UIWindow *window) {
    UIViewController *top = window.rootViewController;
    while (top.presentedViewController) top = top.presentedViewController;
    return top;
}

// The sheet answers before it closes, and not yet as closing, so a page's dialog that shows meanwhile shows over it and
// goes with it: its answer waits, two seconds at most, until the window shows again what it did before the sheet.
void onceSheetCloses(UIViewController *before, int checksLeft, void (^answer)(void)) {
    if (checksLeft == 0 || topOf((__bridge UIWindow *)crossbind::appWindow()) == before) return answer();
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, SHEET_CHECK_MS * NSEC_PER_MSEC), dispatch_get_main_queue(), ^{
        onceSheetCloses(before, checksLeft - 1, answer);
    });
}
#endif

// The sheet shown closed, on the main thread: it is no longer the one shown as it ends, so its back hears nothing.
void closeShown() {
    ASWebAuthenticationSession *closed = shown;
    shown = nil;
    [closed cancel];
}

}  // namespace

// The page in the system's sign-in sheet, which ends as the page returns to the app's scheme, and closes itself. It
// shares the system browser's sign-ins, as one with GitHub, but a cloud on this machine, a test's, gets a sheet that
// shares none.
void openSignInPage(const std::string &url, bool isOwn, Done done, SheetBack back) {
    crossbind::onMainThread([url, isOwn, done, back] {
        NSURL *address = [NSURL URLWithString:stringOf(url)];
        if (!address) {
            done("crossbind: the sign-in page's address is no URL: " + url);
            return;
        }
        closeShown();
#if TARGET_OS_IPHONE
        UIViewController *before = topOf((__bridge UIWindow *)crossbind::appWindow());
#endif
        __block __weak ASWebAuthenticationSession *opened = nil;
        ASWebAuthenticationSession *session = [[ASWebAuthenticationSession alloc]
                  initWithURL:address
            callbackURLScheme:@"dev.crossbind.lab"
            completionHandler:^(NSURL *returned, NSError *error) {
                dispatch_async(dispatch_get_main_queue(), ^{
                    if (shown == nil || shown != opened) return;
                    shown = nil;
                    void (^answer)(void) = ^{
                        if (returned) {
                            back(std::nullopt, std::string(returned.absoluteString.UTF8String ?: ""));
                        } else if ([error.domain isEqualToString:ASWebAuthenticationSessionErrorDomain] && error.code == ASWebAuthenticationSessionErrorCodeCanceledLogin) {
                            back(std::nullopt, std::nullopt);
                        } else {
                            back("crossbind: the sign-in sheet failed: " + std::string(error.localizedDescription.UTF8String ?: "for no reason it gave"), std::nullopt);
                        }
                    };
#if TARGET_OS_IPHONE
                    onceSheetCloses(before, SHEET_CHECKS, answer);
#else
                    answer();
#endif
                });
            }];
        opened = session;
        if (!anchor) anchor = [CBPreviewSheetAnchor new];
        session.presentationContextProvider = anchor;
        session.prefersEphemeralWebBrowserSession = isOwn;
        if (![session start]) {
            done("crossbind: the system did not show the sign-in page.");
            return;
        }
        shown = session;
        done(std::nullopt);
    });
}

void closeSignInPage() {
    crossbind::onMainThread([] { closeShown(); });
}

std::string platformName() {
#if TARGET_OS_IPHONE
    return UIDevice.currentDevice.userInterfaceIdiom == UIUserInterfaceIdiomPad ? "ipados" : "ios";
#else
    return "macos";
#endif
}

std::string systemVersion() {
    const NSOperatingSystemVersion version = NSProcessInfo.processInfo.operatingSystemVersion;
    std::string text = std::to_string(version.majorVersion) + "." + std::to_string(version.minorVersion);
    if (version.patchVersion > 0) text += "." + std::to_string(version.patchVersion);
    return text;
}

bool asksForLocalNetwork() { return true; }

#if TARGET_OS_IPHONE
namespace {

// The pills, by the id of the window each is over, on the main thread.
NSMapTable<NSNumber *, CBPreviewPillWindow *> *pills;

CBPreviewPillWindow *pillOf(uint64_t window) {
    return [pills objectForKey:@(window)];
}

UIButton *pillButton(CBPreviewPillWindow *window) {
    UIButtonConfiguration *look = [UIButtonConfiguration filledButtonConfiguration];
    look.cornerStyle = UIButtonConfigurationCornerStyleCapsule;
    look.buttonSize = UIButtonConfigurationSizeSmall;
    look.title = @(preview::said("Preview").c_str());
    look.imagePadding = 4;
    // The app's mark, where the system gives the app's icon by its name.
    if (UIImage *mark = [UIImage imageNamed:@"AppIcon"]) {
        look.image = [[[UIGraphicsImageRenderer alloc] initWithSize:CGSizeMake(16, 16)] imageWithActions:^(UIGraphicsImageRendererContext *) {
            [[UIBezierPath bezierPathWithRoundedRect:CGRectMake(0, 0, 16, 16) cornerRadius:4] addClip];
            [mark drawInRect:CGRectMake(0, 0, 16, 16)];
        }];
    }
    UIButton *pill = [UIButton buttonWithConfiguration:look primaryAction:nil];
    [pill addTarget:window action:@selector(openMenu:) forControlEvents:UIControlEventTouchUpInside];
    pill.translatesAutoresizingMaskIntoConstraints = NO;
    return pill;
}

}  // namespace

void showIndicator(uint64_t window, const Shown &shown, std::function<void()> done) {
    crossbind::onMainThread([window, shown, done] {
        if (!pills) pills = [NSMapTable strongToStrongObjectsMapTable];
        CBPreviewPillWindow *pill = pillOf(window);
        const std::optional<crossbind::Window> open = crossbind::windowOf(window);
        UIWindow *below = open ? (__bridge UIWindow *)open->native() : nil;
        if (!pill && below.windowScene) {
            pill = [[CBPreviewPillWindow alloc] initWithWindowScene:below.windowScene];
            pill.windowLevel = UIWindowLevelAlert + 1;
            pill.backgroundColor = UIColor.clearColor;
            CBPreviewPillController *controller = [CBPreviewPillController new];
            controller.below = below;
            controller.view.backgroundColor = UIColor.clearColor;
            pill.rootViewController = controller;
            UIButton *button = pillButton(pill);
            [controller.view addSubview:button];
            UILayoutGuide *safe = controller.view.safeAreaLayoutGuide;
            [NSLayoutConstraint activateConstraints:@[
                [button.topAnchor constraintEqualToAnchor:safe.topAnchor constant:4],
                [button.trailingAnchor constraintEqualToAnchor:safe.trailingAnchor constant:-8],
                [button.heightAnchor constraintEqualToConstant:28],
            ]];
            pill.pill = button;
            pill.hidden = NO;
            [pills setObject:pill forKey:@(window)];
            [controller follow:(__bridge WKWebView *)open->webView()];
        }
        pill.project = stringOf(shown.project);
        pill.line = stringOf(shown.line);
        pill.origin = stringOf(shown.origin);
        NSMutableArray<NSString *> *kinds = [NSMutableArray array];
        NSMutableArray<NSNumber *> *states = [NSMutableArray array];
        for (const auto &[kind, isAllowed] : shown.answers) {
            [kinds addObject:stringOf(kind)];
            [states addObject:@(isAllowed)];
        }
        pill.kinds = kinds;
        pill.states = states;
        pill.pill.accessibilityLabel = [pill.project stringByAppendingString:@" \u2013 crossbind Lab"];
        done();
    });
}

// What the pill's window presents goes with it: its menu, and a question its preview's end closes as well.
void hideIndicator(uint64_t window) {
    crossbind::onMainThread([window] {
        CBPreviewPillWindow *pill = pillOf(window);
        if (!pill) return;
        [pills removeObjectForKey:@(window)];
        [(CBPreviewPillController *)pill.rootViewController letGo];
        [pill.rootViewController dismissViewControllerAnimated:NO completion:nil];
        pill.hidden = YES;
    });
}

namespace {

// Whether the question's alert shows, and whether it was closed, on the main thread.
struct Presented {
    bool isShown = false;
    bool isClosed = false;
};

// A button of a question's alert: its title, its style and the answer it gives.
struct Button {
    NSString *title;
    UIAlertActionStyle style;
    bool answer;
};

// An alert over whatever the window shows on top, a page's own alert among it, from the pill's window where the
// preview's window has one, its first button its preferred action, which a keyboard's Return presses. It closes once it
// shows, as a dismissal during its presentation does not take.
std::function<void()> showAlert(uint64_t window, const std::string &message, const std::string &detail, const std::vector<Button> &buttons,
    std::function<void(std::optional<bool> answer)> done) {
    const std::optional<crossbind::Window> open = crossbind::windowOf(window);
    // A request that names no window is asked over the app's oldest.
    const std::vector<crossbind::Window> windows = crossbind::openWindows();
    const uint64_t over = open ? open->id() : windows.empty() ? 0 : windows.front().id();
    UIWindow *presenting = pillOf(over) ?: (__bridge UIWindow *)(open ? open->native() : crossbind::appWindow());
    UIViewController *top = presenting.rootViewController;
    while (top.presentedViewController) top = top.presentedViewController;
    if (!top || top.isBeingDismissed) {
        done(std::nullopt);
        return nullptr;
    }
    auto state = std::make_shared<Presented>();
    UIAlertController *alert = [UIAlertController alertControllerWithTitle:stringOf(message)
                                                                   message:stringOf(detail)
                                                            preferredStyle:UIAlertControllerStyleAlert];
    for (const Button &button : buttons) {
        const bool answer = button.answer;
        [alert addAction:[UIAlertAction actionWithTitle:button.title
                                                  style:button.style
                                                handler:^(UIAlertAction *) {
                                                    if (!state->isClosed) done(answer);
                                                }]];
    }
    alert.preferredAction = alert.actions.firstObject;
    __weak UIAlertController *shown = alert;
    [top presentViewController:alert
                      animated:YES
                    completion:^{
                        state->isShown = true;
                        if (state->isClosed) [shown.presentingViewController dismissViewControllerAnimated:NO completion:nil];
                    }];
    return [state, shown] {
        dispatch_async(dispatch_get_main_queue(), ^{
            state->isClosed = true;
            if (state->isShown) [shown.presentingViewController dismissViewControllerAnimated:NO completion:nil];
        });
    };
}

}  // namespace

// Don't Allow its preferred action, and neither of the cancel style, which Escape would press.
std::function<void()> showConsent(uint64_t window, const std::string &message, const std::string &detail,
    std::function<void(std::optional<bool> isAllowed)> done) {
    return showAlert(window, message, detail, {{stringOf(said("Don't Allow")), UIAlertActionStyleDefault, false}, {stringOf(said("Allow")), UIAlertActionStyleDefault, true}}, std::move(done));
}

// Cancel its preferred action, of the cancel style, which Escape presses; Clear destructive.
std::function<void()> showClearQuestion(uint64_t window, const std::string &message, const std::string &detail,
    std::function<void(std::optional<bool> isCleared)> done) {
    return showAlert(window, message, detail, {{stringOf(said("Cancel")), UIAlertActionStyleCancel, false}, {stringOf(said("Clear")), UIAlertActionStyleDestructive, true}}, std::move(done));
}
#else
namespace {

// What a window the indicator is up on had before it, which it gets back once it comes down: its title, its full
// screen, its web view's, and whether its web view drew a background of its own, on the main thread.
struct Marked {
    NSString *title;
    NSWindowCollectionBehavior behavior;
    BOOL isWebFullScreen;
    BOOL isDrawingBackground;
};
std::map<uint64_t, Marked> marked;
CBPreviewMenuTarget *menuTarget;
// The Preview menu, in the menu bar while a window shows a preview, its line and its Permissions.
NSMenuItem *previewItem;
NSMenuItem *lineItem;
NSMenuItem *permissionsItem;
// The language its words are in.
std::string menuLanguage;

BOOL webFullScreenOf(WKWebView *web) {
    if (@available(macOS 12.3, *)) return web.configuration.preferences.elementFullscreenEnabled;
    return [[web.configuration.preferences valueForKey:@"fullScreenEnabled"] boolValue];
}

void setWebFullScreen(WKWebView *web, BOOL isOn) {
    if (@available(macOS 12.3, *)) web.configuration.preferences.elementFullscreenEnabled = isOn;
    else [web.configuration.preferences setValue:@(isOn) forKey:@"fullScreenEnabled"];
}

// Whether the web view has WebKit's own setter of its background, which the host turns off for the app's color to show.
bool canDrawBackground(WKWebView *web) { return [web respondsToSelector:NSSelectorFromString(@"_setDrawsBackground:")]; }

// The project's name over its line, drawn as text.
NSAttributedString *nameOverLine(const Shown &shown) {
    NSMutableAttributedString *text = [[NSMutableAttributedString alloc] initWithString:stringOf(shown.project)
                                                                             attributes:@{NSFontAttributeName: [NSFont menuFontOfSize:0]}];
    NSDictionary *below = @{NSFontAttributeName: [NSFont menuFontOfSize:NSFont.smallSystemFontSize], NSForegroundColorAttributeName: NSColor.secondaryLabelColor};
    [text appendAttributedString:[[NSAttributedString alloc] initWithString:[@"\n" stringByAppendingString:stringOf(shown.line)] attributes:below]];
    return text;
}

// Permissions: the project's name, then a check mark for each kind its user answered, on where Allow is kept; or that
// nothing was asked yet.
NSMenu *permissionsOf(const Shown &shown) {
    NSMenu *menu = [[NSMenu alloc] initWithTitle:stringOf(said("Permissions"))];
    menu.autoenablesItems = NO;
    [menu addItemWithTitle:stringOf(shown.project) action:nil keyEquivalent:@""].enabled = NO;
    if (shown.answers.empty()) [menu addItemWithTitle:stringOf(said("Nothing asked yet.")) action:nil keyEquivalent:@""].enabled = NO;
    for (const auto &[kind, isAllowed] : shown.answers) {
        NSMenuItem *item = [menu addItemWithTitle:stringOf(controlWordOf(kind)) action:@selector(change:) keyEquivalent:@""];
        item.target = menuTarget;
        item.representedObject = stringOf(kind);
        item.state = isAllowed ? NSControlStateValueOn : NSControlStateValueOff;
    }
    return menu;
}

// Reload, the project's line, which does nothing, Permissions, Clear this project's data… and Close preview, before the
// Window menu.
void showMenu(const Shown &shown) {
    if (previewItem && menuLanguage != wordsLanguage()) {
        [previewItem.menu removeItem:previewItem];
        previewItem = nil;
    }
    if (!previewItem) {
        menuLanguage = wordsLanguage();
        menuTarget = [CBPreviewMenuTarget new];
        NSMenu *menu = [[NSMenu alloc] initWithTitle:stringOf(said("Preview"))];
        menu.autoenablesItems = NO;
        [menu addItemWithTitle:stringOf(said("Reload")) action:@selector(reload:) keyEquivalent:@""].target = menuTarget;
        lineItem = [menu addItemWithTitle:@"" action:nil keyEquivalent:@""];
        lineItem.enabled = NO;
        permissionsItem = [menu addItemWithTitle:stringOf(said("Permissions")) action:nil keyEquivalent:@""];
        [menu addItemWithTitle:stringOf(said("Clear this project's data…")) action:@selector(clear:) keyEquivalent:@""].target = menuTarget;
        [menu addItemWithTitle:stringOf(said("Close preview")) action:@selector(closePreview:) keyEquivalent:@""].target = menuTarget;
        previewItem = [[NSMenuItem alloc] initWithTitle:stringOf(said("Preview")) action:nil keyEquivalent:@""];
        previewItem.submenu = menu;
    }
    lineItem.attributedTitle = nameOverLine(shown);
    menuTarget.origin = stringOf(shown.origin);
    permissionsItem.submenu = permissionsOf(shown);
    NSMenu *bar = NSApp.mainMenu;
    if (!bar || previewItem.menu == bar) return;
    [previewItem.menu removeItem:previewItem];
    const NSInteger window = NSApp.windowsMenu ? [bar indexOfItemWithSubmenu:NSApp.windowsMenu] : -1;
    [bar insertItem:previewItem atIndex:window >= 0 ? window : bar.numberOfItems];
}

NSString *titleOf(const Shown &shown) {
    return [stringOf(shown.project) stringByAppendingString:@" \u2013 crossbind Lab"];
}

}  // namespace

// The window's title says it shows a preview, the Preview menu is in the menu bar, and neither the page nor the window's
// user takes the window full screen, which would hide the title: the web view's own full screen is off, the green button
// zooms, and a window that fills the screen leaves it before the preview's page loads. The web view draws its own
// background, as a browser's does, so that a page without one shows on the background of its own color-scheme, never on
// the app's.
void showIndicator(uint64_t window, const Shown &shown, std::function<void()> done) {
    crossbind::onMainThread([window, shown, done] {
        showMenu(shown);
        const std::optional<crossbind::Window> open = crossbind::windowOf(window);
        NSWindow *native = open ? (__bridge NSWindow *)open->native() : nil;
        if (!native) {
            done();
            return;
        }
        const bool isNew = !marked.count(window);
        WKWebView *web = (__bridge WKWebView *)open->webView();
        if (isNew) {
            const BOOL isDrawing = canDrawBackground(web) ? [[web valueForKey:@"drawsBackground"] boolValue] : YES;
            marked[window] = Marked{native.title, native.collectionBehavior, webFullScreenOf(web), isDrawing};
        }
        native.title = titleOf(shown);
        // Off before the project's page loads, so that its document has no full screen to ask for.
        setWebFullScreen(web, NO);
        if (canDrawBackground(web)) [web setValue:@YES forKey:@"drawsBackground"];
        if (!isNew) {
            done();
            return;
        }
        const NSWindowCollectionBehavior none = (native.collectionBehavior & ~(NSWindowCollectionBehaviorFullScreenPrimary | NSWindowCollectionBehaviorFullScreenAuxiliary))
            | NSWindowCollectionBehaviorFullScreenNone;
        if (!(native.styleMask & NSWindowStyleMaskFullScreen)) {
            native.collectionBehavior = none;
            done();
            return;
        }
        auto isLeft = std::make_shared<bool>(false);
        __weak NSWindow *weakWindow = native;
        void (^left)(void) = ^{
            if (*isLeft) return;
            *isLeft = true;
            if (marked.count(window) && weakWindow) weakWindow.collectionBehavior = none;
            done();
        };
        __block id observer = [NSNotificationCenter.defaultCenter addObserverForName:NSWindowDidExitFullScreenNotification
                                                                              object:native
                                                                               queue:NSOperationQueue.mainQueue
                                                                          usingBlock:^(NSNotification *) {
                                                                              [NSNotificationCenter.defaultCenter removeObserver:observer];
                                                                              left();
                                                                          }];
        [native toggleFullScreen:nil];
        // AppKit tells of no exit it does not make.
        dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 3 * NSEC_PER_SEC), dispatch_get_main_queue(), left);
    });
}

void hideIndicator(uint64_t window) {
    crossbind::onMainThread([window] {
        const auto found = marked.find(window);
        if (found != marked.end()) {
            if (const std::optional<crossbind::Window> open = crossbind::windowOf(window)) {
                NSWindow *native = (__bridge NSWindow *)open->native();
                native.title = found->second.title;
                native.collectionBehavior = found->second.behavior;
                WKWebView *web = (__bridge WKWebView *)open->webView();
                if (canDrawBackground(web)) [web setValue:@(found->second.isDrawingBackground) forKey:@"drawsBackground"];
            }
            marked.erase(found);
        }
        if (marked.empty() && previewItem.menu) [previewItem.menu removeItem:previewItem];
    });
}

// The web view's own full screen as it was, as the preview ends: the app's page that comes next is made with it.
void giveWebFullScreenBack(const crossbind::Window &open) {
    const auto found = marked.find(open.id());
    if (found != marked.end()) setWebFullScreen((__bridge WKWebView *)open.webView(), found->second.isWebFullScreen);
}

namespace {

// A sheet of the window, which leaves the menu bar and the app's other windows working, of two buttons: the first, whose
// answer is false, Return presses, and Escape too where it is the question's Cancel. A sheet that ends by neither button,
// as when another's code ends it, answers as one that could not be shown.
std::function<void()> showSheet(uint64_t window, const std::string &message, const std::string &detail, NSString *first, NSString *second,
    bool isCancel, std::function<void(std::optional<bool> answer)> done) {
    const std::optional<crossbind::Window> open = crossbind::windowOf(window);
    NSWindow *parent = (__bridge NSWindow *)(open ? open->native() : crossbind::appWindow());
    if (!parent) {
        done(std::nullopt);
        return nullptr;
    }
    NSAlert *alert = [NSAlert new];
    alert.messageText = stringOf(message);
    alert.informativeText = stringOf(detail);
    NSButton *byDefault = [alert addButtonWithTitle:first];
    byDefault.keyEquivalent = @"\r";
    [alert addButtonWithTitle:second].keyEquivalent = @"";
    if (isCancel) {
        CBPreviewEscape *escape = [[CBPreviewEscape alloc] initWithFrame:NSZeroRect];
        escape.cancel = byDefault;
        alert.accessoryView = escape;
    }
    auto isClosed = std::make_shared<bool>(false);
    [alert beginSheetModalForWindow:parent
                  completionHandler:^(NSModalResponse response) {
                      if (*isClosed) return;
                      if (response == NSAlertFirstButtonReturn) done(false);
                      else if (response == NSAlertSecondButtonReturn) done(true);
                      else done(std::nullopt);
                  }];
    __weak NSAlert *shown = alert;
    __weak NSWindow *weakParent = parent;
    // A sheet asked while another shows waits behind it among the window's sheets, which endSheet takes it from.
    return [isClosed, shown, weakParent] {
        dispatch_async(dispatch_get_main_queue(), ^{
            *isClosed = true;
            NSWindow *sheet = shown.window;
            if (sheet && [weakParent.sheets containsObject:sheet]) [weakParent endSheet:sheet returnCode:NSModalResponseAbort];
        });
    };
}

}  // namespace

std::function<void()> showConsent(uint64_t window, const std::string &message, const std::string &detail,
    std::function<void(std::optional<bool> isAllowed)> done) {
    return showSheet(window, message, detail, @"Don't Allow", @"Allow", false, std::move(done));
}

std::function<void()> showClearQuestion(uint64_t window, const std::string &message, const std::string &detail,
    std::function<void(std::optional<bool> isCleared)> done) {
    return showSheet(window, message, detail, @"Cancel", @"Clear", true, std::move(done));
}
#endif

void endIndicator(uint64_t window, std::function<void(bool isShowingProject)> done) {
    crossbind::onMainThread([window, done] {
        const std::optional<crossbind::Window> open = crossbind::windowOf(window);
#if !TARGET_OS_IPHONE
        if (open) giveWebFullScreenBack(*open);
#endif
        done(open && open->page().role() == "project");
    });
}

void reloadWindow(uint64_t window) {
    crossbind::onMainThread([window] {
        if (const std::optional<crossbind::Window> open = crossbind::windowOf(window)) [(__bridge WKWebView *)open->webView() reload];
    });
}

void loadWindow(uint64_t window, const std::string &url) {
    crossbind::onMainThread([window, url] {
        const std::optional<crossbind::Window> open = window != 0 ? crossbind::windowOf(window) : std::nullopt;
        // A window that is gone loads nothing, and the clearing ends by its time.
        if (window != 0 && !open) return;
        WKWebView *web = (__bridge WKWebView *)(open ? open->webView() : crossbind::appWebView());
        NSURL *address = [NSURL URLWithString:stringOf(url)];
        if (web && address) [web loadRequest:[NSURLRequest requestWithURL:address]];
    });
}

}  // namespace preview
