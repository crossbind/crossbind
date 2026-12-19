#import <QuartzCore/QuartzCore.h>
#include "desktop-tree.h"

@interface CBMacGroup : NSView
@end
@implementation CBMacGroup
- (BOOL)isFlipped { return YES; }
@end

@class CBMacItem;
@interface CBMacTree : CBMacAnchor {
@public
    nativeui::DesktopTree model;
    nativeui::DesktopLayout layout;
    NSArray<CBMacItem *> *items;
    BOOL updating;
}
- (void)render:(const Value &)options;
- (void)arrange;
@end

@interface CBMacItem : NSObject <NSTextFieldDelegate> {
@public
    __weak CBMacTree *tree;
    NSString *kind;
    NSView *view;
    NSView *group;
    NSDictionary<NSString *, CBMacItem *> *children;
    NSInteger index;
    NSDateFormatter *date;
}
- (void)apply:(const Value &)props patch:(const Value &)patch;
- (void)paint:(const Value &)props;
- (void)disconnect;
@end

static NSColor *treeColor(const Value &style, const std::string &key, bool dark) {
    const auto &alt = style[key + "Dark"];
    const auto &value = dark && !alt.isNull() ? alt : style[key];
    if (value.isNull()) return nil;
    const auto &text = value.asString();
    unsigned long rgba = std::strtoul(text.c_str() + 1, nullptr, 16);
    if (text.size() == 7) rgba = (rgba << 8) | 255;
    return [NSColor colorWithSRGBRed:(rgba >> 24) / 255. green:((rgba >> 16) & 255) / 255.
        blue:((rgba >> 8) & 255) / 255. alpha:(rgba & 255) / 255.];
}

