// Included after the bundled image loader. Each node owns its view and
// the keyed children from its last render, never the source JS functions.
#include "tree-style.h"
@class CBTreeView;
@class CBTreeGestures;

// Match renderer buttons, excluding menus and buttons inside other controls.
static BOOL treeActionButton(UIView *view) {
    return [view isKindOfClass:UIButton.class] && [view.superview isKindOfClass:UIStackView.class]
        && !((UIButton *)view).showsMenuAsPrimaryAction;
}

@interface CBTreeScrollView : UIScrollView
@end

@implementation CBTreeScrollView
- (UIView *)hitTest:(CGPoint)point withEvent:(UIEvent *)event {
    UIView *hit = [super hitTest:point withEvent:event];
    // Choose before tracking starts. A form-wide opt-out can swallow swipes over a date picker.
    if (hit && event && event.type == UIEventTypeTouches && !self.tracking)
        self.delaysContentTouches = !treeActionButton(hit);
    return hit;
}
- (BOOL)touchesShouldCancelInContentView:(UIView *)view {
    if (treeActionButton(view)) return YES;
    return [super touchesShouldCancelInContentView:view];
}
@end

@interface CBTreeNode : NSObject <UITextFieldDelegate, UISearchBarDelegate> {
@public
    UIView *view;
    NSString *kind;
    __weak CBTreeView *tree;
    NSInteger event;
    NSDictionary<NSString *, CBTreeNode *> *children;
    __weak CBTreeNode *parent;
    Value layout;
    CBTreeAppearance *appearance;
    CBTreeGestures *gestures;
    Value accessibility;
    NSString *nativeLabel;
    UIView *viewport;
    NSArray<NSLayoutConstraint *> *constraints;
    UIStackView *content;
    NSLayoutConstraint *scrollHeight;
    NSArray<NSString *> *items;
    UIStepper *counter;
    UILabel *countLabel;
    NSDateFormatter *dateFormat;
}
- (instancetype)initWithKind:(NSString *)type tree:(CBTreeView *)owner;
- (void)bind:(const Value &)props;
- (void)apply:(const Value &)props;
- (void)arrange;
@end

@interface CBTreeView : UIView {
@public
    std::optional<Call> owner;
    CBTreeNode *root;
    NSMutableArray<CBTreeNode *> *nodes;
    int revision;
}
@end

#include "tree-gestures.h"

