#import <UIKit/UIKit.h>
#include "crossbind/extension.h"

static UIView *findControl(UIView *view, NSString *label) {
    if ([view isKindOfClass:UITableView.class] && [view.accessibilityIdentifier isEqualToString:label]) return view;
    if (([view isKindOfClass:UILabel.class] || [view isKindOfClass:UIButton.class])
        && [view.accessibilityLabel isEqualToString:label]) return view;
    for (UIView *child in view.subviews) {
        UIView *match = findControl(child, label);
        if (match) return match;
    }
    return nil;
}

static UIImage *loadedImage(UIView *view) {
    if ([view isKindOfClass:UIImageView.class]) return ((UIImageView *)view).image;
    for (UIView *child in view.subviews) {
        UIImage *image = loadedImage(child);
        if (image) return image;
    }
    return nil;
}

void crossbind_extension_a11yprobe(crossbind::Registry &registry) {
    registry.function("a11yprobe.check", [](crossbind::Call call) {
        crossbind::onMainThread([call] {
            auto host = crossbind::windowOf(call.page().windowId());
            if (!host || host->page().id() != call.page().id()) return call.reject("Page closed");
            UIView *root = ((__bridge UIWindow *)host->native()).rootViewController.view;
            if (!call.options()["rows"].isNull()) {
                UITableView *table = (UITableView *)findControl(root, @"Bench rows");
                [table layoutIfNeeded];
                NSInteger i = 0;
                for (const auto &row : call.options()["rows"].asArray()) {
                    UITableViewCell *cell = [table cellForRowAtIndexPath:[NSIndexPath indexPathForRow:i++ inSection:0]];
                    NSString *title = [NSString stringWithUTF8String:row["title"].asString().c_str()];
                    if (!cell || ![table.visibleCells containsObject:cell]) return call.reject("Row offscreen");
                    if (row["subtitle"].isNull()) {
                        if (![cell.accessibilityLabel containsString:title]) return call.reject("Wrong rich row");
                        UIImage *image = loadedImage(cell.contentView);
                        if ((image != nil) != row["image"].asBool()) return call.reject("Wrong image");
                        // The fixture binds a 1024 px square icon to the 48 pt image.
                        if (image && (!image.CGImage || CGImageGetWidth(image.CGImage) != 144
                                || CGImageGetHeight(image.CGImage) != 144))
                            return call.reject("Unexpected thumbnail dimensions");
                    } else {
                        UIListContentConfiguration *content = (UIListContentConfiguration *)cell.contentConfiguration;
                        NSString *detail = [NSString stringWithUTF8String:row["subtitle"].asString().c_str()];
                        if (![content.text isEqualToString:title] || ![(content.secondaryText ?: @"") isEqualToString:detail])
                            return call.reject("Wrong native text");
                    }
                }
                return call.resolve();
            }
            UIView *title = findControl(root, @"Trail heading");
            UIView *button = findControl(root, @"Trail map");
            if (!(title.accessibilityTraits & UIAccessibilityTraitHeader)
                || !(button.accessibilityTraits & UIAccessibilityTraitSelected)
                || !(button.accessibilityTraits & UIAccessibilityTraitButton)
                || ![button.accessibilityHint isEqualToString:@"Opens the map"])
                return call.reject("Missing accessibility metadata");
            for (UIAccessibilityCustomAction *action in button.accessibilityCustomActions)
                if ([action.name isEqualToString:@"Save trail"] && action.actionHandler && action.actionHandler(action))
                    return call.resolve();
            call.reject("Missing native action");
        });
    });
}
