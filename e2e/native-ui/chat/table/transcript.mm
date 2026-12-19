#import <UIKit/UIKit.h>
#import <WebKit/WebKit.h>
#include "crossbind/extension.h"
#include <algorithm>
#include <cmath>
#include <stdexcept>

using crossbind::Call;
using crossbind::Value;

// Chat-specific fixture. UIKit owns scrolling and cell reuse, JS owns the conversation.
@interface ChatRow : NSObject {
@public
    NSString *text, *day, *time, *photo, *spoken;
    BOOL mine, voice, first;
    NSInteger seed, index;
    CGFloat ratio, measuredWidth;
    CGRect bubble, label, image;
    CGFloat height;
}
- (void)measure:(CGFloat)width;
@end

static UIFont *bodyFont(BOOL hasPhoto) {
    return [UIFont systemFontOfSize:hasPhoto ? 16 : 17];
}

@implementation ChatRow
- (void)measure:(CGFloat)width {
    if (measuredWidth == width && height > 0) return;
    measuredWidth = width;
    CGFloat top = day.length ? 42 : first ? 8 : 2;
    CGFloat available = MAX(60, (width - 28) * 0.78);
    CGFloat pictureWidth = MIN(252, available - 6);
    CGFloat pictureHeight = photo.length ? round(MIN(336, pictureWidth * ratio)) : 0;
    CGFloat maxText = photo.length ? pictureWidth - 10 : available - 18;
    // Reserve room for the timestamp on short messages and after multi-line text.
    CGSize size = [text boundingRectWithSize:CGSizeMake(maxText, CGFLOAT_MAX)
        options:NSStringDrawingUsesLineFragmentOrigin | NSStringDrawingUsesFontLeading
        attributes:@{NSFontAttributeName: bodyFont(photo.length > 0)} context:nil].size;
    CGFloat padding = mine ? 62 : 42;
    BOOL inlineTime = ceil(size.width) + padding <= maxText;
    CGFloat w = voice ? MIN(250, available) : photo.length ? pictureWidth + 6 :
        MIN(available, ceil(size.width) + 18 + (inlineTime ? padding : 0));
    CGFloat h = voice ? 52 : (photo.length ? pictureHeight + 6 : 0) +
        (text.length ? ceil(size.height) + 13 + (inlineTime ? 0 : 13) : 0);
    bubble = CGRectMake(mine ? width - 14 - w : 14, top, w, MAX(32, h));
    height = CGRectGetMaxY(bubble);
    image = CGRectMake(bubble.origin.x + 3, top + 3, pictureWidth, pictureHeight);
    label = CGRectMake(bubble.origin.x + 9, top + 6 + (photo.length ? pictureHeight + 3 : 0),
        w - 18, ceil(size.height) + 1);
}
@end

@interface ChatCell : UITableViewCell
@property(nonatomic, strong) UIImageView *picture;
@property(nonatomic, strong) UIView *balloon;
@property(nonatomic, strong) UILabel *body, *stamp, *date;
@property(nonatomic, strong) CAShapeLayer *wave;
- (void)show:(ChatRow *)row;
@end

