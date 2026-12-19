// Included by ios.mm. One table per mount, owned by the page's view hierarchy.
#include "list-cell.h"

@interface CBInlineList : UITableView <UITableViewDataSource, UITableViewDelegate> {
@public
    std::optional<Call> owner;
    Value::Array rows;
    Value::Array commands;
    NSInteger first, revision;
    BOOL before, after, loading;
    NSInteger previousTop;
    NSOperation *prefetch;
}
- (BOOL)applyRows:(const Value &)opts initial:(BOOL)initial;
@end

@implementation CBInlineList
- (instancetype)init {
    if ((self = [super initWithFrame:CGRectZero style:UITableViewStylePlain])) {
        self.contentInsetAdjustmentBehavior = UIScrollViewContentInsetAdjustmentNever;
        self.delaysContentTouches = NO;
        self.dataSource = self;
        self.delegate = self;
        self.rowHeight = MAX(58, [UIFontMetrics.defaultMetrics scaledValueForValue:58]);
        self.estimatedRowHeight = 0;
    }
    return self;
}
- (NSInteger)tableView:(UITableView *)table numberOfRowsInSection:(NSInteger)section {
    return rows.size();
}
- (UITableViewCell *)tableView:(UITableView *)table cellForRowAtIndexPath:(NSIndexPath *)path {
    const auto &row = rows[path.row];
    if (!row["parts"].isNull()) {
        CBListCell *custom = [self dequeueReusableCellWithIdentifier:@"custom"] ?: [CBListCell new];
        [custom bind:row];
        return custom;
    }
    UITableViewCell *cell = [self dequeueReusableCellWithIdentifier:@"record"];
    if (!cell) cell = [[UITableViewCell alloc] initWithStyle:UITableViewCellStyleSubtitle reuseIdentifier:@"record"];
    UIListContentConfiguration *content = [UIListContentConfiguration subtitleCellConfiguration];
    content.text = stringOf(row["title"]);
    NSString *detail = stringOf(row["subtitle"]);
    content.secondaryText = detail.length ? detail : nil;
    content.textProperties.numberOfLines = 1;
    content.secondaryTextProperties.numberOfLines = 1;
    cell.contentConfiguration = content;
    cell.accessibilityIdentifier = stringOf(row["id"]);
    return cell;
}
- (void)tableView:(UITableView *)table didSelectRowAtIndexPath:(NSIndexPath *)path {
    [self deselectRowAtIndexPath:path animated:YES];
    if (!owner || path.row >= rows.size()) return;
    owner->send(Value::Object{{"kind", "select"}, {"id", rows[path.row]["id"]},
        {"index", double(first + path.row)}, {"revision", double(revision)}});
}
- (void)preparePictures:(CGFloat)top step:(NSInteger)step {
    NSInteger current = floor(top / self.rowHeight);
    previousTop = current;
    [prefetch cancel];
    prefetch = nil;
    NSInteger edge = step > 0 ? ceil((top + self.bounds.size.height) / self.rowHeight) : current - 1;
    NSMutableArray<NSString *> *names = nil;
    for (NSInteger i = 0; i < 8; ++i) {
        NSInteger index = edge + i * step;
        if (index < 0 || index >= rows.size()) break;
        const auto &parts = rows[index]["parts"];
        if (parts.isNull()) continue;
        for (const auto &part : parts.asArray()) {
            if (part["type"].asString() != "image") continue;
            NSString *name = stringOf(part["src"]);
            if (![pictureCache() objectForKey:name]) {
                if (!names) names = [NSMutableArray array];
                if (![names containsObject:name]) [names addObject:name];
            }
            break;
        }
    }
    if (!names) return;
    // Never hold the table or reference its mutable row window on the worker.
    NSBlockOperation *work = [NSBlockOperation new];
    __weak NSOperation *pending = work;
    [work addExecutionBlock:^{
        for (NSString *name in names) {
            if (pending.cancelled) break;
            @autoreleasepool { listThumbnail(name); }
        }
    }];
    work.queuePriority = NSOperationQueuePriorityLow;
    prefetch = work;
    [pictureQueue() addOperation:work];
}
- (void)didMoveToWindow {
    [super didMoveToWindow];
    if (!self.window) [prefetch cancel];
}
- (void)scrollViewDidScroll:(UIScrollView *)view {
    if (loading || !owner || !self.window || rows.empty()) return;
    CGFloat top = self.contentOffset.y;
    NSInteger current = floor(top / self.rowHeight);
    if (current != previousTop) [self preparePictures:top step:(current > previousTop ? 1 : -1)];
    CGFloat margin = self.rowHeight * 50;
    BOOL older = before && top < margin;
    if (!older && !(after && top + self.bounds.size.height >= self.contentSize.height - margin)) return;
    loading = YES;
    owner->send(Value::Object{{"kind", older ? "older" : "newer"}, {"revision", double(revision)}});
}
- (void (^)(void))command:(const Value &)command at:(NSInteger)position {
    __weak CBInlineList *weak = self;
    NSInteger version = revision;
    Value event = Value::Object{{"kind", "action"}, {"action", command["id"]}, {"id", rows[position]["id"]},
        {"index", double(first + position)}, {"revision", double(version)}};
    return ^{
        CBInlineList *list = weak;
        if (list.window && list->owner && list->revision == version) list->owner->send(event);
    };
}
- (UISwipeActionsConfiguration *)tableView:(UITableView *)table trailingSwipeActionsConfigurationForRowAtIndexPath:(NSIndexPath *)path {
    if (commands.empty() || path.row >= rows.size()) return nil;
    NSMutableArray *buttons = [NSMutableArray array];
    for (const auto &command : commands) {
        void (^run)(void) = [self command:command at:path.row];
        UIContextualAction *action = [UIContextualAction contextualActionWithStyle:UIContextualActionStyleNormal
            title:stringOf(command["title"]) handler:^(UIContextualAction *, UIView *, void (^finish)(BOOL)) {
                finish(YES);
                run();
            }];
        action.backgroundColor = buttons.count ? UIColor.systemGrayColor : UIColor.systemBlueColor;
        [buttons addObject:action];
    }
    UISwipeActionsConfiguration *config = [UISwipeActionsConfiguration configurationWithActions:buttons];
    config.performsFirstActionWithFullSwipe = NO;
    return config;
}
- (UIContextMenuConfiguration *)tableView:(UITableView *)table contextMenuConfigurationForRowAtIndexPath:(NSIndexPath *)path
    point:(CGPoint)point {
    if (commands.empty() || path.row >= rows.size()) return nil;
    NSMutableArray *entries = [NSMutableArray array];
    for (const auto &command : commands) {
        void (^run)(void) = [self command:command at:path.row];
        [entries addObject:[UIAction actionWithTitle:stringOf(command["title"]) image:nil identifier:nil
            handler:^(UIAction *) { run(); }]];
    }
    return [UIContextMenuConfiguration configurationWithIdentifier:nil previewProvider:nil
        actionProvider:^UIMenu *(NSArray<UIMenuElement *> *) { return [UIMenu menuWithTitle:@"" children:entries]; }];
}
- (BOOL)applyRows:(const Value &)opts initial:(BOOL)initial {
    if (!initial && opts["action"].asString("") == "rows") {
        bool imagesChanged = false;
        if (!nativeui::patchRows(opts, rows, first, revision, &imagesChanged)) return NO;
        NSMutableArray<NSIndexPath *> *paths = [NSMutableArray array];
        for (const auto &patch : opts["rows"].asArray()) {
            NSIndexPath *path = [NSIndexPath indexPathForRow:(NSInteger)patch["index"].asNumber() - first inSection:0];
            UITableViewCell *cell = [self cellForRowAtIndexPath:path];
            if (!cell) continue;
            // An in-place patch keeps identity, reuse type and row height.
            // Reuse the existing image request and update just the stack.
            if ([cell isKindOfClass:CBListCell.class] && !patch["parts"].isNull())
                [(CBListCell *)cell bind:rows[path.row]];
            else [paths addObject:path];
        }
        if (imagesChanged) [prefetch cancel];
        if (paths.count) [UIView performWithoutAnimation:^{
            if (@available(iOS 15.0, *)) [self reconfigureRowsAtIndexPaths:paths];
            else [self reloadRowsAtIndexPaths:paths withRowAnimation:UITableViewRowAnimationNone];
        }];
        return YES;
    }
    [prefetch cancel];
    if (!initial && opts["action"].asString("") == "row") {
        NSInteger index = opts["index"].asNumber() - first;
        const auto &row = opts["rows"].asArray().front();
        if (opts["revision"].asNumber() != revision || index < 0 || index >= rows.size()
            || row["id"].asString() != rows[index]["id"].asString()) return NO;
        rows[index] = row;
        NSIndexPath *path = [NSIndexPath indexPathForRow:index inSection:0];
        if ([self cellForRowAtIndexPath:path]) {
            [UIView performWithoutAnimation:^{
                [self reloadRowsAtIndexPaths:@[path] withRowAnimation:UITableViewRowAnimationNone];
            }];
        }
        return YES;
    }
    BOOL replace = initial || opts["replace"].asBool();
    BOOL older = !initial && opts["older"].asBool();
    NSInteger trim = replace ? rows.size() : opts["trim"].asNumber();
    const auto &batch = opts["rows"].asArray();
    if (trim > rows.size() || rows.size() - trim + batch.size() > 450) return NO;
    loading = YES;
    CGFloat y = self.contentOffset.y;
    const auto &edit = opts["edit"];
    NSMutableArray *removed = [NSMutableArray array], *inserted = [NSMutableArray array];
    if (!edit.isNull()) {
        NSInteger index = edit["index"].asNumber();
        NSInteger shift = index < first + floor(y / self.rowHeight) ? (edit["type"].asString() == "insert" ? 1 : -1) : 0;
        y += (first + shift - opts["first"].asNumber()) * self.rowHeight;
        std::set<std::string> oldKeys, newKeys;
        for (const auto &row : rows) oldKeys.insert(row["id"].asString());
        for (const auto &row : batch) newKeys.insert(row["id"].asString());
        for (NSUInteger i = 0; i < rows.size(); ++i)
            if (!newKeys.count(rows[i]["id"].asString())) [removed addObject:[NSIndexPath indexPathForRow:i inSection:0]];
        for (NSUInteger i = 0; i < batch.size(); ++i)
            if (!oldKeys.count(batch[i]["id"].asString())) [inserted addObject:[NSIndexPath indexPathForRow:i inSection:0]];
    }
    if (older) rows.erase(rows.end() - trim, rows.end());
    else rows.erase(rows.begin(), rows.begin() + trim);
    rows.insert(older ? rows.begin() : rows.end(), batch.begin(), batch.end());
    before = opts["more"].asBool();
    after = opts["newer"].asBool();
    first = opts["first"].asNumber();
    revision = opts["revision"].asNumber();
    if (!edit.isNull()) {
        if (!UIAccessibilityIsReduceMotionEnabled() && self.window && (removed.count || inserted.count)
            && std::abs(y - self.contentOffset.y) < 0.5) {
            NSInteger version = revision;
            [self performBatchUpdates:^{
                [self deleteRowsAtIndexPaths:removed withRowAnimation:UITableViewRowAnimationFade];
                [self insertRowsAtIndexPaths:inserted withRowAnimation:UITableViewRowAnimationFade];
            } completion:^(BOOL finished) {
                if (self->revision != version) return;
                // The renderer can include the global index in an unchanged record.
                [UIView performWithoutAnimation:^{ [self reloadData]; }];
                self->loading = NO;
            }];
            return YES;
        }
    } else if (replace) y = opts["target"].asNumber() * self.rowHeight;
    else y += (older ? (NSInteger)batch.size() : -trim) * self.rowHeight;
    // A full window trades equally sized edges. Retain the visible cells and
    // their thumbnails. Growing the table needs a reload to preserve motion.
    const bool swapEdges = !replace && edit.isNull() && trim > 0 && trim == batch.size()
        && self.window && !self.hasUncommittedUpdates && [self numberOfRowsInSection:0] == rows.size();
    if (swapEdges) {
        const NSInteger tail = rows.size() - trim;
        for (NSInteger i = 0; i < trim; ++i) {
            [removed addObject:[NSIndexPath indexPathForRow:(older ? tail : 0) + i inSection:0]];
            [inserted addObject:[NSIndexPath indexPathForRow:(older ? 0 : tail) + i inSection:0]];
        }
    }
    [UIView performWithoutAnimation:^{
        if (swapEdges) {
            [self beginUpdates];
            [self deleteRowsAtIndexPaths:removed withRowAnimation:UITableViewRowAnimationNone];
            [self insertRowsAtIndexPaths:inserted withRowAnimation:UITableViewRowAnimationNone];
            [self endUpdates];
        } else [self reloadData];
        [self layoutIfNeeded];
        CGFloat bottom = MAX(0, self.contentSize.height - self.bounds.size.height);
        [self setContentOffset:CGPointMake(0, MIN(bottom, MAX(0, y))) animated:NO];
    }];
    previousTop = floor(self.contentOffset.y / self.rowHeight);
    loading = NO;
    // The first scroll can expose several rows before the next display tick.
    // At the end of a conversation the only useful direction is backwards.
    if (replace && self.window && !rows.empty()) {
        CGFloat top = self.contentOffset.y;
        BOOL atEnd = top + self.bounds.size.height >= self.contentSize.height;
        [self preparePictures:top step:(atEnd ? -1 : 1)];
    }
    return YES;
}
@end