@implementation CBTreeNode
- (instancetype)initWithKind:(NSString *)type tree:(CBTreeView *)owner {
    if (!(self = [super init])) return nil;
    tree = owner;
    kind = type;
    if ([type isEqualToString:@"stack"] || [type isEqualToString:@"scroll"]) {
        content = [UIStackView new];
        content.layoutMarginsRelativeArrangement = YES;
        content.insetsLayoutMarginsFromSafeArea = NO;
        content.axis = UILayoutConstraintAxisVertical;
        viewport = [UIView new];
        content.translatesAutoresizingMaskIntoConstraints = NO;
        [viewport addSubview:content];
        view = viewport;
        if ([type isEqualToString:@"scroll"]) {
            CBTreeScrollView *scroll = [CBTreeScrollView new];
            scroll.keyboardDismissMode = UIScrollViewKeyboardDismissModeOnDrag;
            scroll.contentInsetAdjustmentBehavior = UIScrollViewContentInsetAdjustmentNever;
            viewport.translatesAutoresizingMaskIntoConstraints = NO;
            [scroll addSubview:viewport];
            scrollHeight = [scroll.heightAnchor constraintEqualToConstant:1];
            [NSLayoutConstraint activateConstraints:@[
                scrollHeight,
                [viewport.heightAnchor constraintGreaterThanOrEqualToAnchor:scroll.frameLayoutGuide.heightAnchor],
                [viewport.leadingAnchor constraintEqualToAnchor:scroll.contentLayoutGuide.leadingAnchor],
                [viewport.trailingAnchor constraintEqualToAnchor:scroll.contentLayoutGuide.trailingAnchor],
                [viewport.topAnchor constraintEqualToAnchor:scroll.contentLayoutGuide.topAnchor],
                [viewport.bottomAnchor constraintEqualToAnchor:scroll.contentLayoutGuide.bottomAnchor],
                [viewport.widthAnchor constraintEqualToAnchor:scroll.frameLayoutGuide.widthAnchor],
            ]];
            view = scroll;
        }
    } else if ([type isEqualToString:@"input"]) {
        UITextField *input = [UITextField new];
        input.font = [UIFont preferredFontForTextStyle:UIFontTextStyleBody];
        input.adjustsFontForContentSizeCategory = YES;
        input.borderStyle = UITextBorderStyleRoundedRect;
        input.returnKeyType = UIReturnKeyDone;
        input.delegate = self;
        [input addTarget:self action:@selector(typed:) forControlEvents:UIControlEventEditingChanged];
        view = input;
    } else if ([type isEqualToString:@"search"]) {
        UISearchBar *search = [UISearchBar new];
        search.searchBarStyle = UISearchBarStyleMinimal;
        search.delegate = self;
        view = search;
    } else if ([type isEqualToString:@"segments"]) {
        UISegmentedControl *control = [UISegmentedControl new];
        [control addTarget:self action:@selector(segmentChanged:) forControlEvents:UIControlEventValueChanged];
        view = control;
    } else if ([type isEqualToString:@"stepper"]) {
        // UIKit draws a fixed-size stepper. Stretching it makes its accessible
        // hit regions diverge from the actual plus and minus buttons.
        view = [UIView new];
        counter = [UIStepper new];
        [counter addTarget:self action:@selector(stepped:) forControlEvents:UIControlEventValueChanged];
        countLabel = [UILabel new];
        countLabel.isAccessibilityElement = NO;
        countLabel.adjustsFontForContentSizeCategory = YES;
        countLabel.font = [UIFont preferredFontForTextStyle:UIFontTextStyleBody];
        counter.translatesAutoresizingMaskIntoConstraints = NO;
        countLabel.translatesAutoresizingMaskIntoConstraints = NO;
        [view addSubview:countLabel];
        [view addSubview:counter];
        [NSLayoutConstraint activateConstraints:@[
            [countLabel.leadingAnchor constraintEqualToAnchor:view.leadingAnchor constant:8],
            [countLabel.centerYAnchor constraintEqualToAnchor:view.centerYAnchor],
            [countLabel.trailingAnchor constraintLessThanOrEqualToAnchor:counter.leadingAnchor constant:-8],
            [counter.trailingAnchor constraintEqualToAnchor:view.trailingAnchor],
            [counter.centerYAnchor constraintEqualToAnchor:view.centerYAnchor],
            [view.heightAnchor constraintGreaterThanOrEqualToAnchor:countLabel.heightAnchor],
            [view.heightAnchor constraintGreaterThanOrEqualToAnchor:counter.heightAnchor],
        ]];
    } else if ([type isEqualToString:@"activity"]) {
        UIActivityIndicatorView *spinner = [[UIActivityIndicatorView alloc] initWithActivityIndicatorStyle:UIActivityIndicatorViewStyleMedium];
        spinner.isAccessibilityElement = YES;
        view = spinner;
    } else if ([type isEqualToString:@"slider"]) {
        UISlider *slider = [UISlider new];
        slider.continuous = NO;
        [slider addTarget:self action:@selector(slid:) forControlEvents:UIControlEventValueChanged];
        view = slider;
    } else if ([type isEqualToString:@"progress"]) {
        view = [UIProgressView new];
        view.isAccessibilityElement = YES;
    } else if ([type isEqualToString:@"date"]) {
        dateFormat = [NSDateFormatter new];
        dateFormat.locale = [NSLocale localeWithLocaleIdentifier:@"en_US_POSIX"];
        dateFormat.calendar = [[NSCalendar alloc] initWithCalendarIdentifier:NSCalendarIdentifierGregorian];
        dateFormat.timeZone = [NSTimeZone timeZoneForSecondsFromGMT:0];
        dateFormat.dateFormat = @"yyyy-MM-dd";
        UIDatePicker *date = [UIDatePicker new];
        date.datePickerMode = UIDatePickerModeDate;
        date.preferredDatePickerStyle = UIDatePickerStyleCompact;
        date.calendar = dateFormat.calendar;
        date.timeZone = dateFormat.timeZone;
        date.minimumDate = [dateFormat dateFromString:@"1900-01-01"];
        date.maximumDate = [dateFormat dateFromString:@"2100-12-31"];
        [date addTarget:self action:@selector(pickedDate:) forControlEvents:UIControlEventValueChanged];
        view = date;
    } else if ([type isEqualToString:@"text"]) {
        UILabel *text = [UILabel new];
        text.numberOfLines = 0;
        text.adjustsFontForContentSizeCategory = YES;
        view = text;
    } else if ([type isEqualToString:@"image"]) {
        CBListPicture *image = [CBListPicture new];
        image.clipsToBounds = YES;
        image.contentMode = UIViewContentModeScaleAspectFill;
        view = image;
    } else if ([type isEqualToString:@"switch"]) {
        UILabel *label = [UILabel new];
        label.numberOfLines = 0;
        label.font = [UIFont preferredFontForTextStyle:UIFontTextStyleBody];
        label.adjustsFontForContentSizeCategory = YES;
        [label setContentHuggingPriority:UILayoutPriorityDefaultLow - 1 forAxis:UILayoutConstraintAxisHorizontal];
        label.isAccessibilityElement = NO;
        UISwitch *toggle = [UISwitch new];
        [toggle addTarget:self action:@selector(changed:) forControlEvents:UIControlEventValueChanged];
        UIStackView *row = [[UIStackView alloc] initWithArrangedSubviews:@[label, toggle]];
        row.spacing = 8;
        row.alignment = UIStackViewAlignmentCenter;
        view = row;
    } else {
        UIButton *button = [UIButton buttonWithConfiguration:UIButtonConfiguration.tintedButtonConfiguration primaryAction:nil];
        if ([type isEqualToString:@"picker"] || [type isEqualToString:@"menu"]) button.showsMenuAsPrimaryAction = YES;
        else [button addTarget:self action:@selector(pressed:) forControlEvents:UIControlEventTouchUpInside];
        view = button;
    }
    if (counter || [view isKindOfClass:UIControl.class] || [type isEqualToString:@"switch"]) {
        NSLayoutConstraint *minimum = [view.heightAnchor constraintGreaterThanOrEqualToConstant:44];
        minimum.priority = 999;
        minimum.active = YES;
    }
    return self;
}
- (void)pressed:(UIButton *)sender {
    CBTreeView *host = tree;
    if (host && host->owner && sender.enabled) host->owner->send(Value::Object{
        {"kind", "press"}, {"event", int(event)}, {"revision", host->revision}});
}
- (void)emitChange:(Value)value sender:(UIControl *)sender {
    [self emitEvent:"change" value:value sender:sender];
}
- (void)emitEvent:(const char *)name value:(Value)value sender:(UIControl *)sender {
    CBTreeView *host = tree;
    if (host && host->owner && sender.enabled && sender.window) host->owner->send(Value::Object{
        {"kind", name}, {"event", int(event)}, {"value", value}, {"revision", host->revision}});
}
- (void)searchBar:(UISearchBar *)search textDidChange:(NSString *)text {
    [self emitChange:Value(text.UTF8String ?: "") sender:search.searchTextField];
}
- (void)searchBarSearchButtonClicked:(UISearchBar *)search {
    [self emitEvent:"submit" value:Value(search.text.UTF8String ?: "") sender:search.searchTextField];
    [search.searchTextField resignFirstResponder];
}
- (void)segmentChanged:(UISegmentedControl *)sender {
    NSUInteger index = sender.selectedSegmentIndex;
    if (index < items.count) [self emitChange:Value(items[index].UTF8String) sender:sender];
}
- (void)stepped:(UIStepper *)sender {
    countLabel.text = @(sender.value).stringValue;
    sender.accessibilityValue = countLabel.text;
    [self emitChange:sender.value sender:sender];
}
- (void)changed:(UISwitch *)sender { [self emitChange:bool(sender.on) sender:sender]; }
- (void)typed:(UITextField *)sender { [self emitChange:Value(sender.text.UTF8String ?: "") sender:sender]; }
- (BOOL)textFieldShouldReturn:(UITextField *)sender { [sender resignFirstResponder]; return YES; }
- (void)slid:(UISlider *)sender { [self emitChange:double(sender.value) sender:sender]; }
- (void)pickedDate:(UIDatePicker *)sender {
    [self emitChange:Value([dateFormat stringFromDate:sender.date].UTF8String) sender:sender];
}
- (void)menuFor:(UIButton *)button value:(NSString *)selection {
    NSMutableArray *actions = [NSMutableArray array];
    __weak CBTreeNode *weak = self;
    NSArray *choices = items;
    for (NSString *item in items) {
        UIAction *action = [UIAction actionWithTitle:item image:nil identifier:nil handler:^(UIAction *) {
            CBTreeNode *node = weak;
            if (node && node->items == choices)
                [node emitEvent:selection ? "change" : "select" value:Value(item.UTF8String) sender:(UIButton *)node->view];
        }];
        if ([selection isEqualToString:item]) action.state = UIMenuElementStateOn;
        [actions addObject:action];
    }
    button.menu = [UIMenu menuWithTitle:@"" children:actions];
    if (selection) {
        [button setTitle:selection forState:UIControlStateNormal];
        button.accessibilityValue = selection;
    }
}
- (void)bind:(const Value &)props {
    CBTreeView *host = tree;
    [host->nodes addObject:self];
    layout = props["layout"];
    if (scrollHeight) scrollHeight.active = !props["height"].isNull();
    if (content) {
        if (constraints) [NSLayoutConstraint deactivateConstraints:constraints];
        [self reconcile:props];
    }
    [self apply:props];
}
- (void)apply:(const Value &)props {
    if (content) {
        UIStackView *stack = content;
        if (scrollHeight && !props["height"].isNull()) scrollHeight.constant = props["height"].asNumber();
        if (!props["padding"].isNull()) {
            CGFloat padding = props["padding"].asNumber();
            stack.layoutMargins = UIEdgeInsetsMake(padding, padding, padding, padding);
        }
        if (!props["spacing"].isNull()) stack.spacing = props["spacing"].asNumber();
        if (!scrollHeight && !props["direction"].isNull())
            stack.axis = props["direction"].asString() == "horizontal" ? UILayoutConstraintAxisHorizontal : UILayoutConstraintAxisVertical;
        [self arrange];
    } else if ([kind isEqualToString:@"image"]) {
        CBListPicture *image = (CBListPicture *)view;
        [image show:props];
        if (!props["label"].isNull()) {
            image.accessibilityLabel = stringOf(props["label"]);
            image.isAccessibilityElement = image.accessibilityLabel.length > 0;
        }
    } else if ([kind isEqualToString:@"text"]) {
        UILabel *text = (UILabel *)view;
        if (!props["text"].isNull()) text.text = stringOf(props["text"]);
        if (!props["bold"].isNull())
            text.font = [UIFont preferredFontForTextStyle:props["bold"].asBool() ? UIFontTextStyleHeadline : UIFontTextStyleBody];
    } else {
        if (!props["event"].isNull()) event = props["event"].asNumber();
        NSString *title = props["label"].isNull() ? nil : stringOf(props["label"]);
        if ([kind isEqualToString:@"picker"] || [kind isEqualToString:@"segments"]
            || [kind isEqualToString:@"menu"] || [kind isEqualToString:@"contextMenu"]) {
            if (!props["items"].isNull()) {
                NSMutableArray *choices = [NSMutableArray array];
                for (const auto &item : props["items"].asArray()) [choices addObject:stringOf(item)];
                items = choices;
            }
        }
        if ([kind isEqualToString:@"button"]) {
            UIButton *button = (UIButton *)view;
            if (!props["key"].isNull()) {
                [gestures detach];
                gestures = nil;
                if (props["swipe"].asBool(false) || props["longPress"].asBool(false)
                    || props["drop"].asBool(false) || !props["dragId"].isNull())
                    gestures = [[CBTreeGestures alloc] initWithNode:self props:props];
            }
            if (title) {
                UIButtonConfiguration *style = button.configuration;
                style.title = title;
                button.configuration = style;
            }
            if (!props["disabled"].isNull()) button.enabled = !props["disabled"].asBool();
        } else if ([kind isEqualToString:@"switch"]) {
            UIStackView *row = (UIStackView *)view;
            UISwitch *toggle = (UISwitch *)row.arrangedSubviews.lastObject;
            if (title) {
                ((UILabel *)row.arrangedSubviews.firstObject).text = title;
                toggle.accessibilityLabel = title;
            }
            if (!props["disabled"].isNull()) toggle.enabled = !props["disabled"].asBool();
            if (!props["value"].isNull()) toggle.on = props["value"].asBool();
        } else {
            if (title) (counter ?: view).accessibilityLabel = title;
            if (!props["disabled"].isNull() && [view isKindOfClass:UIControl.class])
                ((UIControl *)view).enabled = !props["disabled"].asBool();
            const auto &value = props["value"];
            if ([kind isEqualToString:@"search"]) {
                UISearchBar *search = (UISearchBar *)view;
                if (title) search.searchTextField.accessibilityLabel = title;
                if (!props["disabled"].isNull()) {
                    search.searchTextField.enabled = !props["disabled"].asBool();
                    search.userInteractionEnabled = search.searchTextField.enabled;
                }
                if (!props["placeholder"].isNull()) search.placeholder = stringOf(props["placeholder"]);
                if (!value.isNull() && ![search.text isEqualToString:stringOf(value)]
                    && (props["expected"].isNull() || [search.text isEqualToString:stringOf(props["expected"])]))
                    search.text = stringOf(value);
            } else if ([kind isEqualToString:@"stepper"]) {
                UIStepper *stepper = counter;
                if (!props["disabled"].isNull()) stepper.enabled = !props["disabled"].asBool();
                if (!props["min"].isNull()) {
                    double lo = props["min"].asNumber(), hi = props["max"].asNumber();
                    if (lo >= stepper.maximumValue) stepper.maximumValue = hi;
                    stepper.minimumValue = lo;
                    stepper.maximumValue = hi;
                    stepper.stepValue = props["step"].asNumber();
                }
                if (!value.isNull()) {
                    stepper.value = value.asNumber();
                    countLabel.text = @(stepper.value).stringValue;
                    stepper.accessibilityValue = countLabel.text;
                }
            } else if ([kind isEqualToString:@"segments"]) {
                UISegmentedControl *control = (UISegmentedControl *)view;
                if (!props["items"].isNull()) {
                    [control removeAllSegments];
                    for (NSString *choice in items)
                        [control insertSegmentWithTitle:choice atIndex:control.numberOfSegments animated:NO];
                }
                if (!value.isNull()) control.selectedSegmentIndex = [items indexOfObject:stringOf(value)];
            } else if ([kind isEqualToString:@"activity"]) {
                UIActivityIndicatorView *spinner = (UIActivityIndicatorView *)view;
                if (!value.isNull()) {
                    if (value.asBool()) [spinner startAnimating];
                    else [spinner stopAnimating];
                }
            } else if ([kind isEqualToString:@"menu"] || [kind isEqualToString:@"contextMenu"]) {
                UIButton *button = (UIButton *)view;
                if (title) [button setTitle:title forState:UIControlStateNormal];
                if (!props["items"].isNull()) [self menuFor:button value:nil];
            } else if ([kind isEqualToString:@"input"]) {
                UITextField *input = (UITextField *)view;
                if (!props["placeholder"].isNull()) input.placeholder = stringOf(props["placeholder"]);
                if (!value.isNull() && ![input.text isEqualToString:stringOf(value)]
                    && (props["expected"].isNull() || [input.text isEqualToString:stringOf(props["expected"])]))
                    input.text = stringOf(value);
            } else if ([kind isEqualToString:@"progress"]) {
                if (!value.isNull()) ((UIProgressView *)view).progress = value.asNumber();
            } else if ([kind isEqualToString:@"slider"]) {
                UISlider *slider = (UISlider *)view;
                if (!value.isNull() && !slider.tracking) slider.value = value.asNumber();
            } else if ([kind isEqualToString:@"date"]) {
                if (!value.isNull()) ((UIDatePicker *)view).date = [dateFormat dateFromString:stringOf(value)];
            } else if ([kind isEqualToString:@"picker"]) {
                if (!value.isNull()) [self menuFor:(UIButton *)view value:stringOf(value)];
            }
        }
    }
    if (!props["appearance"].isNull() && !appearance)
        appearance = [[CBTreeAppearance alloc] initWithView:view];
    if (appearance) {
        [appearance bind:props];
        [appearance applyTo:view traits:view.traitCollection];
    }
    if (!content) [self applyAccessibility:props];
}