@implementation CBMacItem
- (instancetype)initWithType:(NSString *)type tree:(CBMacTree *)host {
    if (!(self = [super init])) return nil;
    tree = host;
    kind = type;
    if ([type isEqual:@"stack"]) view = group = [CBMacGroup new];
    else if ([type isEqual:@"scroll"]) {
        NSScrollView *scroll = [NSScrollView new];
        scroll.hasVerticalScroller = YES;
        scroll.autohidesScrollers = YES;
        scroll.drawsBackground = NO;
        scroll.documentView = group = [CBMacGroup new];
        view = scroll;
    } else if ([type isEqual:@"text"]) view = [NSTextField labelWithString:@""];
    else if ([type isEqual:@"image"]) view = [NSImageView new];
    else if ([type isEqual:@"input"] || [type isEqual:@"search"]) {
        NSTextField *field = [type isEqual:@"input"] ? [NSTextField new] : [NSSearchField new];
        field.usesSingleLineMode = YES;
        field.delegate = self;
        view = field;
    } else if ([type isEqual:@"switch"]) view = [NSButton checkboxWithTitle:@"" target:self action:@selector(changed:)];
    else if ([type isEqual:@"slider"]) view = [NSSlider sliderWithValue:0 minValue:0 maxValue:1 target:self action:@selector(changed:)];
    else if ([type isEqual:@"stepper"]) view = [NSStepper new];
    else if ([type isEqual:@"segments"]) view = [NSSegmentedControl new];
    else if ([type isEqual:@"picker"] || [type isEqual:@"menu"]) {
        view = [[NSPopUpButton alloc] initWithFrame:NSZeroRect pullsDown:[type isEqual:@"menu"]];
    } else if ([type isEqual:@"date"]) {
        date = [NSDateFormatter new];
        date.locale = [NSLocale localeWithLocaleIdentifier:@"en_US_POSIX"];
        date.timeZone = [NSTimeZone timeZoneForSecondsFromGMT:0];
        date.dateFormat = @"yyyy-MM-dd";
        NSDatePicker *picker = [NSDatePicker new];
        picker.datePickerElements = NSDatePickerElementFlagYearMonthDay;
        picker.timeZone = date.timeZone;
        picker.minDate = [date dateFromString:@"1900-01-01"];
        picker.maxDate = [date dateFromString:@"2100-12-31"];
        view = picker;
    } else if ([type isEqual:@"progress"] || [type isEqual:@"activity"]) {
        NSProgressIndicator *bar = [NSProgressIndicator new];
        bar.indeterminate = [type isEqual:@"activity"];
        bar.maxValue = 1;
        view = bar;
    } else view = [NSButton buttonWithTitle:@"" target:self action:@selector(changed:)];
    if ([view isKindOfClass:NSControl.class] && ![view isKindOfClass:NSTextField.class]) {
        NSControl *control = (NSControl *)view;
        control.target = self;
        control.action = @selector(changed:);
    }
    return self;
}
- (void)disconnect {
    if ([kind isEqual:@"input"] || [kind isEqual:@"search"]) {
        CBMacTree *host = tree;
        cbDisconnectField((NSTextField *)view, host ? host->page : nil);
    }
    for (NSString *key in children) [children[key] disconnect];
}
- (void)emit:(const char *)name value:(Value)value {
    CBMacTree *host = tree;
    if (!host || !host->owner || host->updating || !view.window || view.isHiddenOrHasHiddenAncestor ||
        host->items.count <= index || host->items[index] != self || ![(NSControl *)view isEnabled]) return;
    host->owner->send(Value::Object{{"event", int(index + 1)}, {"revision", host->model.revision},
        {"kind", name}, {"value", std::move(value)}});
}
- (void)controlTextDidChange:(NSNotification *)note {
    [self emit:"change" value:((NSTextField *)view).stringValue.UTF8String ?: ""];
}
- (BOOL)control:(NSControl *)sender textView:(NSTextView *)editor doCommandBySelector:(SEL)command {
    if (![kind isEqual:@"search"] || command != @selector(insertNewline:) || editor.hasMarkedText) return NO;
    [self emit:"submit" value:sender.stringValue.UTF8String ?: ""];
    return YES;
}
- (void)changed:(NSControl *)sender {
    if ([kind isEqual:@"button"] || [kind isEqual:@"contextMenu"]) [self emit:"press" value:nullptr];
    else if ([kind isEqual:@"switch"]) [self emit:"change" value:sender.intValue != 0];
    else if (date) [self emit:"change" value:[date stringFromDate:((NSDatePicker *)sender).dateValue].UTF8String];
    else if ([kind isEqual:@"segments"]) {
        NSSegmentedControl *segments = (NSSegmentedControl *)sender;
        if (segments.selectedSegment >= 0) [self emit:"change" value:[segments labelForSegment:segments.selectedSegment].UTF8String];
    } else if ([sender isKindOfClass:NSPopUpButton.class]) {
        NSString *title = ((NSPopUpButton *)sender).selectedItem.title;
        if (title) [self emit:[kind isEqual:@"menu"] ? "select" : "change" value:title.UTF8String];
    } else [self emit:"change" value:sender.doubleValue];
}
- (void)selectItem:(NSMenuItem *)item { [self emit:"select" value:item.title.UTF8String]; }
- (void)paint:(const Value &)props {
    const auto &style = props["appearance"];
    // The root can receive its appearance change before AppKit updates
    // each descendant. Resolve the shared palette against that same root.
    BOOL dark = [[tree.effectiveAppearance bestMatchFromAppearancesWithNames:@[NSAppearanceNameAqua, NSAppearanceNameDarkAqua]]
        isEqual:NSAppearanceNameDarkAqua];
    view.alphaValue = style["opacity"].asNumber(1);
    if (!style.isNull() || view.wantsLayer || [kind isEqual:@"image"]) {
        view.wantsLayer = YES;
        view.layer.backgroundColor = treeColor(style, "backgroundColor", dark).CGColor;
        view.layer.borderColor = treeColor(style, "borderColor", dark).CGColor;
        view.layer.borderWidth = style["borderWidth"].asNumber(0);
        view.layer.cornerRadius = style["borderRadius"].asNumber([kind isEqual:@"image"] ? props["radius"].asNumber() : 0);
        view.layer.masksToBounds = [kind isEqual:@"image"] && view.layer.cornerRadius > 0;
        view.layer.shadowRadius = style["shadow"].asNumber(0);
        view.layer.shadowOpacity = view.layer.shadowRadius > 0 ? 0.25 : 0;
    }
    if ([view isKindOfClass:NSTextField.class] || [view isKindOfClass:NSButton.class]) {
        NSControl *control = (NSControl *)view;
        int weight = style["fontWeight"].asNumber([kind isEqual:@"text"] && props["bold"].asBool() ? 700 : 400);
        const NSFontWeight weights[] = {NSFontWeightUltraLight, NSFontWeightThin, NSFontWeightLight, NSFontWeightRegular,
            NSFontWeightMedium, NSFontWeightSemibold, NSFontWeightBold, NSFontWeightHeavy, NSFontWeightBlack};
        control.font = [NSFont systemFontOfSize:style["fontSize"].asNumber(NSFont.systemFontSize) weight:weights[weight / 100 - 1]];
        NSColor *color = treeColor(style, "color", dark);
        if ([view isKindOfClass:NSTextField.class]) ((NSTextField *)view).textColor = color ?: NSColor.labelColor;
        else ((NSButton *)view).contentTintColor = color;
    }
}
- (void)apply:(const Value &)p patch:(const Value &)patch {
    [self paint:p];
    if (group) return;
    const auto &ax = p["accessibility"];
    NSString *title = p["label"].isString() ? cbText(p["label"]) : nil;
    view.accessibilityLabel = ax["label"].isString() ? cbText(ax["label"]) : title;
    view.accessibilityHelp = ax["hint"].isString() ? cbText(ax["hint"]) : nil;
    if ([kind isEqual:@"text"]) {
        ((NSTextField *)view).stringValue = cbText(p["text"]);
        view.accessibilityRole = ax["role"].isString() ? NSAccessibilityHeadingRole : NSAccessibilityStaticTextRole;
        return;
    }
    if ([kind isEqual:@"image"]) {
        NSString *path = [NSBundle.mainBundle.resourcePath stringByAppendingPathComponent:
            [@"page/" stringByAppendingString:cbText(p["src"])]];
        ((NSImageView *)view).image = [[NSImage alloc] initWithContentsOfFile:path];
        return;
    }
    const Value &value = p["value"];
    if ([view isKindOfClass:NSProgressIndicator.class]) {
        NSProgressIndicator *bar = (NSProgressIndicator *)view;
        if (!bar.indeterminate) bar.doubleValue = value.asNumber();
        else if (value.asBool()) [bar startAnimation:nil];
        else [bar stopAnimation:nil];
        return;
    }
    NSControl *control = (NSControl *)view;
    control.enabled = !p["disabled"].asBool();
    if ([view isKindOfClass:NSTextField.class]) {
        NSTextField *field = (NSTextField *)view;
        field.placeholderString = cbText(p["placeholder"]);
        NSTextView *editor = (NSTextView *)field.currentEditor;
        NSString *current = editor ? editor.string : field.stringValue;
        if ((!patch.isNull() && patch["value"].isNull()) || editor.hasMarkedText ||
            (!patch["expected"].isNull() && ![current isEqual:cbText(patch["expected"])])) return;
        NSString *next = cbText(value);
        if (![current isEqual:next]) {
            NSRange old = editor.selectedRange;
            field.stringValue = next;
            if (editor) {
                editor.string = next;
                NSUInteger start = MIN(old.location, next.length);
                editor.selectedRange = NSMakeRange(start, MIN(old.length, next.length - start));
            }
        }
    } else if ([kind isEqual:@"stepper"]) {
        NSStepper *stepper = (NSStepper *)view;
        stepper.minValue = p["min"].asNumber();
        stepper.maxValue = p["max"].asNumber();
        stepper.increment = p["step"].asNumber();
        stepper.valueWraps = NO;
        stepper.doubleValue = value.asNumber();
    } else if ([kind isEqual:@"slider"]) control.doubleValue = value.asNumber();
    else if (date) ((NSDatePicker *)view).dateValue = [date dateFromString:cbText(value)];
    else if ([kind isEqual:@"segments"]) {
        NSSegmentedControl *segments = (NSSegmentedControl *)view;
        segments.segmentCount = p["items"].asArray().size();
        NSInteger i = 0;
        for (const auto &item : p["items"].asArray()) {
            [segments setLabel:cbText(item) forSegment:i];
            if (item.asString() == value.asString()) segments.selectedSegment = i;
            ++i;
        }
    } else if ([view isKindOfClass:NSPopUpButton.class]) {
        NSPopUpButton *button = (NSPopUpButton *)view;
        [button removeAllItems];
        if (button.pullsDown) [button addItemWithTitle:title];
        for (const auto &item : p["items"].asArray()) [button addItemWithTitle:cbText(item)];
        if (!button.pullsDown) [button selectItemWithTitle:cbText(value)];
    } else {
        NSButton *button = (NSButton *)view;
        button.title = title;
        if ([kind isEqual:@"switch"]) button.state = value.asBool() ? NSControlStateValueOn : NSControlStateValueOff;
        else button.accessibilitySelected = ax["selected"].asBool(false);
        if ([kind isEqual:@"contextMenu"]) {
            NSMenu *menu = [NSMenu new];
            for (const auto &item : p["items"].asArray()) {
                NSMenuItem *choice = [menu addItemWithTitle:cbText(item) action:@selector(selectItem:) keyEquivalent:@""];
                choice.target = self;
            }
            button.menu = menu;
        }
    }
}
@end

