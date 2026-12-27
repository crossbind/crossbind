#import <UIKit/UIKit.h>
#import <WebKit/WebKit.h>

#include "options.h"

using nativeui::Call;
using nativeui::Value;

static NSString *stringOf(const Value &value) {
    const auto &s = value.asString();
    return [[NSString alloc] initWithBytes:s.data() length:s.size() encoding:NSUTF8StringEncoding];
}

#include "tree-style.h"
#include "native-screen.h"
#include "inline-list.h"
#include "native-tree.h"
#include "history-gesture.h"

@interface CBTextField : UITextField <UITextFieldDelegate> {
@public
    std::optional<Call> owner;
}
@end

@implementation CBTextField
- (void)emit:(const char *)kind {
    if (owner) owner->send(Value::Object{{"kind", kind}, {"value", self.text.UTF8String ?: ""}});
}
- (void)changed { [self emit:"change"]; }
- (void)textFieldDidBeginEditing:(UITextField *)field { [self emit:"focus"]; }
- (void)textFieldDidEndEditing:(UITextField *)field { [self emit:"blur"]; }
- (BOOL)textFieldShouldReturn:(UITextField *)field {
    if (!self.markedTextRange && [self.text stringByTrimmingCharactersInSet:NSCharacterSet.whitespaceAndNewlineCharacterSet].length) {
        [self emit:"submit"];
        self.text = @"";
        [self changed];
    }
    return NO;
}
@end

static void inputCommand(WKWebView *page, const std::string &method, Call call) {
    const Value &opts = call.options();
    CBTextField *field = nil;
    for (UIView *candidate in page.superview.subviews) {
        if (![candidate isKindOfClass:CBTextField.class]) continue;
        CBTextField *view = (CBTextField *)candidate;
        if (view->owner && view->owner->options()["id"].asString() == opts["id"].asString()) field = view;
    }
    if (method != "mount" && !field) return call.reject("native-ui: missing field");
    if (method == "update") {
        const auto &action = opts["action"].asString();
        if (action == "focus") [field becomeFirstResponder];
        if (action == "blur") [field resignFirstResponder];
        if (action == "submit") [field textFieldShouldReturn:field];
        if (action == "set") {
            field.text = stringOf(opts["text"]);
            [field changed];
        }
        return call.resolve();
    }
    if (method == "mount") {
        if (field) return call.reject("native-ui: duplicate field");
        field = [CBTextField new];
        field->owner = call;
        field.delegate = field;
        field.accessibilityLabel = stringOf(opts["label"]);
        field.text = stringOf(opts["value"]);
        field.placeholder = stringOf(opts["placeholder"]);
        field.font = [UIFont preferredFontForTextStyle:UIFontTextStyleBody];
        field.adjustsFontForContentSizeCategory = YES;
        field.returnKeyType = UIReturnKeySend;
        field.borderStyle = UITextBorderStyleRoundedRect;
        [field addTarget:field action:@selector(changed) forControlEvents:UIControlEventEditingChanged];
        [page.superview addSubview:field];
    }
    CGRect bounds = CGRectMake(opts["x"].asNumber(), opts["y"].asNumber(), opts["width"].asNumber(), opts["height"].asNumber());
    field.hidden = CGRectIsEmpty(bounds);
    if (field.hidden) [field resignFirstResponder];
    else field.frame = [page convertRect:bounds toView:page.superview];
    if (method == "resize") return call.resolve();
    __weak CBTextField *weak = field;
    call.onCancel([weak] {
        crossbind::onMainThread([weak] { [weak resignFirstResponder]; [weak removeFromSuperview]; });
    });
    call.send("ready");
}

// UIKit delegates are weak. The presented controller owns the result until a choice,
// dismissal or the cancellation of the page that asked for it.
@interface CBUISelection : UITableViewController <UIAdaptivePresentationControllerDelegate> {
@public
    std::optional<Call> pending;
}
- (void)finish:(const Value &)result;
@end

