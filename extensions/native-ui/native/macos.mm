#import <Cocoa/Cocoa.h>
#include "options.h"

using nativeui::Call;
using nativeui::Value;

#include "mac-anchors.h"
#include "mac-sheet.h"

@interface CBUIRail : NSVisualEffectView {
@public
    std::optional<Call> owner;
    __weak NSView *page;
    NSAutoresizingMaskOptions original;
}
@end

@implementation CBUIRail
- (void)choose:(NSButton *)sender {
    if (!owner) return;
    bool tab = sender.tag >= 0;
    auto &rows = owner->options()[tab ? "tabs" : "actions"].asArray();
    auto &entry = rows.at(tab ? sender.tag : -1 - sender.tag);
    if (tab) {
        for (NSButton *item in sender.superview.subviews) {
            if ([item isKindOfClass:NSButton.class] && item.tag >= 0) item.state = item == sender ? NSControlStateValueOn : NSControlStateValueOff;
        }
    }
    owner->send(Value::Object{{"kind", tab ? "tab" : "action"}, {"id", entry["id"]}});
}

- (void)close {
    owner.reset();
    page.frame = self.superview.bounds;
    page.autoresizingMask = original;
    [self removeFromSuperview];
}
@end

namespace {
void mount(const std::string &method, Call call) {
    auto window = crossbind::windowOf(call.page().windowId());
    if (!window || window->page().id() != call.page().id()) return call.reject("native-ui: page closed");
    NSView *page = (__bridge NSView *)window->webView();
    NSView *parent = page.superview;
    if (!parent) return call.reject("native-ui: host view unavailable");
    if (method == "sheet" || method == "list" || method == "actions" ||
        (method == "update" && call.options()["type"].asString("") == "sheet"))
        return macSheet(page.window, call);
    if (method == "dismiss") {
        [page.window makeFirstResponder:nil];
        return call.resolve();
    }
    if (method != "controls") return anchorCommand(page, method, call);
    for (NSView *child in parent.subviews) {
        if ([child isKindOfClass:CBUIRail.class]) return call.reject("native-ui: controls already mounted");
    }
    const CGFloat width = MIN(192, parent.bounds.size.width / 3);
    CBUIRail *rail = [[CBUIRail alloc] initWithFrame:NSMakeRect(0, 0, width, NSHeight(parent.bounds))];
    rail->owner = call;
    rail->page = page;
    rail->original = page.autoresizingMask;
    rail.material = NSVisualEffectMaterialSidebar;
    rail.autoresizingMask = NSViewHeightSizable;
    [parent addSubview:rail];
    page.autoresizingMask = NSViewWidthSizable | NSViewHeightSizable;
    page.frame = NSMakeRect(width, 0, NSWidth(parent.bounds) - width, NSHeight(parent.bounds));

    NSStackView *stack = [NSStackView new];
    stack.translatesAutoresizingMaskIntoConstraints = NO;
    stack.orientation = NSUserInterfaceLayoutOrientationVertical;
    stack.alignment = NSLayoutAttributeLeading;
    stack.spacing = 8;
    [rail addSubview:stack];
    [NSLayoutConstraint activateConstraints:@[
        [stack.topAnchor constraintEqualToAnchor:rail.topAnchor constant:18],
        [stack.leadingAnchor constraintEqualToAnchor:rail.leadingAnchor constant:12],
        [stack.trailingAnchor constraintEqualToAnchor:rail.trailingAnchor constant:-12],
    ]];
    const auto &options = call.options();
    NSTextField *heading = [NSTextField labelWithString:@(options["title"].asString().c_str())];
    heading.font = [NSFont boldSystemFontOfSize:14];
    [stack addArrangedSubview:heading];
    for (bool tab : {true, false}) {
        NSInteger index = 0;
        for (const auto &row : options[tab ? "tabs" : "actions"].asArray()) {
            NSButton *button = [NSButton buttonWithTitle:@(row["title"].asString().c_str()) target:rail action:@selector(choose:)];
            button.tag = tab ? index : -1 - index;
            if (tab) {
                [button setButtonType:NSButtonTypePushOnPushOff];
                if (!row["symbol"].isNull()) {
                    button.image = [NSImage imageWithSystemSymbolName:@(row["symbol"].asString().c_str()) accessibilityDescription:nil];
                    button.imagePosition = NSImageLeading;
                }
                if (row["id"].asString() == options["selected"].asString()) button.state = NSControlStateValueOn;
            }
            [stack addArrangedSubview:button];
            [button.widthAnchor constraintEqualToAnchor:stack.widthAnchor].active = YES;
            ++index;
        }
    }
    __weak CBUIRail *weak = rail;
    call.onCancel([weak] { crossbind::onMainThread([weak] { [weak close]; }); });
    call.send(nullptr);
}
}  // namespace

void crossbind_extension_native_ui(crossbind::Registry &registry) {
    nativeui::install(registry, [](const std::string &method, Call call) {
        if (method != "controls" && method != "sheet" && method != "list" && method != "actions" &&
            method != "mount" && method != "resize" && method != "update" && method != "dismiss")
            return call.reject("native-ui: unsupported macOS control");
        crossbind::onMainThread([method, call] { mount(method, call); });
    });
}