- (void)applyAccessibility:(const Value &)props {
    if (!props["label"].isNull() && ![kind isEqualToString:@"button"])
        nativeLabel = stringOf(props["label"]);
    bool binding = !props["key"].isNull() || !props["accessibility"].isNull();
    bool focused = accessibility["focus"].asBool(false);
    if (binding) {
        if (accessibility.isNull() && props["accessibility"].isNull()) return;
        accessibility = props["accessibility"];
    } else if (accessibility.isNull()) return;
    // The switch's label is decorative. VoiceOver must stay on the toggle.
    UIView *target = [kind isEqualToString:@"switch"] ? ((UIStackView *)view).arrangedSubviews.lastObject : view;
    if ([kind isEqualToString:@"search"]) target = ((UISearchBar *)view).searchTextField;
    if (counter) target = counter;
    const auto &label = accessibility["label"];
    target.accessibilityLabel = label.isNull() ? nativeLabel : stringOf(label);
    if ([kind isEqualToString:@"image"]) target.isAccessibilityElement = target.accessibilityLabel.length > 0;
    if (!binding) return;
    const auto &hint = accessibility["hint"];
    target.accessibilityHint = hint.isNull() ? nil : stringOf(hint);
    if ([kind isEqualToString:@"text"]) {
        UIAccessibilityTraits traits = target.accessibilityTraits & ~UIAccessibilityTraitHeader;
        if (!accessibility["role"].isNull()) traits |= UIAccessibilityTraitHeader;
        target.accessibilityTraits = traits;
    }
    __weak CBTreeNode *weak = self;
    if ([kind isEqualToString:@"button"]) {
        UIAccessibilityTraits traits = target.accessibilityTraits & ~UIAccessibilityTraitSelected;
        if (accessibility["selected"].asBool(false)) traits |= UIAccessibilityTraitSelected;
        target.accessibilityTraits = traits;
        NSMutableArray *actions = [NSMutableArray array];
        if (!accessibility["actions"].isNull()) {
            for (const auto &action : accessibility["actions"].asArray()) {
                [actions addObject:[[UIAccessibilityCustomAction alloc] initWithName:stringOf(action)
                    actionHandler:^BOOL(UIAccessibilityCustomAction *sender) {
                        CBTreeNode *item = weak;
                        if (!item || !item->view.window || !((UIButton *)item->view).enabled
                            || ![item->view.accessibilityCustomActions containsObject:sender]) return NO;
                        CBTreeView *host = item->tree;
                        if (!host || !host->owner) return NO;
                        host->owner->send(Value::Object{{"kind", "accessibilityAction"}, {"event", int(item->event)},
                            {"value", sender.name.UTF8String}, {"revision", host->revision}});
                        return YES;
                    }]];
            }
        }
        target.accessibilityCustomActions = actions.count ? actions : nil;
    }
    if (!focused && accessibility["focus"].asBool(false)) {
        dispatch_async(dispatch_get_main_queue(), ^{
            CBTreeNode *item = weak;
            if (!item || !item->accessibility["focus"].asBool(false) || !target.window) return;
            [target.window layoutIfNeeded];
            UIAccessibilityPostNotification(UIAccessibilityLayoutChangedNotification, target);
        });
    }
}
// The viewport owns the available rectangle. The inner stack can keep its
// intrinsic length for start/center/end or fill the axis for weighted items.
- (void)arrange {
    if (!content) return;
    if (constraints) [NSLayoutConstraint deactivateConstraints:constraints];
    NSMutableArray *rules = [NSMutableArray array];
    BOOL row = content.axis == UILayoutConstraintAxisHorizontal;
    auto align = layout["alignItems"].asString(row ? "center" : "stretch");
    auto justify = layout["justifyContent"].asString("start");
    BOOL equal = row && layout["justifyContent"].isNull();
    for (CBTreeNode *node in children.allValues)
        if (!node->layout["flex"].isNull()) equal = NO;

    content.alignment = align == "center" ? UIStackViewAlignmentCenter :
        align == "end" ? UIStackViewAlignmentTrailing : UIStackViewAlignmentLeading;
    NSLayoutDimension *first = nil;
    CGFloat firstWeight = 0;
    for (CBTreeNode *node in children.allValues) {
        UIView *item = node->view;
        const Value &box = node->layout;
        BOOL image = [node->kind isEqualToString:@"image"];
        CGFloat weight = box["flex"].asNumber(equal && !image ? 1 : 0);
        if (!box[row ? "width" : "height"].isNull() || (!row && node->scrollHeight.active)) weight = 0;
        CGFloat width = box["width"].asNumber(image && !(row && weight) ? 48 : 0);
        CGFloat height = box["height"].asNumber(image && !(!row && weight) ? 48 : 0);
        if (width) [rules addObject:[item.widthAnchor constraintEqualToConstant:width]];
        if (height) [rules addObject:[item.heightAnchor constraintEqualToConstant:height]];
        if (align == "stretch" && (row ? !height && !node->scrollHeight.active : !width)) {
            NSLayoutDimension *cross = row ? item.heightAnchor : item.widthAnchor;
            NSLayoutDimension *available = row ? content.layoutMarginsGuide.heightAnchor : content.layoutMarginsGuide.widthAnchor;
            [rules addObject:[cross constraintEqualToAnchor:available]];
        }
        if (weight > 0) {
            NSLayoutDimension *axis = row ? item.widthAnchor : item.heightAnchor;
            if (first) [rules addObject:[axis constraintEqualToAnchor:first multiplier:weight / firstWeight]];
            else { first = axis; firstWeight = weight; }
        }
    }
    BOOL between = justify == "space-between" && children.count > 1 && !first;
    content.distribution = between ? UIStackViewDistributionEqualSpacing : UIStackViewDistributionFill;
    NSLayoutDimension *length = row ? content.widthAnchor : content.heightAnchor;
    NSLayoutDimension *limit = row ? viewport.widthAnchor : viewport.heightAnchor;
    NSLayoutConstraint *fit = [length constraintEqualToAnchor:limit];
    if (!first && !between) {
        // A free edge lets intrinsic content size an unbounded parent.
        fit.priority = UILayoutPriorityFittingSizeLevel;
        NSLayoutConstraint *bound = [length constraintLessThanOrEqualToAnchor:limit];
        bound.priority = 999;
        [rules addObject:bound];
    }
    [rules addObject:fit];
    if (row) {
        [rules addObject:[content.topAnchor constraintEqualToAnchor:viewport.topAnchor]];
        [rules addObject:[content.bottomAnchor constraintEqualToAnchor:viewport.bottomAnchor]];
        if (justify == "center") [rules addObject:[content.centerXAnchor constraintEqualToAnchor:viewport.centerXAnchor]];
        else if (justify == "end") [rules addObject:[content.trailingAnchor constraintEqualToAnchor:viewport.trailingAnchor]];
        else [rules addObject:[content.leadingAnchor constraintEqualToAnchor:viewport.leadingAnchor]];
    } else {
        [rules addObject:[content.leadingAnchor constraintEqualToAnchor:viewport.leadingAnchor]];
        [rules addObject:[content.trailingAnchor constraintEqualToAnchor:viewport.trailingAnchor]];
        if (justify == "center") [rules addObject:[content.centerYAnchor constraintEqualToAnchor:viewport.centerYAnchor]];
        else if (justify == "end") [rules addObject:[content.bottomAnchor constraintEqualToAnchor:viewport.bottomAnchor]];
        else [rules addObject:[content.topAnchor constraintEqualToAnchor:viewport.topAnchor]];
    }
    constraints = rules;
    [NSLayoutConstraint activateConstraints:rules];
}
- (void)reconcile:(const Value &)props {
    UIStackView *stack = content;
    NSMutableDictionary *next = [NSMutableDictionary dictionary];
    NSUInteger index = 0;
    for (const auto &child : props["children"].asArray()) {
        NSString *key = stringOf(child["key"]);
        NSString *type = stringOf(child["type"]);
        CBTreeNode *node = children[key];
        if (!node || ![node->kind isEqualToString:type])
            node = [[CBTreeNode alloc] initWithKind:type tree:tree];
        node->parent = self;
        next[key] = node;
        UIView *item = node->view;
        if (index >= stack.arrangedSubviews.count || stack.arrangedSubviews[index] != item) {
            if (item.superview == stack) [stack removeArrangedSubview:item];
            [stack insertArrangedSubview:item atIndex:index];
        }
        [node bind:child];
        ++index;
    }
    for (NSString *key in children) {
        CBTreeNode *old = children[key];
        if (old != next[key]) [old->view removeFromSuperview];
    }
    children = next;
}
@end