@implementation CBUISelection
- (void)viewDidLoad {
    [super viewDidLoad];
    self.navigationItem.leftBarButtonItem = [[UIBarButtonItem alloc] initWithBarButtonSystemItem:UIBarButtonSystemItemCancel
        target:self action:@selector(cancelChoice)];
}
- (void)finish:(const Value &)result {
    if (!pending) return;
    Call call = *pending;
    Value answer = result;
    pending.reset();
    [self dismissViewControllerAnimated:YES completion:^{ call.resolve(answer); }];
}
- (void)cancelChoice {
    [self finish:Value{}];
}
- (void)presentationControllerDidDismiss:(UIPresentationController *)controller {
    if (pending) pending->resolve();
    pending.reset();
}
@end

#include "sheet-form.h"

@interface CBUIPicker : CBUISelection <UISearchBarDelegate> {
    std::optional<std::vector<size_t>> matches;
}
@end

@implementation CBUIPicker
- (void)viewDidLoad {
    [super viewDidLoad];
    self.tableView.delaysContentTouches = NO;
    [self.tableView registerClass:UITableViewCell.class forCellReuseIdentifier:@"row"];
    if (pending && !pending->options()["searchPlaceholder"].isNull() && pending->name() == "native-ui.sheet") {
        UISearchBar *search = [UISearchBar new];
        search.delegate = self;
        search.placeholder = stringOf(pending->options()["searchPlaceholder"]);
        search.searchBarStyle = UISearchBarStyleMinimal;
        [search sizeToFit];
        self.tableView.tableHeaderView = search;
        self.tableView.keyboardDismissMode = UIScrollViewKeyboardDismissModeInteractive;
    }
}
- (void)searchBar:(UISearchBar *)searchBar textDidChange:(NSString *)query {
    if (!pending) return;
    matches.reset();
    if (query.length) {
        matches.emplace();
        const auto &rows = pending->options()["items"].asArray();
        for (size_t i = 0; i < rows.size(); ++i) {
            if ([stringOf(nativeui::bothLines(rows[i])) localizedCaseInsensitiveContainsString:query]) matches->push_back(i);
        }
    }
    [self.tableView reloadData];
}
- (void)searchBarSearchButtonClicked:(UISearchBar *)searchBar {
    [searchBar resignFirstResponder];
}
- (NSInteger)tableView:(UITableView *)table numberOfRowsInSection:(NSInteger)section {
    if (!pending) return 0;
    return matches ? matches->size() : pending->options()["items"].asArray().size();
}
- (UITableViewCell *)tableView:(UITableView *)table cellForRowAtIndexPath:(NSIndexPath *)path {
    UITableViewCell *cell = [table dequeueReusableCellWithIdentifier:@"row" forIndexPath:path];
    UIListContentConfiguration *content = cell.defaultContentConfiguration;
    size_t index = matches ? matches->at(path.row) : path.row;
    if (pending) {
        const auto &row = pending->options()["items"].asArray().at(index);
        content.text = stringOf(row["title"]);
        if (!row["subtitle"].isNull()) content.secondaryText = stringOf(row["subtitle"]);
    }
    cell.contentConfiguration = content;
    return cell;
}
- (void)tableView:(UITableView *)table didSelectRowAtIndexPath:(NSIndexPath *)path {
    if (!pending) return;
    size_t index = matches ? matches->at(path.row) : path.row;
    [self finish:pending->options()["items"].asArray().at(index)["id"]];
}
@end

// UIKit measures its tabs before they know their room for the home indicator, and not again.
@interface CBTabBar : UITabBar
@end
@implementation CBTabBar
- (void)safeAreaInsetsDidChange {
    [super safeAreaInsetsDidChange];
    [self invalidateIntrinsicContentSize];
}
@end

// One container per scene. The host still owns the WKWebView and its delegates.
// Constraints leave the original full viewport alone until the page asks for bars.
@interface CBUIFrame : UIView <UITabBarDelegate> {
@public
    __weak WKWebView *page;
    std::optional<Call> controls, keyboard, refresh;
    CBHistoryGesture *history;
    __weak UIView *activeCover;
    UINavigationBar *bar;
    UITabBar *tabs;
    UIRefreshControl *pull;
    BOOL originalBounce;
    CGFloat originalInset;
    NSArray<NSLayoutConstraint *> *edges;
    CGFloat lastHeight;
    BOOL resizes, hidesBars;
}
@end

