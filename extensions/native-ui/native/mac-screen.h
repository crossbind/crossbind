// A full-page screen is owned by one window and one page generation.
// Its children share the inline controls without reading DOM geometry.
@interface CBMacScreen : CBMacAnchor {
@public
    NSStackView *bar;
    Value chrome;
    __weak CBMacTree *body;
    __weak CBMacList *list;
}
- (void)arrange;
- (void)update:(const Value &)options;
@end

@implementation CBMacScreen
- (instancetype)init {
    if (!(self = [super init])) return nil;
    content = [CBMacGroup new];
    content.wantsLayer = YES;
    content.layer.backgroundColor = NSColor.windowBackgroundColor.CGColor;
    [self addSubview:content];
    self.hidden = YES;
    return self;
}
- (void)viewDidChangeEffectiveAppearance {
    [super viewDidChangeEffectiveAppearance];
    content.layer.backgroundColor = NSColor.windowBackgroundColor.CGColor;
}
- (void)pick:(NSButton *)button {
    if (!owner || self.hidden || ![button isDescendantOf:bar]) return;
    const bool tab = button.tag >= 0;
    const auto &choices = chrome[tab ? "tabs" : "actions"].asArray();
    const size_t index = tab ? button.tag : -1 - button.tag;
    if (index >= choices.size()) return;
    const auto &option = choices[index];
    // A push-on/push-off button toggles before the action. Keep selection
    // controlled by the page, including when the active tab is pressed again.
    if (tab) button.state = option["id"].asString() == chrome["selected"].asString()
        ? NSControlStateValueOn : NSControlStateValueOff;
    owner->send(Value::Object{{"kind", tab ? "tab" : "action"}, {"id", option["id"]}});
}
- (void)arrange {
    if (!owner) return;
    content.frame = self.bounds;
    const CGFloat w = NSWidth(self.bounds), h = NSHeight(self.bounds);
    bar.frame = NSMakeRect(12, 8, MAX(0, w - 24), 32);
    const CGFloat available = MAX(0, h - 48);
    CGFloat panel = available;
    CBMacTree *tree = body;
    if (tree && owner->options()["hasList"].asBool() && !tree->layout.natural.empty())
        panel = MIN(panel, tree->layout.natural[0].height);
    auto position = [&](CBMacAnchor *child, CGFloat y, CGFloat height) {
        if (!child) return;
        child.frame = content.bounds;
        [child place:Value(Value::Object{{"x", 0}, {"y", y}, {"width", w}, {"height", height}})];
    };
    position(tree, 48, panel);
    position(list, 48 + panel, available - panel);
}
- (void)followPage:(NSNotification *)note {
    [super followPage:note];
    [self arrange];
}
- (void)update:(const Value &)options {
    if (!options["visible"].isNull()) {
        self.hidden = !options["visible"].asBool();
        if (self.hidden) {
            NSResponder *active = self.window.firstResponder;
            if ([active isKindOfClass:NSView.class] && [(NSView *)active isDescendantOf:self])
                [self.window makeFirstResponder:nil];
        } else [self arrange];
        return;
    }
    chrome = options;
    [bar removeFromSuperview];
    bar = [NSStackView new];
    bar.orientation = NSUserInterfaceLayoutOrientationHorizontal;
    bar.alignment = NSLayoutAttributeCenterY;
    bar.spacing = 8;
    NSTextField *label = [NSTextField labelWithString:cbText(options["title"])];
    label.font = [NSFont boldSystemFontOfSize:16];
    [bar addArrangedSubview:label];
    for (bool tab : {true, false}) {
        NSInteger index = 0;
        for (const auto &option : options[tab ? "tabs" : "actions"].asArray()) {
            NSButton *button = [NSButton buttonWithTitle:cbText(option["title"]) target:self action:@selector(pick:)];
            button.tag = tab ? index : -1 - index;
            if (tab) {
                [button setButtonType:NSButtonTypePushOnPushOff];
                button.state = option["id"].asString() == options["selected"].asString() ? NSControlStateValueOn : NSControlStateValueOff;
            }
            [bar addArrangedSubview:button];
            ++index;
        }
    }
    [content addSubview:bar];
    [self arrange];
}
- (void)close {
    [body close];
    [list close];
    [super close];
}
@end

static CBMacAnchor *findAnchor(NSView *parent, NSView *page, const Call &call, const std::string &key) {
    for (NSView *child in parent.subviews) {
        if (![child isKindOfClass:CBMacAnchor.class]) continue;
        CBMacAnchor *candidate = (CBMacAnchor *)child;
        if (candidate->page != page || !candidate->owner || candidate->owner->page().id() != call.page().id()) continue;
        if (candidate->owner->options()["id"].asString() == key) return candidate;
    }
    return nil;
}