@implementation ChatCell
- (instancetype)initWithStyle:(UITableViewCellStyle)style reuseIdentifier:(NSString *)identifier {
    if ((self = [super initWithStyle:style reuseIdentifier:identifier])) {
        self.backgroundColor = UIColor.clearColor;
        self.selectionStyle = UITableViewCellSelectionStyleNone;
        self.isAccessibilityElement = YES;
        self.accessibilityTraits = UIAccessibilityTraitStaticText;
        self.transform = CGAffineTransformMakeScale(1, -1);
        _balloon = [UIView new];
        _balloon.layer.cornerRadius = 8;
        _picture = [UIImageView new];
        _picture.contentMode = UIViewContentModeScaleAspectFill;
        _picture.clipsToBounds = YES;
        _picture.layer.cornerRadius = 6;
        _body = [UILabel new];
        _body.numberOfLines = 0;
        _body.textColor = [UIColor colorWithRed:0.07 green:0.11 blue:0.13 alpha:1];
        _stamp = [UILabel new];
        _stamp.font = [UIFont systemFontOfSize:11];
        _stamp.textAlignment = NSTextAlignmentRight;
        _date = [UILabel new];
        _date.font = [UIFont systemFontOfSize:12 weight:UIFontWeightMedium];
        _date.backgroundColor = [UIColor colorWithWhite:1 alpha:0.9];
        _date.textColor = UIColor.darkGrayColor;
        _date.layer.cornerRadius = 8;
        _date.clipsToBounds = YES;
        _date.textAlignment = NSTextAlignmentCenter;
        for (UIView *view in @[_balloon, _picture, _body, _stamp, _date]) [self.contentView addSubview:view];
        _wave = [CAShapeLayer layer];
        _wave.fillColor = UIColor.lightGrayColor.CGColor;
        // Reuse can change both the row type and the waveform during a fling.
        // A standalone layer implicitly animates these changes across cells.
        _wave.actions = @{@"hidden": NSNull.null, @"path": NSNull.null};
        [self.contentView.layer addSublayer:_wave];
    }
    return self;
}
- (void)show:(ChatRow *)row {
    self.accessibilityIdentifier = [NSString stringWithFormat:@"message-%ld", (long)row->index];
    self.accessibilityLabel = row->spoken;
    _balloon.frame = row->bubble;
    _balloon.backgroundColor = row->mine ? [UIColor colorWithRed:0.85 green:0.99 blue:0.83 alpha:1] : UIColor.whiteColor;
    _body.font = bodyFont(row->photo.length > 0);
    _body.frame = row->label;
    _body.text = row->text;
    _date.text = row->day;
    _date.hidden = !row->day.length;
    _date.frame = CGRectMake((row->measuredWidth - 112) / 2, 10, 112, 23);
    _picture.frame = row->image;
    _picture.image = row->photo.length ? [UIImage imageNamed:[@"app/page/photos/" stringByAppendingString:row->photo]] : nil;
    _stamp.text = row->mine ? [row->time stringByAppendingString:@"  ✓✓"] : row->time;
    _stamp.textColor = row->photo.length && !row->text.length ? UIColor.whiteColor : UIColor.darkGrayColor;
    _stamp.frame = CGRectMake(CGRectGetMaxX(row->bubble) - 76, row->height - 18, 67, 14);
    _wave.hidden = !row->voice;
    _wave.path = nil;
    if (row->voice) {
        CGFloat x = row->bubble.origin.x, y = row->bubble.origin.y;
        _body.frame = CGRectMake(x + 10, y + 10, 72, 30);
        _body.text = [@"▶ " stringByAppendingString:row->text];
        _body.font = [UIFont systemFontOfSize:14];
        UIBezierPath *bars = [UIBezierPath bezierPath];
        for (int i = 0; i < 30; ++i) {
            CGFloat h = 3 + round(fabs(sin((row->seed + 1) * (i + 2) * 1.7)) * 17);
            [bars appendPath:[UIBezierPath bezierPathWithRect:CGRectMake(x + 78 + i * 5, y + 20 - h / 2, 3, h)]];
        }
        _wave.path = bars.CGPath;
    }
}
@end

@interface ChatTable : UITableView <UITableViewDelegate, UITableViewDataSource> {
@public
    std::optional<Call> owner;
    NSMutableArray<ChatRow *> *rows;
    BOOL more, newer, loading, reading;
}
@end