@implementation CBUIFrame
- (void)fitPage {
    [NSLayoutConstraint deactivateConstraints:edges];
    NSLayoutConstraint *foot = [page.bottomAnchor constraintEqualToAnchor:tabs && !hidesBars ? tabs.topAnchor : self.bottomAnchor];
    edges = @[[page.topAnchor constraintEqualToAnchor:bar && !hidesBars ? bar.bottomAnchor : self.topAnchor], foot];
    if (@available(iOS 17.0, *)) self.keyboardLayoutGuide.usesBottomSafeArea = !resizes;
    if (resizes) {
        // The page's own foot gives way to the keyboard, which it follows as UIKit moves it.
        foot.priority = UILayoutPriorityDefaultHigh;
        edges = [edges arrayByAddingObject:[page.bottomAnchor constraintLessThanOrEqualToAnchor:self.keyboardLayoutGuide.topAnchor]];
    }
    [NSLayoutConstraint activateConstraints:edges];
}
- (void)layoutSubviews {
    [super layoutSubviews];
    [self placePull];
    if (!keyboard) return;
    const CGFloat height = CGRectGetHeight(self.keyboardLayoutGuide.layoutFrame);
    const CGFloat covered = height > self.safeAreaInsets.bottom ? height : 0;
    if (covered == lastHeight) return;
    lastHeight = covered;
    keyboard->send(Value::Object{{"height", double(covered)}, {"visible", covered > 0}});
}
- (void)keyboardChanged:(NSNotification *)notification {
    [self setNeedsLayout];
}
- (void)tabBar:(UITabBar *)sender didSelectItem:(UITabBarItem *)item {
    if (controls) controls->send(Value::Object{{"kind", "tab"}, {"id", controls->options()["tabs"].asArray().at(item.tag)["id"]}});
}
- (void)action:(UIBarButtonItem *)button {
    if (controls) controls->send(Value::Object{{"kind", "action"}, {"id", controls->options()["actions"].asArray().at(button.tag)["id"]}});
}
- (BOOL)selectTab:(const std::string &)key {
    if (!tabs) return NO;
    const auto &rows = controls->options()["tabs"].asArray();
    for (size_t i = 0; i < rows.size(); ++i) {
        if (rows[i]["id"].asString() != key) continue;
        tabs.selectedItem = tabs.items[i];
        return YES;
    }
    return NO;
}
- (void)hideBars:(BOOL)hidden {
    if (hidesBars == hidden) return;
    hidesBars = hidden;
    [self fitPage];
    bar.userInteractionEnabled = tabs.userInteractionEnabled = !hidden;
    [UIView animateWithDuration:0.25 animations:^{
        self->bar.alpha = self->tabs.alpha = hidden ? 0 : 1;
        [self layoutIfNeeded];
    }];
}
- (void)removeBars {
    controls.reset();
    hidesBars = resizes = NO;
    [bar removeFromSuperview];
    [tabs removeFromSuperview];
    bar = nil;
    tabs = nil;
    [self fitPage];
}
- (void)installBars:(Call)call {
    controls = call;
    const auto &options = call.options();
    resizes = options["keyboardResize"].asBool(false);
    if (!options["title"].asString().empty()) {
        bar = [UINavigationBar new];
        bar.translatesAutoresizingMaskIntoConstraints = NO;
        followDirection(bar, self);
        configureHeading(bar, self, options);
        [self addSubview:bar];
        [NSLayoutConstraint activateConstraints:@[
            [bar.topAnchor constraintEqualToAnchor:self.safeAreaLayoutGuide.topAnchor],
            [bar.leadingAnchor constraintEqualToAnchor:self.leadingAnchor],
            [bar.trailingAnchor constraintEqualToAnchor:self.trailingAnchor],
        ]];
    }
    if (!options["tabs"].asArray().empty()) {
        tabs = [CBTabBar new];
        tabs.delegate = self;
        tabs.translatesAutoresizingMaskIntoConstraints = NO;
        followDirection(tabs, self);
        configureTabs(tabs, options);
        [self addSubview:tabs];
        [NSLayoutConstraint activateConstraints:@[
            [tabs.bottomAnchor constraintEqualToAnchor:self.bottomAnchor],
            [tabs.leadingAnchor constraintEqualToAnchor:self.leadingAnchor],
            [tabs.trailingAnchor constraintEqualToAnchor:self.trailingAnchor],
        ]];
    }
    [self fitPage];
}
// A page that draws under the status bar has its spinner under the island: it is drawn below it, over the room the page
// leaves there. The control's own frame and bounds are UIKit's, which sets them anew as a refresh begins.
- (void)placePull {
    CGFloat covered = MAX(0, page.safeAreaInsets.top - originalInset);
    [pull.layer setValue:@(covered) forKeyPath:@"sublayerTransform.translation.y"];
    pull.layer.zPosition = covered > 0 ? 1 : 0;
}
- (void)pulled {
    if (refresh) refresh->send("pull");
}
- (void)removePull {
    [pull endRefreshing];
    page.scrollView.refreshControl = nil;
    page.scrollView.alwaysBounceVertical = originalBounce;
    pull = nil;
    refresh.reset();
}
@end