@implementation CBTreeView
- (void)refreshAppearance {
    for (CBTreeNode *node in nodes) [node->appearance applyTo:node->view traits:self.traitCollection];
}

- (void)traitCollectionDidChange:(UITraitCollection *)previous {
    [super traitCollectionDidChange:previous];
    if (@available(iOS 17.0, *)) return;
    if (previous && previous.userInterfaceStyle == self.traitCollection.userInterfaceStyle
        && [previous.preferredContentSizeCategory isEqualToString:self.traitCollection.preferredContentSizeCategory]) return;
    [self refreshAppearance];
}

- (instancetype)init {
    if ((self = [super init])) {
        self.clipsToBounds = YES;
        nodes = [NSMutableArray array];
        if (@available(iOS 17.0, *)) {
            [self registerForTraitChanges:@[UITraitUserInterfaceStyle.class, UITraitPreferredContentSizeCategory.class]
                              withAction:@selector(refreshAppearance)];
        }
        root = [[CBTreeNode alloc] initWithKind:@"stack" tree:self];
        UIView *stack = root->view;
        stack.translatesAutoresizingMaskIntoConstraints = NO;
        [self addSubview:stack];
        [NSLayoutConstraint activateConstraints:@[
            [stack.leadingAnchor constraintEqualToAnchor:self.leadingAnchor],
            [stack.trailingAnchor constraintEqualToAnchor:self.trailingAnchor],
            [stack.topAnchor constraintEqualToAnchor:self.topAnchor],
            [stack.bottomAnchor constraintEqualToAnchor:self.bottomAnchor],
        ]];
    }
    return self;
}
@end