@implementation ChatTable
- (BOOL)pointInside:(CGPoint)point withEvent:(UIEvent *)event {
    // Let the WebView receive the system's leading/trailing edge history gestures.
    return CGRectContainsPoint(CGRectInset(self.bounds, 18, 0), point);
}
- (instancetype)initWithFrame:(CGRect)frame {
    if ((self = [super initWithFrame:frame style:UITableViewStylePlain])) {
        rows = [NSMutableArray array];
        self.backgroundColor = UIColor.clearColor;
        self.separatorStyle = UITableViewCellSeparatorStyleNone;
        self.accessibilityIdentifier = @"Conversation";
        self.contentInsetAdjustmentBehavior = UIScrollViewContentInsetAdjustmentNever;
        self.contentInset = UIEdgeInsetsMake(8, 0, 0, 0);
        self.transform = CGAffineTransformMakeScale(1, -1);
        self.delegate = self;
        self.dataSource = self;
        // Exact cached heights keep a row's offset stable when trimming the
        // opposite edge of this inverted table. There are at most 450 rows.
        self.estimatedRowHeight = 0;
        [self registerClass:ChatCell.class forCellReuseIdentifier:@"message"];
    }
    return self;
}
- (NSInteger)tableView:(UITableView *)table numberOfRowsInSection:(NSInteger)section {
    return rows.count;
}
- (ChatRow *)rowAt:(NSIndexPath *)path {
    ChatRow *row = rows[rows.count - 1 - path.row];
    [row measure:self.bounds.size.width];
    return row;
}
- (CGFloat)tableView:(UITableView *)table heightForRowAtIndexPath:(NSIndexPath *)path {
    return [self rowAt:path]->height;
}
- (UITableViewCell *)tableView:(UITableView *)table cellForRowAtIndexPath:(NSIndexPath *)path {
    ChatCell *cell = [self dequeueReusableCellWithIdentifier:@"message" forIndexPath:path];
    [cell show:[self rowAt:path]];
    return cell;
}
- (void)tableView:(UITableView *)table willDisplayCell:(UITableViewCell *)cell forRowAtIndexPath:(NSIndexPath *)path {
    if (!owner || !reading || loading || (!self.dragging && !self.decelerating)) return;
    if (more && path.row + 50 >= rows.count) {
        loading = YES;
        owner->send("older");
    } else if (newer && path.row < 50) {
        loading = YES;
        owner->send("newer");
    }
}
- (void)pin {
    reading = NO;
    [self setContentOffset:CGPointMake(0, -8) animated:NO];
}
- (void)scrollViewWillBeginDragging:(UIScrollView *)view {
    if (!reading && owner) owner->send("reading");
    reading = YES;
}
- (void)finishReading {
    if (reading && !newer && self.contentOffset.y <= -7) {
        reading = NO;
        if (owner) owner->send("live");
    }
}
- (void)scrollViewDidEndDragging:(UIScrollView *)view willDecelerate:(BOOL)decelerate {
    if (!decelerate) [self finishReading];
}
- (void)scrollViewDidEndDecelerating:(UIScrollView *)view {
    [self finishReading];
}
- (void)applyBatch:(NSArray *)batch older:(BOOL)older trim:(NSInteger)trim follow:(BOOL)follow {
    loading = YES;
    NSIndexPath *anchor = self.indexPathsForVisibleRows.firstObject;
    CGFloat offset = anchor ? [self rectForRowAtIndexPath:anchor].origin.y - self.contentOffset.y : 0;
    // Row zero in UIKit is the newest message. Removing recent rows shifts
    // the visible index down, appending new rows shifts it up.
    NSInteger target = anchor.row + (older ? -trim : (NSInteger)batch.count);
    [rows removeObjectsInRange:NSMakeRange(older ? rows.count - trim : 0, trim)];
    if (older) [rows insertObjects:batch atIndexes:[NSIndexSet indexSetWithIndexesInRange:NSMakeRange(0, batch.count)]];
    else [rows addObjectsFromArray:batch];
    [UIView performWithoutAnimation:^{
        [self reloadData];
        [self layoutIfNeeded];
        if (follow) [self pin];
        else if (anchor && target >= 0 && target < (NSInteger)self->rows.count) {
            NSIndexPath *path = [NSIndexPath indexPathForRow:target inSection:0];
            CGFloat y = [self rectForRowAtIndexPath:path].origin.y - offset;
            [self setContentOffset:CGPointMake(0, y) animated:NO];
        }
    }];
    loading = NO;
}
@end