namespace {
void feedback(const std::string &kind) {
    if (kind == "selection") {
        [[UISelectionFeedbackGenerator new] selectionChanged];
    } else if (kind == "success" || kind == "warning" || kind == "error") {
        [[UINotificationFeedbackGenerator new] notificationOccurred:kind == "success" ? UINotificationFeedbackTypeSuccess :
            (kind == "warning" ? UINotificationFeedbackTypeWarning : UINotificationFeedbackTypeError)];
    } else {
        const auto style = kind == "light" ? UIImpactFeedbackStyleLight :
            (kind == "heavy" ? UIImpactFeedbackStyleHeavy : UIImpactFeedbackStyleMedium);
        [[[UIImpactFeedbackGenerator alloc] initWithStyle:style] impactOccurred];
    }
}

void present(UIViewController *host, const std::string &method, Call call) {
    if (host.presentedViewController) return call.reject("native-ui: another screen is open");
    UIViewController *screen;
    NSString *title = stringOf(call.options()["title"]);
    if (method == "actions") {
        UIAlertController *alert = [UIAlertController alertControllerWithTitle:title message:nil preferredStyle:UIAlertControllerStyleActionSheet];
        for (const auto &row : call.options()["items"].asArray()) {
            const auto idValue = row["id"];
            [alert addAction:[UIAlertAction actionWithTitle:stringOf(row["title"]) style:UIAlertActionStyleDefault
                handler:^(UIAlertAction *) { call.resolve(idValue); }]];
        }
        [alert addAction:[UIAlertAction actionWithTitle:NSLocalizedString(@"Cancel", nil) style:UIAlertActionStyleCancel
            handler:^(UIAlertAction *) { call.resolve(); }]];
        alert.popoverPresentationController.sourceView = host.view;
        alert.popoverPresentationController.sourceRect = CGRectMake(CGRectGetMidX(host.view.bounds), CGRectGetMidY(host.view.bounds), 1, 1);
        alert.popoverPresentationController.permittedArrowDirections = 0;
        screen = alert;
    } else {
        CBUISelection *picker;
        if (method == "sheet" && !call.options()["content"].isNull()) picker = [CBUISheetForm new];
        else picker = [CBUIPicker new];
        picker->pending = call;
        picker.title = title;
        screen = [[UINavigationController alloc] initWithRootViewController:picker];
        screen.modalPresentationStyle = method == "list" ? UIModalPresentationFullScreen : UIModalPresentationPageSheet;
        if (method == "sheet") {
            nativeui::SheetOptions options(call.options());
            UISheetPresentationController *sheet = screen.sheetPresentationController;
            NSMutableArray *heights = [NSMutableArray array];
            if (options.medium) [heights addObject:UISheetPresentationControllerDetent.mediumDetent];
            if (options.large) [heights addObject:UISheetPresentationControllerDetent.largeDetent];
            sheet.detents = heights;
            sheet.selectedDetentIdentifier = options.startLarge ? UISheetPresentationControllerDetentIdentifierLarge
                                                               : UISheetPresentationControllerDetentIdentifierMedium;
            sheet.prefersGrabberVisible = YES;
            sheet.prefersScrollingExpandsWhenScrolledToEdge = YES;
        }
        screen.presentationController.delegate = picker;
    }
    [host presentViewController:screen animated:YES completion:nil];
    __weak UIViewController *weak = screen;
    call.onCancel([weak] {
        crossbind::onMainThread([weak] { [weak dismissViewControllerAnimated:NO completion:nil]; });
    });
}

void handle(const std::string &method, Call call) {
    auto window = crossbind::windowOf(call.page().windowId());
    if (!window || window->page().id() != call.page().id()) return call.reject("native-ui: page closed");
    WKWebView *page = (__bridge WKWebView *)window->webView();
    CBUIFrame *frame = (CBUIFrame *)page.superview;
    if (![frame isKindOfClass:CBUIFrame.class]) return call.reject("native-ui: host view unavailable");
    if (method == "predictive" && !call.options()["resting"].isNull()) {
        [frame->history rest:call.options()["id"].asString() value:call.options()["resting"].asBool()];
        return call.resolve();
    }
    BOOL interrupted = (method == "cover" || method == "predictive") && frame->activeCover.superview;
    if (interrupted) [frame->activeCover removeFromSuperview];
    if (method == "cover") {
        if (!frame.window || UIAccessibilityIsReduceMotionEnabled()) return call.resolve();
        UIView *cover = [frame resizableSnapshotViewFromRect:screenArea(page) afterScreenUpdates:interrupted withCapInsets:UIEdgeInsetsZero];
        if (!cover) return call.resolve();
        cover.frame = screenArea(page);
        cover.layer.zPosition = 100;
        cover.accessibilityElementsHidden = YES;
        cover.userInteractionEnabled = NO;
        [frame addSubview:cover];
        frame->activeCover = cover;
        __weak UIView *weak = cover;
        call.onCancel([weak] {
            crossbind::onMainThread([weak] {
                UIView *snapshot = weak;
                if (!snapshot.superview) return;
                [UIView animateWithDuration:0.18 animations:^{ snapshot.alpha = 0; }
                    completion:^(BOOL finished) { [snapshot removeFromSuperview]; }];
            });
        });
        // The host holds a weak reference. Keep the stream alive until the
        // page cancels it or the watchdog releases an abandoned snapshot.
        dispatch_after(dispatch_time(DISPATCH_TIME_NOW, NSEC_PER_SEC), dispatch_get_main_queue(), ^{
            [weak removeFromSuperview];
            call.resolve();
        });
        call.send("ready");
        return;
    }
    if (method == "predictive") {
        if (!frame->history) frame->history = [CBHistoryGesture new];
        return [frame->history push:call page:page afterUpdates:interrupted];
    }
    if (method == "mount" || method == "resize" || method == "update") {
        const Value &type = call.options()["type"];
        if (type.isString() && type.asString() == "screen") return screenCommand(page, method, call);
        CBNativeScreen *parent = nil;
        const auto &key = call.options()["screenId"];
        if (!key.isNull()) {
            parent = findNativeScreen(page, key);
            if (!parent) return call.reject("native-ui: missing screen");
        }
        if (type.isString() && type.asString() == "tree") return treeCommand(page, method, call, parent);
        if (method == "update" && type.isString() && type.asString() == "sheet") {
            UIViewController *screen = page.window.rootViewController.presentedViewController;
            if (![screen isKindOfClass:UINavigationController.class]) return call.resolve(false);
            UIViewController *form = ((UINavigationController *)screen).topViewController;
            if (![form isKindOfClass:CBUISheetForm.class]) return call.resolve(false);
            return [(CBUISheetForm *)form update:call];
        }
        if (type.isString() && type.asString() == "list") return inlineListCommand(page, method, call, parent);
        return inputCommand(page, method, call);
    }
    __weak CBUIFrame *weak = frame;
    if (method == "controls") {
        if (frame->controls) return call.reject("native-ui: controls already mounted");
        [frame installBars:call];
        call.onCancel([weak] { crossbind::onMainThread([weak] { [weak removeBars]; }); });
    } else if (method == "keyboard") {
        if (frame->keyboard) return call.reject("native-ui: keyboard already observed");
        frame->keyboard = call;
        frame->lastHeight = -1;
        [NSNotificationCenter.defaultCenter addObserver:frame selector:@selector(keyboardChanged:)
            name:UIKeyboardDidChangeFrameNotification object:nil];
        [frame setNeedsLayout];
        call.onCancel([weak] { crossbind::onMainThread([weak] {
            if (CBUIFrame *owner = weak) {
                [NSNotificationCenter.defaultCenter removeObserver:owner name:UIKeyboardDidChangeFrameNotification object:nil];
                owner->keyboard.reset();
            }
        }); });
    } else if (method == "refresh") {
        if (frame->refresh || page.scrollView.refreshControl) return call.reject("native-ui: refresh already mounted");
        frame->refresh = call;
        frame->originalBounce = page.scrollView.alwaysBounceVertical;
        frame->originalInset = page.scrollView.adjustedContentInset.top;
        frame->pull = [UIRefreshControl new];
        [frame->pull addTarget:frame action:@selector(pulled) forControlEvents:UIControlEventValueChanged];
        page.scrollView.alwaysBounceVertical = YES;
        page.scrollView.refreshControl = frame->pull;
        [frame placePull];
        call.onCancel([weak] { crossbind::onMainThread([weak] { [weak removePull]; }); });
    } else {
        if (method == "bars") {
            const Value &selected = call.options()["selected"], &hidden = call.options()["hidden"];
            if (!frame->controls) return call.reject("native-ui: controls not mounted");
            if (!selected.isNull() && ![frame selectTab:selected.asString()]) return call.reject("native-ui: unknown tab");
            if (!hidden.isNull()) [frame hideBars:hidden.asBool()];
        } else if (method == "dismiss") [frame endEditing:YES];
        else if (method == "feedback") feedback(call.options()["kind"].asString());
        else if (method == "refreshed") [frame->pull endRefreshing];
        else return present(page.window.rootViewController, method, call);
        return call.resolve();
    }
    call.send(nullptr);
}
}  // namespace

