// One edge recognizer per host. Snapshots are visual only. The page changes
// its history exactly once, on commit, then cancels the corresponding call.
@interface CBHistoryEntry : NSObject {
@public
    std::optional<Call> stream;
    UIView *preview;
    UIUserInterfaceStyle style;
    NSString *language;
    BOOL resting;
}
@end
@implementation CBHistoryEntry
@end

static NSString *shownLanguage() {
    return NSLocale.preferredLanguages.firstObject;
}

static UIView *editingView(UIView *view) {
    if (view.isFirstResponder) return view;
    for (UIView *child in view.subviews) {
        UIView *editor = editingView(child);
        if (editor) return editor;
    }
    return nil;
}

@interface CBHistoryGesture : NSObject <UIGestureRecognizerDelegate> {
    __weak WKWebView *web;
    UIPanGestureRecognizer *edge;
    NSMutableArray<CBHistoryEntry *> *entries;
    CBHistoryEntry *active;
    UIView *front;
    CGPoint touchStart;
    CGFloat sign, width;
    BOOL originalGestures, settling, returning;
    NSUInteger sequence;
}
- (void)push:(Call)call page:(WKWebView *)page afterUpdates:(BOOL)updates;
- (void)rest:(const std::string &)key value:(BOOL)resting;
@end