static void treeCommand(WKWebView *page, const std::string &method, Call call, CBNativeScreen *screen) {
    UIView *container = screen ? (UIView *)screen : page.superview;
    const Value &opts = call.options();
    CBTreeView *host = nil;
    for (UIView *view in container.subviews) {
        if (![view isKindOfClass:CBTreeView.class]) continue;
        CBTreeView *candidate = (CBTreeView *)view;
        if (candidate->owner && candidate->owner->options()["id"].asString() == opts["id"].asString()) {
            host = candidate;
            break;
        }
    }
    if (method == "mount") {
        if (host) return call.reject("native-ui: duplicate tree");
        host = [CBTreeView new];
        host->owner = call;
        if (screen) {
            if (screen->body) return call.reject("native-ui: duplicate screen content");
            [screen attach:host list:NO];
            if (screen->hasList) [host.heightAnchor constraintEqualToAnchor:host->root->content.heightAnchor].active = YES;
        } else [container addSubview:host];
    } else if (!host) return call.reject("native-ui: missing tree");
    if (!screen && method != "update") {
        CGRect rect = CGRectMake(opts["x"].asNumber(), opts["y"].asNumber(),
            opts["width"].asNumber(), opts["height"].asNumber());
        host.hidden = CGRectIsEmpty(rect);
        if (!host.hidden) host.frame = [page convertRect:rect toView:page.superview];
    }
    if (method != "resize") {
        int version = opts["revision"].asNumber();
        if (method == "update" && version <= host->revision) return call.reject("native-ui: stale tree");
        double ms = UIAccessibilityIsReduceMotionEnabled() ? 0 : opts["animationDuration"].asNumber(0);
        if (ms) [host layoutIfNeeded];
        if (opts["changes"].isNull()) {
            [host->nodes removeAllObjects];
            [host->root bind:opts["tree"]];
        } else {
            if (opts["base"].asNumber() != host->revision) return call.resolve("resync");
            const auto &changes = opts["changes"].asArray();
            for (const auto &change : changes) {
                NSUInteger index = change["index"].asNumber() - 1;
                if (index >= host->nodes.count || ![host->nodes[index]->kind isEqualToString:stringOf(change["type"])])
                    return call.reject("native-ui: invalid tree target");
                CBTreeNode *node = host->nodes[index];
                if (node->counter && !change["value"].isNull()) {
                    UIStepper *counter = node->counter;
                    double n = change["value"].asNumber();
                    if (n < counter.minimumValue || n > counter.maximumValue || std::fmod(n - counter.minimumValue, counter.stepValue))
                        return call.reject("native-ui: invalid stepper selection");
                }
                if (node->items && !change["value"].isNull() && ![node->items containsObject:stringOf(change["value"])])
                    return call.reject("native-ui: invalid picker selection");
            }
            NSMutableSet<CBTreeNode *> *parents = [NSMutableSet set];
            for (const auto &change : changes) {
                NSUInteger index = change["index"].asNumber() - 1;
                CBTreeNode *node = host->nodes[index];
                if (!change["layout"].isNull()) {
                    node->layout = change["layout"];
                    if (node->parent) [parents addObject:node->parent];
                }
                [node apply:change];
            }
            for (CBTreeNode *node in parents) [node arrange];
        }
        host->revision = version;
        if (ms) {
            UIViewAnimationOptions flags = UIViewAnimationOptionBeginFromCurrentState | UIViewAnimationOptionAllowUserInteraction;
            void (^layout)(void) = ^{ [host layoutIfNeeded]; };
            if (!opts["animationCurve"].isNull())
                [UIView animateWithDuration:ms / 1000.0 delay:0 usingSpringWithDamping:0.78 initialSpringVelocity:0
                    options:flags animations:layout completion:nil];
            else [UIView animateWithDuration:ms / 1000.0 delay:0 options:flags animations:layout completion:nil];
        }
    }
    if (method != "mount") return call.resolve();
    __weak CBTreeView *weak = host;
    call.onCancel([weak] {
        crossbind::onMainThread([weak] {
            CBTreeView *tree = weak;
            if (!tree) return;
            tree->owner.reset();
            [tree removeFromSuperview];
        });
    });
    call.send("ready");
}