namespace {
NSString *readString(const Value &value) {
    const auto &text = value.asString();
    return [[NSString alloc] initWithBytes:text.data() length:text.size() encoding:NSUTF8StringEncoding];
}

CGFloat number(const Value &value) {
    double n = value.asNumber();
    if (!std::isfinite(n) || fabs(n) > 20000) throw std::invalid_argument("invalid dimension");
    return n;
}

NSArray *readRows(const Value &value) {
    if (value.asArray().size() > 200) throw std::invalid_argument("batch too large");
    NSMutableArray *result = [NSMutableArray array];
    for (const Value &item : value.asArray()) {
        ChatRow *row = [ChatRow new];
        row->text = readString(item["text"]);
        row->spoken = readString(item["spoken"]);
        row->day = readString(item["day"]);
        row->time = readString(item["time"]);
        row->mine = item["mine"].asBool();
        row->first = item["first"].asBool();
        row->voice = item["voice"].asBool();
        row->seed = number(item["seed"]);
        row->index = number(item["index"]);
        row->ratio = std::clamp(number(item["ratio"]), 0.1, 3.0);
        row->photo = readString(item["photo"]);
        if (row->photo.length && (row->photo.length != 12 ||
            [row->photo rangeOfString:@"^photo_[0-9]{2}\\.jpg$" options:NSRegularExpressionSearch].location == NSNotFound)) {
            throw std::invalid_argument("invalid photo");
        }
        [result addObject:row];
    }
    return result;
}

// Optional local asset derived from the bundled benchmark. Never load a remote
// snapshot or display a live user's cached messages before authentication.
NSArray *openingRows() {
    NSString *path = [NSBundle.mainBundle.resourcePath stringByAppendingPathComponent:@"app/page/opening-rows.json"];
    NSData *data = [NSData dataWithContentsOfFile:path];
    if (!data || data.length > 128 * 1024) return nil;
    NSArray *source = [NSJSONSerialization JSONObjectWithData:data options:0 error:nil];
    if (![source isKindOfClass:NSArray.class] || source.count > 24) return nil;
    Value::Array batch;
    for (NSDictionary *entry in source) {
        if (![entry isKindOfClass:NSDictionary.class]) return nil;
        Value::Object row;
        for (NSString *key in entry) {
            id v = entry[key];
            if ([v isKindOfClass:NSString.class]) row.emplace_back(key.UTF8String, [v UTF8String]);
            else if ([v isKindOfClass:NSNumber.class]) {
                if (CFGetTypeID((__bridge CFTypeRef)v) == CFBooleanGetTypeID()) row.emplace_back(key.UTF8String, bool([v boolValue]));
                else row.emplace_back(key.UTF8String, [v doubleValue]);
            }
        }
        batch.emplace_back(std::move(row));
    }
    return readRows(Value(std::move(batch)));
}

void showOpening(const crossbind::Window &window) {
    NSArray *items;
    try {
        items = openingRows();
    } catch (const std::exception &) {
        return; // A bad optional asset must not prevent a normal page launch.
    }
    if (!items.count) return;
    WKWebView *page = (__bridge WKWebView *)window.webView();
    UIView *container = page.superview;
    UIWindow *host = (__bridge UIWindow *)window.native();
    if (!container) return;
    // Same geometry as the chat's header and composer until the DOM reports its bounds.
    UIEdgeInsets safe = host.safeAreaInsets;
    CGRect viewport = UIEdgeInsetsInsetRect(host.bounds,
        UIEdgeInsetsMake(safe.top + 55, 0, MAX(6, safe.bottom) + 43, 0));
    ChatTable *table = [[ChatTable alloc] initWithFrame:viewport];
    table.autoresizingMask = UIViewAutoresizingFlexibleWidth | UIViewAutoresizingFlexibleHeight;
    [table->rows addObjectsFromArray:items];
    [container addSubview:table];
    [table reloadData];
    [table pin];
    // A failed navigation must not leave a disconnected list over the page.
    __weak ChatTable *weak = table;
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 5 * NSEC_PER_SEC), dispatch_get_main_queue(), ^{
        ChatTable *pending = weak;
        if (pending && !pending->owner) [pending removeFromSuperview];
    });
}

