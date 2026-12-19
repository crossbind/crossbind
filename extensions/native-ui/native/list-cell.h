// Included by ios.mm after validation of the row parts.
#import <ImageIO/ImageIO.h>
static NSCache<NSString *, UIImage *> *pictureCache() {
    static NSCache<NSString *, UIImage *> *cache = [] {
        auto result = [NSCache<NSString *, UIImage *> new];
        result.countLimit = 64;
        result.totalCostLimit = 64 * 144 * 144 * 4;
        return result;
    }();
    return cache;
}

static NSOperationQueue *pictureQueue() {
    static NSOperationQueue *queue = [] {
        auto result = [NSOperationQueue new];
        result.name = @"dev.crossbind.list.images";
        result.maxConcurrentOperationCount = 1;
        return result;
    }();
    return queue;
}

// Both visible and speculative requests decode on this serial queue. Recheck
// the cache here because another request may have finished while waiting.
static UIImage *listThumbnail(NSString *name) {
    UIImage *thumbnail = [pictureCache() objectForKey:name];
    if (thumbnail) return thumbnail;
    NSString *path = [NSBundle.mainBundle.resourcePath stringByAppendingPathComponent:
        [@"app/page/" stringByAppendingString:name]];
    // Downsample at the source and finish decoding on the serial worker.
    NSDictionary *options = @{
        (__bridge NSString *)kCGImageSourceCreateThumbnailFromImageAlways: @YES,
        (__bridge NSString *)kCGImageSourceCreateThumbnailWithTransform: @YES,
        (__bridge NSString *)kCGImageSourceThumbnailMaxPixelSize: @144,
        (__bridge NSString *)kCGImageSourceShouldCacheImmediately: @YES,
    };
    CGImageSourceRef source = CGImageSourceCreateWithURL((__bridge CFURLRef)[NSURL fileURLWithPath:path], nullptr);
    if (source) {
        CGImageRef image = CGImageSourceGetCount(source) == 1
            ? CGImageSourceCreateThumbnailAtIndex(source, 0, (__bridge CFDictionaryRef)options) : nullptr;
        if (image) {
            thumbnail = [UIImage imageWithCGImage:image];
            CGImageRelease(image);
        }
        CFRelease(source);
    }
    if (!thumbnail) {
        // Preserve UIKit handling of multi-frame images and unusual sources.
        UIImage *original = [UIImage imageWithContentsOfFile:path];
        thumbnail = [original imageByPreparingThumbnailOfSize:CGSizeMake(144, 144)];
    }
    if (thumbnail) {
        CGImageRef pixels = thumbnail.CGImage;
        NSUInteger cost = pixels ? CGImageGetBytesPerRow(pixels) * CGImageGetHeight(pixels) : 144 * 144 * 4;
        [pictureCache() setObject:thumbnail forKey:name cost:cost];
    }
    return thumbnail;
}

@interface CBListPicture : UIImageView
@property(nonatomic, copy) NSString *source;
@property(nonatomic, strong) NSOperation *request;
- (void)show:(const Value &)part;
@end

@implementation CBListPicture
- (void)dealloc { [_request cancel]; }
- (void)show:(const Value &)part {
    if (!part["radius"].isNull()) self.layer.cornerRadius = part["radius"].asNumber();
    if (part["src"].isNull()) return;
    NSString *name = stringOf(part["src"]);
    if ([self.source isEqualToString:name]) return;
    [self.request cancel];
    self.request = nil;
    self.source = name;
    self.image = [pictureCache() objectForKey:name];
    if (self.image) return;
    __weak CBListPicture *weak = self;
    NSBlockOperation *work = [NSBlockOperation blockOperationWithBlock:^{
        @autoreleasepool {
            UIImage *thumbnail = listThumbnail(name);
            dispatch_async(dispatch_get_main_queue(), ^{
                CBListPicture *picture = weak;
                if ([picture.source isEqualToString:name]) picture.image = thumbnail;
            });
        }
    }];
    self.request = work;
    [pictureQueue() addOperation:work];
}
@end

@interface CBListCell : UITableViewCell
@property(nonatomic, strong) UIStackView *stack;
@property(nonatomic, strong) NSLayoutConstraint *columnWidths;
- (void)bind:(const Value &)row;
@end