void crossbind_extension_native_ui(crossbind::Registry &registry) {
    registry.function("native-ui.cover", [](Call call) {
        crossbind::onMainThread([call] { handle("cover", call); });
    });
    registry.function("native-ui.predictive", [](Call call) {
        crossbind::onMainThread([call] { handle("predictive", call); });
    });
    const BOOL swipes = registry.options()["historySwipe"].asBool(true);
    registry.onWindow([swipes](const crossbind::Window &window) {
        WKWebView *page = (__bridge WKWebView *)window.webView();
        page.allowsBackForwardNavigationGestures = swipes;
        page.scrollView.keyboardDismissMode = UIScrollViewKeyboardDismissModeInteractive;
        UIWindow *host = (__bridge UIWindow *)window.native();
        CBUIFrame *frame = [[CBUIFrame alloc] initWithFrame:host.bounds];
        // The window turns its root view with it by this mask alone.
        frame.autoresizingMask = UIViewAutoresizingFlexibleWidth | UIViewAutoresizingFlexibleHeight;
        frame->page = page;
        frame.backgroundColor = page.backgroundColor ?: UIColor.systemBackgroundColor;
        host.rootViewController.view = frame;
        [frame addSubview:page];
        page.translatesAutoresizingMaskIntoConstraints = NO;
        [NSLayoutConstraint activateConstraints:@[
            [page.leadingAnchor constraintEqualToAnchor:frame.leadingAnchor],
            [page.trailingAnchor constraintEqualToAnchor:frame.trailingAnchor],
        ]];
        [frame fitPage];
    });
    nativeui::install(registry, [](const std::string &method, Call call) {
        crossbind::onMainThread([method, call] { handle(method, call); });
    });
}