void handle(const std::string &method, Call call) {
    auto window = crossbind::windowOf(call.page().windowId());
    if (!window || window->page().id() != call.page().id()) return call.reject("transcript: page closed");
    WKWebView *page = (__bridge WKWebView *)window->webView();
    ChatTable *table = nil;
    UIView *container = page.superview;
    if (!container) return call.reject("transcript: missing page container");
    for (UIView *child in container.subviews) {
        if ([child isKindOfClass:ChatTable.class]) table = (ChatTable *)child;
    }
    const auto &opts = call.options();
    if (method != "mount" && !table) return call.reject("transcript: not mounted");
    if (method == "mount" || method == "resize") {
        CGRect frame = CGRectMake(number(opts["x"]), number(opts["y"]),
            MAX(0, number(opts["width"])), MAX(0, number(opts["height"])));
        frame = [page convertRect:frame toView:container];
        if (method == "resize") {
            table.hidden = CGRectIsEmpty(frame);
            if (!table.hidden && !CGRectEqualToRect(table.frame, frame)) {
                BOOL reflow = table.bounds.size.width != frame.size.width;
                table.frame = frame;
                if (reflow) [table reloadData];
            }
            return call.resolve();
        }
        if (table && table->owner) return call.reject("transcript: already mounted");
        NSArray *items = readRows(opts["rows"]);
        if (!table) table = [[ChatTable alloc] initWithFrame:frame];
        CGPoint position = table.contentOffset;
        BOOL reading = table.superview && position.y > 0;
        table.autoresizingMask = UIViewAutoresizingNone;
        table.frame = frame;
        table.hidden = CGRectIsEmpty(frame);
        table->more = opts["more"].asBool();
        table->owner = call;
        // The first page includes the opening rows. Replace them exactly once.
        [table->rows setArray:items];
        if (!table.superview) [container addSubview:table];
        [table reloadData];
        if (reading) {
            table->reading = YES;
            [table setContentOffset:position animated:NO];
        } else [table pin];
        __weak ChatTable *weak = table;
        call.onCancel([weak] {
            crossbind::onMainThread([weak] { [weak removeFromSuperview]; });
        });
        call.send("ready");
        if (reading) call.send("reading");
        return;
    }
    NSArray *items = readRows(opts["rows"]);
    NSInteger count = table->rows.count;
    NSInteger trim = opts["replace"].asBool() ? count : number(opts["trim"]);
    if (trim < 0 || trim > count || count - trim + items.count > 450)
        return call.reject("transcript: invalid window");
    BOOL follow = opts["sent"].asBool() || (opts["pin"].asBool() && !table.dragging && !table.decelerating);
    table->more = opts["more"].asBool();
    table->newer = opts["newer"].asBool();
    table->reading = !follow;
    [table applyBatch:items older:opts["older"].asBool() trim:trim follow:follow];
    call.resolve();
}
}  // namespace

void crossbind_extension_transcript(crossbind::Registry &registry) {
    registry.onWindow(showOpening);
    for (std::string method : {"mount", "update", "resize"}) {
        registry.function("transcript." + method, [method](Call call) {
            crossbind::onMainThread([method, call] {
                try {
                    handle(method, call);
                } catch (const std::exception &error) {
                    call.reject(error.what());
                }
            });
        });
    }
}