static void inlineListCommand(WKWebView *page, const std::string &method, Call call, CBNativeScreen *screen) {
    UIView *container = screen ? (UIView *)screen : page.superview;
    const auto &opts = call.options();
    CBInlineList *list = nil;
    for (UIView *child in container.subviews) {
        if (![child isKindOfClass:CBInlineList.class]) continue;
        CBInlineList *candidate = (CBInlineList *)child;
        if (candidate->owner && candidate->owner->options()["id"].asString() == opts["id"].asString()) list = candidate;
    }
    if (method == "mount") {
        if (list) return call.reject("native-ui: duplicate list");
        list = [CBInlineList new];
        list->owner = call;
        if (!opts["actions"].isNull()) list->commands = opts["actions"].asArray();
        list.accessibilityIdentifier = stringOf(opts["label"]);
        list.accessibilityLabel = list.accessibilityIdentifier;
    } else if (!list) return call.reject("native-ui: missing list");
    if (method == "update") {
        if (![list applyRows:opts initial:NO]) return call.reject("native-ui: invalid list range");
        return call.resolve();
    }
    if (screen) {
        if (!screen->hasList || !screen->body || screen->rows) return call.reject("native-ui: invalid screen list");
        [screen attach:list list:YES];
    } else {
        CGRect frame = CGRectMake(opts["x"].asNumber(), opts["y"].asNumber(), opts["width"].asNumber(), opts["height"].asNumber());
        list.hidden = frame.size.width <= 0 || frame.size.height <= 0;
        if (!list.hidden) list.frame = [page convertRect:frame toView:page.superview];
        if (method == "resize") return call.resolve();
        [container addSubview:list];
    }
    [list applyRows:opts initial:YES];
    __weak CBInlineList *weak = list;
    call.onCancel([weak] { crossbind::onMainThread([weak] { [weak removeFromSuperview]; }); });
    call.send("ready");
}