@implementation CBListCell
- (instancetype)init {
    if ((self = [super initWithStyle:UITableViewCellStyleDefault reuseIdentifier:@"custom"])) {
        _stack = [UIStackView new];
        _stack.spacing = 10;
        _stack.alignment = UIStackViewAlignmentCenter;
        _stack.translatesAutoresizingMaskIntoConstraints = NO;
        [self.contentView addSubview:_stack];
        UILayoutGuide *guide = self.contentView.layoutMarginsGuide;
        [NSLayoutConstraint activateConstraints:@[
            [_stack.leadingAnchor constraintEqualToAnchor:guide.leadingAnchor],
            [_stack.trailingAnchor constraintEqualToAnchor:guide.trailingAnchor],
            [_stack.centerYAnchor constraintEqualToAnchor:self.contentView.centerYAnchor],
        ]];
        self.isAccessibilityElement = YES;
        self.accessibilityTraits = UIAccessibilityTraitButton;
    }
    return self;
}
- (UIView *)makePart:(NSString *)type {
    if ([type isEqualToString:@"image"]) {
        CBListPicture *picture = [CBListPicture new];
        picture.contentMode = UIViewContentModeScaleAspectFill;
        picture.clipsToBounds = YES;
        [picture.widthAnchor constraintEqualToConstant:48].active = YES;
        [picture.heightAnchor constraintEqualToConstant:48].active = YES;
        return picture;
    }
    if ([type isEqualToString:@"badge"]) {
        UILabel *badge = [UILabel new];
        badge.font = [UIFont preferredFontForTextStyle:UIFontTextStyleCaption1];
        badge.backgroundColor = UIColor.systemBlueColor;
        badge.textColor = UIColor.whiteColor;
        badge.textAlignment = NSTextAlignmentCenter;
        badge.clipsToBounds = YES;
        badge.layer.cornerRadius = 11;
        [badge.widthAnchor constraintGreaterThanOrEqualToConstant:22].active = YES;
        [badge.widthAnchor constraintLessThanOrEqualToConstant:80].active = YES;
        [badge.heightAnchor constraintGreaterThanOrEqualToConstant:22].active = YES;
        return badge;
    }
    UIStackView *column = [UIStackView new];
    column.axis = UILayoutConstraintAxisVertical;
    column.spacing = 2;
    for (int i = 0; i < 2; ++i) {
        UILabel *line = [UILabel new];
        line.textColor = i ? UIColor.secondaryLabelColor : UIColor.labelColor;
        line.adjustsFontForContentSizeCategory = YES;
        [line setContentHuggingPriority:UILayoutPriorityDefaultLow - 1 forAxis:UILayoutConstraintAxisHorizontal];
        [line setContentCompressionResistancePriority:UILayoutPriorityDefaultLow forAxis:UILayoutConstraintAxisHorizontal];
        [column addArrangedSubview:line];
    }
    return column;
}
- (void)bind:(const Value &)row {
    self.accessibilityIdentifier = stringOf(row["id"]);
    NSMutableArray *spoken = [NSMutableArray array];
    NSUInteger index = 0;
    UIStackView *firstColumn = nil;
    UIStackView *secondColumn = nil;
    for (const auto &part : row["parts"].asArray()) {
        NSString *type = stringOf(part["type"]);
        UIView *view = index < _stack.arrangedSubviews.count ? _stack.arrangedSubviews[index] : nil;
        if (![view.accessibilityIdentifier isEqualToString:type]) {
            [view removeFromSuperview];
            view = [self makePart:type];
            view.accessibilityIdentifier = type;
            [_stack insertArrangedSubview:view atIndex:index];
        }
        ++index;
        if ([type isEqualToString:@"image"]) {
            [(CBListPicture *)view show:part];
        } else if ([type isEqualToString:@"badge"]) {
            NSString *value = stringOf(part["value"]);
            ((UILabel *)view).text = [NSString stringWithFormat:@" %@ ", value];
            [spoken addObject:value];
        } else {
            const auto &lines = part["lines"].asArray();
            UIStackView *column = (UIStackView *)view;
            if (firstColumn) secondColumn = column;
            else firstColumn = column;
            for (NSUInteger i = 0; i < 2; ++i) {
                UILabel *label = (UILabel *)column.arrangedSubviews[i];
                label.hidden = i >= lines.size();
                if (label.hidden) continue;
                label.text = stringOf(lines[i]["text"]);
                UIFontTextStyle style = i ? UIFontTextStyleSubheadline : UIFontTextStyleBody;
                UIFont *font = [UIFont preferredFontForTextStyle:style];
                label.font = lines[i]["bold"].asBool() ? [UIFont boldSystemFontOfSize:font.pointSize] : font;
                [spoken addObject:label.text];
            }
        }
    }
    while (_stack.arrangedSubviews.count > index) [_stack.arrangedSubviews.lastObject removeFromSuperview];
    if (_columnWidths.firstItem != firstColumn || _columnWidths.secondItem != secondColumn) {
        _columnWidths.active = NO;
        _columnWidths = secondColumn ? [firstColumn.widthAnchor constraintEqualToAnchor:secondColumn.widthAnchor] : nil;
        _columnWidths.active = YES;
    }
    self.accessibilityLabel = [spoken componentsJoinedByString:@", "];
}
@end
