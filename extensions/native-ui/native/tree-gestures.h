// Session identity stays in UIKit. Only the source event address crosses to JS.
@interface CBLocalDrag : NSObject
@property(nonatomic, weak) CBTreeView *host;
@property(nonatomic) int revision;
@property(nonatomic) NSInteger source;
@end
@implementation CBLocalDrag
@end

@interface CBTreeGestures : NSObject <UIGestureRecognizerDelegate, UIDragInteractionDelegate, UIDropInteractionDelegate> {
    __weak CBTreeNode *node;
    UIPanGestureRecognizer *pan;
    UILongPressGestureRecognizer *hold;
    UIDragInteraction *drag;
    UIDropInteraction *drop;
    int revision;
}
- (instancetype)initWithNode:(CBTreeNode *)item props:(const Value &)props;
- (void)detach;
@end

@implementation CBTreeGestures
- (instancetype)initWithNode:(CBTreeNode *)item props:(const Value &)props {
    if (!(self = [super init])) return nil;
    node = item;
    UIView *button = item->view;
    if (props["swipe"].asBool(false)) {
        pan = [[UIPanGestureRecognizer alloc] initWithTarget:self action:@selector(swiped:)];
        pan.maximumNumberOfTouches = 1;
        pan.delegate = self;
        [button addGestureRecognizer:pan];
    }
    if (props["longPress"].asBool(false)) {
        hold = [[UILongPressGestureRecognizer alloc] initWithTarget:self action:@selector(held:)];
        hold.delegate = self;
        [button addGestureRecognizer:hold];
    }
    if (!props["dragId"].isNull()) {
        drag = [[UIDragInteraction alloc] initWithDelegate:self];
        drag.enabled = YES;
        [button addInteraction:drag];
    }
    if (props["drop"].asBool(false)) {
        drop = [[UIDropInteraction alloc] initWithDelegate:self];
        [button addInteraction:drop];
    }
    return self;
}
- (void)detach {
    if (pan) {
        pan.view.transform = CGAffineTransformIdentity;
        [pan.view removeGestureRecognizer:pan];
    }
    if (hold) [hold.view removeGestureRecognizer:hold];
    if (drag) [drag.view removeInteraction:drag];
    if (drop) [drop.view removeInteraction:drop];
}
- (CBTreeView *)activeTree {
    CBTreeNode *item = node;
    if (!item || !item->view.window || !((UIButton *)item->view).enabled) return nil;
    CBTreeView *host = item->tree;
    return host && host->owner && item->gestures == self ? host : nil;
}
- (BOOL)gestureRecognizer:(UIGestureRecognizer *)gesture shouldReceiveTouch:(UITouch *)touch {
    CBTreeView *host = [self activeTree];
    if (!host) return NO;
    revision = host->revision;
    return YES;
}
- (BOOL)gestureRecognizerShouldBegin:(UIGestureRecognizer *)gesture {
    if (gesture != pan) return YES;
    CGPoint v = [pan velocityInView:pan.view.superview];
    return fabs(v.x) > fabs(v.y);
}
- (void)held:(UILongPressGestureRecognizer *)gesture {
    CBTreeView *host = [self activeTree];
    CBTreeNode *item = node;
    if (gesture.state == UIGestureRecognizerStateBegan && host && host->revision == revision)
        host->owner->send(Value::Object{{"kind", "longPress"}, {"event", int(item->event)}, {"revision", revision}});
}
- (void)swiped:(UIPanGestureRecognizer *)gesture {
    UIView *button = gesture.view;
    CGPoint delta = [gesture translationInView:button.superview];
    if (gesture.state == UIGestureRecognizerStateBegan || gesture.state == UIGestureRecognizerStateChanged) {
        CGFloat limit = button.bounds.size.width * 0.24;
        if (!UIAccessibilityIsReduceMotionEnabled())
            button.transform = CGAffineTransformMakeTranslation(MAX(-limit, MIN(limit, delta.x)), 0);
        return;
    }
    [UIView animateWithDuration:UIAccessibilityIsReduceMotionEnabled() ? 0 : 0.23 delay:0
        usingSpringWithDamping:0.78 initialSpringVelocity:0
        options:UIViewAnimationOptionBeginFromCurrentState | UIViewAnimationOptionAllowUserInteraction
        animations:^{ button.transform = CGAffineTransformIdentity; } completion:nil];
    CBTreeView *host = [self activeTree];
    CBTreeNode *item = node;
    if (gesture.state == UIGestureRecognizerStateEnded && host && revision == host->revision
        && fabs(delta.x) >= 44 && fabs(delta.x) > fabs(delta.y))
        host->owner->send(Value::Object{{"kind", "swipe"}, {"event", int(item->event)},
            {"value", delta.x < 0 ? "left" : "right"}, {"revision", revision}});
}
- (NSArray<UIDragItem *> *)dragInteraction:(UIDragInteraction *)interaction itemsForBeginningSession:(id<UIDragSession>)session {
    CBTreeView *host = [self activeTree];
    if (!host) return @[];
    CBTreeNode *item = node;
    CBLocalDrag *source = [CBLocalDrag new];
    source.host = host;
    source.revision = host->revision;
    source.source = item->event;
    UIDragItem *payload = [[UIDragItem alloc] initWithItemProvider:[NSItemProvider new]];
    payload.localObject = source;
    return @[payload];
}
- (BOOL)dragInteraction:(UIDragInteraction *)interaction sessionIsRestrictedToDraggingApplication:(id<UIDragSession>)session {
    return YES;
}
- (CBLocalDrag *)sourceFor:(id<UIDropSession>)session {
    CBTreeView *host = [self activeTree];
    CBTreeNode *item = node;
    CBLocalDrag *source = session.localDragSession.items.firstObject.localObject;
    if (!host || ![source isKindOfClass:CBLocalDrag.class] || source.host != host
        || source.revision != host->revision || source.source == item->event) return nil;
    return source;
}
- (BOOL)dropInteraction:(UIDropInteraction *)interaction canHandleSession:(id<UIDropSession>)session {
    return [self sourceFor:session] != nil;
}
- (UIDropProposal *)dropInteraction:(UIDropInteraction *)interaction sessionDidUpdate:(id<UIDropSession>)session {
    return [[UIDropProposal alloc] initWithDropOperation:[self sourceFor:session] ? UIDropOperationMove : UIDropOperationCancel];
}
- (void)dropInteraction:(UIDropInteraction *)interaction performDrop:(id<UIDropSession>)session {
    CBLocalDrag *source = [self sourceFor:session];
    CBTreeView *host = source.host;
    CBTreeNode *item = node;
    if (host) host->owner->send(Value::Object{{"kind", "drop"}, {"event", int(item->event)},
        {"source", int(source.source)}, {"revision", source.revision}});
}
@end