@implementation CBMacTree
- (void)close {
    [items.firstObject disconnect];
    [super close];
}
- (void)viewDidChangeEffectiveAppearance {
    [super viewDidChangeEffectiveAppearance];
    if (updating) return;
    for (CBMacItem *item in items) [item paint:model.nodes[item->index].props];
}
- (void)place:(const Value &)options {
    [super place:options];
    if (content.hidden) {
        NSResponder *responder = self.window.firstResponder;
        if ([responder isKindOfClass:NSView.class] && [(NSView *)responder isDescendantOf:content])
            [self.window makeFirstResponder:nil];
    } else [self arrange];
}
- (void)arrange {
    if (!items.count) return;
    layout.update(model, NSWidth(content.bounds), NSHeight(content.bounds),
        self.userInterfaceLayoutDirection == NSUserInterfaceLayoutDirectionRightToLeft, [&](size_t i) {
            NSView *view = items[i]->view;
            NSSize size = view.fittingSize;
            return nativeui::DesktopFrame{0, 0, MAX(1, size.width), MAX(1, size.height)};
        });
    for (size_t i = 0; i < items.count; ++i) {
        auto item = items[i];
        const auto &r = layout.frames[i];
        item->view.frame = NSMakeRect(r.x, r.y, r.width, r.height);
        if (model.nodes[i].kind() == "scroll") {
            [item->group setFrameSize:NSMakeSize(r.width, MAX(r.height, layout.documentHeight[i]))];
        }
    }
}
- (CBMacItem *)bind:(NSUInteger)i previous:(CBMacItem *)old order:(NSMutableArray *)order {
    const auto &node = model.nodes[i];
    NSString *type = cbText(node.props["type"]);
    CBMacItem *item = old && [old->kind isEqual:type] ? old : [[CBMacItem alloc] initWithType:type tree:self];
    item->index = i;
    [order addObject:item];
    [item apply:node.props patch:Value{}];
    if (item->group) {
        NSMutableDictionary *next = [NSMutableDictionary dictionary];
        for (size_t j : node.children) {
            NSString *key = cbText(model.nodes[j].props["key"]);
            CBMacItem *child = [self bind:j previous:item->children[key] order:order];
            if (child->view.superview != item->group) [item->group addSubview:child->view];
            next[key] = child;
        }
        for (NSString *key in item->children) {
            CBMacItem *prior = item->children[key];
            if (prior != next[key]) {
                [prior disconnect];
                [prior->view removeFromSuperview];
            }
        }
        item->children = next;
    }
    return item;
}
- (void)render:(const Value &)options {
    updating = YES;
    if (options["changes"].isNull()) {
        NSMutableArray *order = [NSMutableArray array];
        [self bind:0 previous:items.firstObject order:order];
        items = order;
    } else {
        for (const auto &patch : options["changes"].asArray()) {
            NSUInteger i = patch["index"].asNumber() - 1;
            [items[i] apply:model.nodes[i].props patch:patch];
        }
    }
    [self arrange];
    updating = NO;
}
@end
