// The bars' own colour in light and in dark, or the system's tint.
static UIColor *accentColor(const Value &options) {
    const Value accent = options["accent"];
    if (accent.isNull()) return nil;
    return [UIColor colorWithDynamicProvider:^UIColor *(UITraitCollection *traits) {
        return treeColor(accent, "color", traits.userInterfaceStyle == UIUserInterfaceStyleDark);
    }];
}

// A bar keeps the direction the app started in, where its host follows the app's language.
static void followDirection(UIView *bar, UIView *host) {
    bar.semanticContentAttribute = host.effectiveUserInterfaceLayoutDirection == UIUserInterfaceLayoutDirectionRightToLeft
        ? UISemanticContentAttributeForceRightToLeft : UISemanticContentAttributeForceLeftToRight;
}

// Shared by page controls and full-screen native roots.
static void configureHeading(UINavigationBar *bar, id target, const Value &options) {
    bar.tintColor = accentColor(options);
    UINavigationItem *heading = [[UINavigationItem alloc] initWithTitle:stringOf(options["title"])];
    NSMutableArray *buttons = [NSMutableArray array];
    for (const auto &entry : options["actions"].asArray()) {
        UIBarButtonItem *button = [[UIBarButtonItem alloc] initWithTitle:stringOf(entry["title"]) style:UIBarButtonItemStylePlain
            target:target action:NSSelectorFromString(@"action:")];
        button.tag = buttons.count;
        [buttons addObject:button];
    }
    heading.rightBarButtonItems = buttons;
    bar.items = @[heading];
}

static void configureTabs(UITabBar *tabs, const Value &options) {
    tabs.tintColor = accentColor(options);
    NSMutableArray *items = [NSMutableArray array];
    UITabBarItem *selected = nil;
    for (const auto &entry : options["tabs"].asArray()) {
        UIImage *image = entry["symbol"].isNull() ? nil : [UIImage systemImageNamed:stringOf(entry["symbol"])];
        UITabBarItem *item = [[UITabBarItem alloc] initWithTitle:stringOf(entry["title"]) image:image tag:items.count];
        if (entry["id"].asString() == options["selected"].asString()) selected = item;
        [items addObject:item];
    }
    tabs.items = items;
    tabs.selectedItem = selected;
}

@interface CBNativeScreen : UIView<UITabBarDelegate> {
@public
    std::optional<Call> owner;
    BOOL hasList;
    __weak UIView *body, *rows;
@private
    Value bars;
    UINavigationBar *bar;
    UITabBar *tabs;
    NSLayoutConstraint *tabHeight;
}
@end

@implementation CBNativeScreen
- (instancetype)init {
    if ((self = [super init])) {
        self.hidden = YES;
        self.accessibilityViewIsModal = YES;
        self.backgroundColor = UIColor.systemBackgroundColor;
        self.translatesAutoresizingMaskIntoConstraints = NO;
        bar = [UINavigationBar new];
        tabs = [UITabBar new];
        tabs.delegate = self;
        for (UIView *view in @[bar, tabs]) {
            [self addSubview:view];
            view.translatesAutoresizingMaskIntoConstraints = NO;
            [view.leadingAnchor constraintEqualToAnchor:self.leadingAnchor].active = YES;
            [view.trailingAnchor constraintEqualToAnchor:self.trailingAnchor].active = YES;
        }
        [bar.topAnchor constraintEqualToAnchor:self.safeAreaLayoutGuide.topAnchor].active = YES;
        [tabs.bottomAnchor constraintEqualToAnchor:self.keyboardLayoutGuide.topAnchor].active = YES;
        tabHeight = [tabs.heightAnchor constraintEqualToConstant:0];
    }
    return self;
}
- (void)configure:(const Value &)options host:(UIView *)host {
    bars = options;
    followDirection(bar, host);
    followDirection(tabs, host);
    configureHeading(bar, self, bars);
    tabs.hidden = bars["tabs"].asArray().empty();
    tabHeight.active = tabs.hidden;
    configureTabs(tabs, bars);
}
- (void)tabBar:(UITabBar *)sender didSelectItem:(UITabBarItem *)item {
    const auto &items = bars["tabs"].asArray();
    if (owner && (size_t)item.tag < items.size())
        owner->send(Value::Object{{"kind", "tab"}, {"id", items[item.tag]["id"]}});
}
- (void)action:(UIBarButtonItem *)button {
    const auto &actions = bars["actions"].asArray();
    if (owner && (size_t)button.tag < actions.size())
        owner->send(Value::Object{{"kind", "action"}, {"id", actions[button.tag]["id"]}});
}
- (void)attach:(UIView *)view list:(BOOL)list {
    [self addSubview:view];
    view.translatesAutoresizingMaskIntoConstraints = NO;
    UIView *above = list ? body : bar;
    [view.topAnchor constraintEqualToAnchor:above.bottomAnchor].active = YES;
    [view.leadingAnchor constraintEqualToAnchor:self.safeAreaLayoutGuide.leadingAnchor].active = YES;
    [view.trailingAnchor constraintEqualToAnchor:self.safeAreaLayoutGuide.trailingAnchor].active = YES;
    if (list || !hasList) [view.bottomAnchor constraintEqualToAnchor:tabs.topAnchor].active = YES;
    if (list) rows = view;
    else body = view;
}
@end

static CGRect screenArea(WKWebView *page) {
    for (UIView *view in page.superview.subviews)
        if ([view isKindOfClass:CBNativeScreen.class]) return page.superview.bounds;
    return page.frame;
}

static CBNativeScreen *findNativeScreen(WKWebView *page, const Value &key) {
    for (UIView *view in page.superview.subviews) {
        if (![view isKindOfClass:CBNativeScreen.class]) continue;
        CBNativeScreen *screen = (CBNativeScreen *)view;
        if (screen->owner && screen->owner->options()["id"].asString() == key.asString()) return screen;
    }
    return nil;
}

static void screenCommand(WKWebView *page, const std::string &method, Call call) {
    const auto &opts = call.options();
    UIView *host = page.superview;
    CBNativeScreen *screen = findNativeScreen(page, opts["id"]);
    if (method == "mount") {
        if (screen) return call.reject("native-ui: duplicate screen");
        screen = [CBNativeScreen new];
        screen->owner = call;
        screen->hasList = opts["hasList"].asBool();
        [screen configure:opts host:host];
        [host addSubview:screen];
        [NSLayoutConstraint activateConstraints:@[
            [screen.topAnchor constraintEqualToAnchor:host.topAnchor],
            [screen.bottomAnchor constraintEqualToAnchor:host.bottomAnchor],
            [screen.leadingAnchor constraintEqualToAnchor:host.leadingAnchor],
            [screen.trailingAnchor constraintEqualToAnchor:host.trailingAnchor],
        ]];
        __weak CBNativeScreen *weak = screen;
        call.onCancel([weak] {
            crossbind::onMainThread([weak] {
                CBNativeScreen *root = weak;
                if (!root) return;
                root->owner.reset();
                [root removeFromSuperview];
            });
        });
        call.send("ready");
        return;
    }
    if (!screen) return call.reject("native-ui: missing screen");
    if (!opts["visible"].isNull()) {
        screen.hidden = !opts["visible"].asBool();
        if (screen.hidden) [screen endEditing:YES];
        else [host bringSubviewToFront:screen];
    } else [screen configure:opts host:host];
    call.resolve();
}