@implementation CBHistoryGesture
// The newest screen whose stack does not rest behind another tab.
- (CBHistoryEntry *)top {
    for (CBHistoryEntry *entry in entries.reverseObjectEnumerator) if (!entry->resting) return entry;
    return nil;
}
- (void)rest:(const std::string &)key value:(BOOL)resting {
    for (CBHistoryEntry *entry in entries) {
        if (!entry->stream || entry->stream->options()["id"].asString("") != key) continue;
        if (resting && entry == active) [self reset];
        entry->resting = resting;
    }
}
- (void)reset {
    ++sequence;
    [front.layer removeAllAnimations];
    [front removeFromSuperview];
    if (active) {
        [active->preview.layer removeAllAnimations];
        [active->preview removeFromSuperview];
        active->preview.transform = CGAffineTransformIdentity;
    }
    active = nil;
    front = nil;
    settling = NO;
    returning = NO;
}
- (void)remove:(CBHistoryEntry *)entry {
    if (!entry) return;
    if (entry == active) [self reset];
    [entries removeObjectIdenticalTo:entry];
    entry->stream.reset();
    if (!entries.count) {
        [edge.view removeGestureRecognizer:edge];
        web.allowsBackForwardNavigationGestures = originalGestures;
        edge = nil;
    }
}
- (void)push:(Call)call page:(WKWebView *)page afterUpdates:(BOOL)updates {
    UIView *host = page.superview;
    // A stack of the page's own has no other way back, so its swipe works without a picture too.
    const BOOL own = call.options()["own"].asBool(false);
    const BOOL still = UIAccessibilityIsReduceMotionEnabled();
    if (!host.window || active || (still && !own) || entries.count >= 3)
        return call.resolve();
    // Native screens slide with their bars. Embedded views slide with the page.
    UIView *snapshot = still ? nil : [host resizableSnapshotViewFromRect:screenArea(page) afterScreenUpdates:updates withCapInsets:UIEdgeInsetsZero];
    if (!snapshot && !own) return call.resolve();
    if (!edge) {
        entries = [NSMutableArray array];
        web = page;
        originalGestures = page.allowsBackForwardNavigationGestures;
        page.allowsBackForwardNavigationGestures = NO;
        edge = [[UIPanGestureRecognizer alloc] initWithTarget:self action:@selector(pan:)];
        edge.maximumNumberOfTouches = 1;
        edge.delegate = self;
        [host addGestureRecognizer:edge];
    }
    CBHistoryEntry *entry = [CBHistoryEntry new];
    entry->stream = call;
    entry->preview = snapshot;
    entry->style = host.traitCollection.userInterfaceStyle;
    entry->language = shownLanguage();
    snapshot.userInteractionEnabled = NO;
    snapshot.accessibilityElementsHidden = YES;
    [entries addObject:entry];
    __weak CBHistoryGesture *weak = self;
    __weak CBHistoryEntry *token = entry;
    call.onCancel([weak, token] { crossbind::onMainThread([weak, token] { [weak remove:token]; }); });
    call.send("ready");
}
- (BOOL)gestureRecognizer:(UIGestureRecognizer *)gesture shouldReceiveTouch:(UITouch *)touch {
    CGPoint point = [touch locationInView:gesture.view];
    CGRect area = screenArea(web);
    sign = gesture.view.effectiveUserInterfaceLayoutDirection == UIUserInterfaceLayoutDirectionRightToLeft ? -1 : 1;
    CGFloat inset = sign < 0 ? CGRectGetMaxX(area) - point.x : point.x - CGRectGetMinX(area);
    if (inset > 22 || !CGRectContainsPoint(area, point)) return NO;
    if (returning) [self reset];
    if (active || !self.top || web.window.rootViewController.presentedViewController) return NO;
    touchStart = point;
    return YES;
}
- (BOOL)gestureRecognizerShouldBegin:(UIGestureRecognizer *)gesture {
    CGPoint point = [gesture locationInView:gesture.view];
    return sign * (point.x - touchStart.x) > std::abs(point.y - touchStart.y);
}
- (BOOL)gestureRecognizer:(UIGestureRecognizer *)gesture shouldBeRequiredToFailByGestureRecognizer:(UIGestureRecognizer *)other {
    // WebKit creates its own pan recognizer for each overflow scroller.
    // Decide on the leading-edge drag first, including inside those views.
    return [other isKindOfClass:UIPanGestureRecognizer.class] && [other.view isDescendantOfView:gesture.view];
}
- (BOOL)gestureRecognizer:(UIGestureRecognizer *)gesture shouldRecognizeSimultaneouslyWithGestureRecognizer:(UIGestureRecognizer *)other {
    return [other.view isDescendantOfView:web] && ![other isKindOfClass:UIPanGestureRecognizer.class];
}
- (void)pan:(UIPanGestureRecognizer *)gesture {
    UIView *host = gesture.view;
    if (settling) return;
    if (gesture.state == UIGestureRecognizerStateBegan) {
        CGRect area = screenArea(web);
        width = area.size.width;
        if (width <= 0) return;
        active = self.top;
        if (!active) return;
        if (CGSizeEqualToSize(active->preview.bounds.size, area.size) && active->style == host.traitCollection.userInterfaceStyle
            && [active->language isEqualToString:shownLanguage()] && !UIAccessibilityIsReduceMotionEnabled()) {
            front = [host resizableSnapshotViewFromRect:area afterScreenUpdates:NO withCapInsets:UIEdgeInsetsZero];
            if (front) {
                front.accessibilityElementsHidden = YES;
                front.userInteractionEnabled = NO;
                front.frame = area;
                active->preview.frame = area;
                [host addSubview:active->preview];
                [host addSubview:front];
            }
        }
    }
    if (!active) return;
    // UIPanGestureRecognizer can omit the travel before it recognizes a pan.
    // Keep the initial travel for both the preview and the commit threshold.
    CGFloat travel = sign * ([gesture locationInView:host].x - touchStart.x);
    CGFloat progress = MIN(1, MAX(0, travel / width));
    if (gesture.state == UIGestureRecognizerStateBegan || gesture.state == UIGestureRecognizerStateChanged) {
        front.transform = CGAffineTransformMakeTranslation(sign * progress * width, 0);
        active->preview.transform = CGAffineTransformMakeTranslation(sign * (progress - 1) * width * 0.3, 0);
        return;
    }
    CGFloat velocity = sign * [gesture velocityInView:host].x;
    BOOL commit = gesture.state == UIGestureRecognizerStateEnded && velocity > -300 && (progress > 0.42 || velocity > 650);
    settling = YES;
    returning = !commit;
    NSUInteger token = sequence;
    CBHistoryEntry *entry = active;
    CGFloat remaining = commit ? 1 - progress : progress;
    NSTimeInterval duration = commit ? 0.10 + 0.08 * remaining : 0.13 + 0.10 * remaining;
    // UIKit uses remaining distances per second. Limit the initial speed
    // when a fast swipe ends very close to the target.
    CGFloat speed = MAX(0, commit ? velocity : -velocity) / MAX(1, width * remaining);
    [UIView animateWithDuration:front && !UIAccessibilityIsReduceMotionEnabled() ? duration : 0 delay:0
        usingSpringWithDamping:1 initialSpringVelocity:MIN(speed, 3 / duration)
        options:UIViewAnimationOptionCurveEaseOut | UIViewAnimationOptionAllowUserInteraction animations:^{
        self->front.transform = CGAffineTransformMakeTranslation(commit ? self->sign * width : 0, 0);
        entry->preview.transform = CGAffineTransformMakeTranslation(commit ? 0 : -self->sign * width * 0.3, 0);
    } completion:^(BOOL finished) {
        if (entry != self->active || token != self->sequence) return;
        if (!commit || !entry->stream) { [self reset]; return; }
        entry->stream->send(self->front ? "commit" : "back");
        // A page that ignores back must not leave a snapshot covering the UI.
        dispatch_after(dispatch_time(DISPATCH_TIME_NOW, NSEC_PER_SEC), dispatch_get_main_queue(), ^{
            if (self->active == entry && token == self->sequence) [self reset];
        });
    }];
    // Let the compositor start the spring before UIKit handles focus loss.
    // Only dismiss the original editor on an accepted native-screen swipe.
    if (commit && front && host.keyboardLayoutGuide.layoutFrame.size.height > host.safeAreaInsets.bottom) {
        for (UIView *child in host.subviews.reverseObjectEnumerator) {
            if (![child isKindOfClass:CBNativeScreen.class] || child.hidden) continue;
            __weak UIView *editor = editingView(child);
            if (!editor) break;
            dispatch_after(dispatch_time(DISPATCH_TIME_NOW, duration * 0.5 * NSEC_PER_SEC), dispatch_get_main_queue(), ^{
                UIView *input = editor;
                if (self->active != entry || token != self->sequence || child.hidden || !child.window
                    || !input.isFirstResponder || ![input isDescendantOfView:child]) return;
                [input resignFirstResponder];
            });
            break;
        }
    }
}
@end
