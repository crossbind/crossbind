// Included after options.h. The validator guarantees six or eight hex digits.
static UIColor *treeColor(const Value &style, const std::string &name, bool dark) {
    const auto &variant = style[name + "Dark"];
    const auto &color = dark && !variant.isNull() ? variant : style[name];
    if (color.isNull()) return nil;
    const auto &hex = color.asString();
    unsigned long rgba = std::stoul(hex.substr(1), nullptr, 16);
    if (hex.size() == 7) rgba = (rgba << 8) | 255;
    return [UIColor colorWithRed:((rgba >> 24) & 255) / 255.0 green:((rgba >> 16) & 255) / 255.0
                            blue:((rgba >> 8) & 255) / 255.0 alpha:(rgba & 255) / 255.0];
}

static UIFont *treeFont(const Value &style, UIFont *fallback, bool bold) {
    if (style["fontWeight"].isNull() && style["fontSize"].isNull()) return fallback;
    const UIFontWeight weights[] = {UIFontWeightUltraLight, UIFontWeightThin, UIFontWeightLight,
        UIFontWeightRegular, UIFontWeightMedium, UIFontWeightSemibold, UIFontWeightBold, UIFontWeightHeavy, UIFontWeightBlack};
    int index = int(style["fontWeight"].asNumber(bold ? 700 : 400)) / 100 - 1;
    CGFloat size = style["fontSize"].asNumber(fallback.pointSize);
    UIFont *font = [UIFont systemFontOfSize:size weight:weights[index]];
    return style["fontSize"].isNull() ? font : [UIFontMetrics.defaultMetrics scaledFontForFont:font];
}

@interface CBTreeAppearance : NSObject {
    Value style;
    UIColor *originalBackground;
    UIColor *originalColor;
    NSString *buttonTitle;
    BOOL originalClipping;
    CGFloat originalRadius;
    BOOL bold;
}
- (instancetype)initWithView:(UIView *)view;
- (void)bind:(const Value &)props;
- (void)applyTo:(UIView *)view traits:(UITraitCollection *)traits;
@end

@implementation CBTreeAppearance
- (instancetype)initWithView:(UIView *)view {
    if (!(self = [super init])) return nil;
    originalBackground = view.backgroundColor;
    originalClipping = view.clipsToBounds;
    originalRadius = view.layer.cornerRadius;
    if ([view isKindOfClass:UITextField.class]) {
        originalColor = ((UITextField *)view).textColor;
    } else if ([view isKindOfClass:UIButton.class]) {
        buttonTitle = ((UIButton *)view).currentTitle;
    } else if ([view isKindOfClass:UILabel.class]) {
        bold = (((UILabel *)view).font.fontDescriptor.symbolicTraits & UIFontDescriptorTraitBold) != 0;
    }
    return self;
}
- (void)bind:(const Value &)props {
    if (!props["key"].isNull() || !props["appearance"].isNull()) style = props["appearance"];
    const auto &type = props["type"].asString();
    if (type == "text" && !props["bold"].isNull()) bold = props["bold"].asBool();
    if (type == "image" && !props["radius"].isNull()) originalRadius = props["radius"].asNumber();
    if ((type == "button" || type == "menu" || type == "contextMenu") && !props["label"].isNull())
        buttonTitle = stringOf(props["label"]);
    if (type == "picker" && !props["value"].isNull()) buttonTitle = stringOf(props["value"]);
}
- (void)applyTo:(UIView *)view traits:(UITraitCollection *)traits {
    bool dark = traits.userInterfaceStyle == UIUserInterfaceStyleDark;
    UIColor *fill = treeColor(style, "backgroundColor", dark);
    UIColor *ink = treeColor(style, "color", dark);
    CGFloat depth = style["shadow"].asNumber(0);
    view.alpha = style["opacity"].asNumber(1);
    view.backgroundColor = fill ?: originalBackground;
    view.layer.cornerRadius = style["borderRadius"].asNumber(originalRadius);
    view.layer.borderWidth = style["borderWidth"].asNumber(0);
    view.layer.borderColor = treeColor(style, "borderColor", dark).CGColor;
    view.layer.shadowOpacity = depth > 0 ? 0.22 : 0;
    view.layer.shadowRadius = depth;
    view.layer.shadowOffset = CGSizeMake(0, depth * 0.5);
    view.clipsToBounds = originalClipping || (view.layer.cornerRadius > 0 && depth == 0);

    if ([view isKindOfClass:UILabel.class] || [view isKindOfClass:UIStackView.class]) {
        UILabel *label = [view isKindOfClass:UILabel.class] ? (UILabel *)view :
            (UILabel *)((UIStackView *)view).arrangedSubviews.firstObject;
        UIFont *base = [UIFont preferredFontForTextStyle:bold ? UIFontTextStyleHeadline : UIFontTextStyleBody];
        label.font = treeFont(style, base, bold);
        label.textColor = ink ?: UIColor.labelColor;
    } else if ([view isKindOfClass:UITextField.class]) {
        UITextField *input = (UITextField *)view;
        input.borderStyle = fill || view.layer.borderWidth ? UITextBorderStyleNone : UITextBorderStyleRoundedRect;
        input.font = treeFont(style, [UIFont preferredFontForTextStyle:UIFontTextStyleBody], false);
        input.textColor = ink ?: originalColor;
    } else if ([view isKindOfClass:UIButton.class]) {
        UIButtonConfiguration *button = fill ? UIButtonConfiguration.plainButtonConfiguration : UIButtonConfiguration.tintedButtonConfiguration;
        if (ink) button.baseForegroundColor = ink;
        if (!style["fontSize"].isNull() || !style["fontWeight"].isNull()) {
            UIFont *font = treeFont(style, [UIFont preferredFontForTextStyle:UIFontTextStyleBody], false);
            button.attributedTitle = [[NSAttributedString alloc] initWithString:buttonTitle ?: @"" attributes:@{NSFontAttributeName: font}];
        } else button.title = buttonTitle;
        ((UIButton *)view).configuration = button;
    }
}
@end
