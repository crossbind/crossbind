#import <TargetConditionals.h>
#import <QuartzCore/CADisplayLink.h>
#if TARGET_OS_OSX
#import <Cocoa/Cocoa.h>
using BenchView = NSView;
#else
#import <UIKit/UIKit.h>
using BenchView = UIView;
#endif
#include "crossbind/extension.h"
#include <chrono>
#include <optional>

using namespace crossbind;
using InputClock = std::chrono::steady_clock;

static double milliseconds(InputClock::time_point from) {
    return std::chrono::duration<double, std::milli>(InputClock::now() - from).count();
}

// One private text editor in the benchmark's own window. Insertion uses the
// native editing path. No keyboard events or system-wide monitors are used.
#if TARGET_OS_OSX
@interface CBBenchEditor : NSTextView {
#else
@interface CBBenchEditor : UIView {
    UITextField *field;
    double selection;
    NSString *digit;
#endif
@public
#if !TARGET_OS_OSX
    BOOL typing;
    double requestedHz;
    CFTimeInterval lastTick;
    Value::Array cadence;
#endif
    uint64_t pageId;
    std::optional<Call> pending;
    int serial;
    NSString *expected;
    InputClock::time_point scheduled, start;
    double late, edit, first, answer;
    CADisplayLink *link;
    BOOL recordPaints;
    Value::Array paints, signals;
}
- (void)mount:(BenchView *)web;
- (BOOL)visibleForInput;
- (void)invalidateEditor;
- (void)fail:(const char *)reason;
- (void)begin:(Call)call;
@end

@implementation CBBenchEditor
// Observe main-thread callbacks on the same clock as the editor. The link
// retains its target, so invalidate on detachment, including cancellation.
- (BOOL)trackDraw {
#if TARGET_OS_OSX
    if (@available(macOS 14.0, *)) {
        link = [self displayLinkWithTarget:self selector:@selector(tick:)];
    } else return NO;
#else
    NSString *rate = NSProcessInfo.processInfo.environment[@"CROSSBIND_BENCH_HZ"];
    if (rate) {
        if (![rate isEqualToString:@"60"] && ![rate isEqualToString:@"120"]) return NO;
        requestedHz = rate.doubleValue;
        if (requestedHz > self.window.screen.maximumFramesPerSecond) return NO;
    }
    link = [CADisplayLink displayLinkWithTarget:self selector:@selector(tick:)];
    if (requestedHz) {
        if (@available(iOS 15.0, *)) {
            link.preferredFrameRateRange = CAFrameRateRangeMake(requestedHz, requestedHz, requestedHz);
        } else {
            [link invalidate];
            link = nil;
            return NO;
        }
    }
#endif
    [link addToRunLoop:NSRunLoop.mainRunLoop forMode:NSRunLoopCommonModes];
    return link != nil;
}
- (void)tick:(CADisplayLink *)sender {
    if (pending && edit >= 0) signals.emplace_back(milliseconds(start));
#if !TARGET_OS_OSX
    // Keep the scheduled input delay in the sample, never bridge separate edits.
    // The link reports its own timing, not a confirmation of panel presentation.
    if (pending && requestedHz) {
        double gap = lastTick ? (sender.timestamp - lastTick) * 1000 : 0;
        cadence.emplace_back(Value::Array{gap, (sender.targetTimestamp - sender.timestamp) * 1000});
        lastTick = sender.timestamp;
    }
#endif
}
#if TARGET_OS_OSX
- (void)viewDidMoveToWindow {
    [super viewDidMoveToWindow];
#else
- (void)didMoveToWindow {
    [super didMoveToWindow];
#endif
    if (!self.window) {
        [link invalidate];
        link = nil;
    }
}
#if TARGET_OS_OSX
- (void)mount:(NSView *)web {
    self.font = [NSFont systemFontOfSize:18];
    self.textContainerInset = NSMakeSize(16, 10);
    self.richText = NO;
    self.automaticSpellingCorrectionEnabled = NO;
    self.continuousSpellCheckingEnabled = NO;
    [web.superview addSubview:self positioned:NSWindowAbove relativeTo:web];
    [web.window makeFirstResponder:self];
}
- (BOOL)visibleForInput {
    return self.window.isVisible && (self.window.occlusionState & NSWindowOcclusionStateVisible)
        && !self.hiddenOrHasHiddenAncestor && !NSIsEmptyRect(self.visibleRect);
}
- (void)invalidateEditor { self.needsDisplay = YES; }
- (void)replaceInput { [self insertText:expected replacementRange:NSMakeRange(0, self.string.length)]; }
- (void)didChangeText {
    [super didChangeText];
    [self changed];
}
#else
- (void)mount:(UIView *)web {
    typing = [NSProcessInfo.processInfo.environment[@"CROSSBIND_BENCH_TYPING"] isEqualToString:@"1"];
    self.backgroundColor = UIColor.systemBackgroundColor;
    field = [[UITextField alloc] initWithFrame:CGRectInset(self.bounds, 14, 4)];
    field.autocorrectionType = UITextAutocorrectionTypeNo;
    field.spellCheckingType = UITextSpellCheckingTypeNo;
    [field addTarget:self action:@selector(changed) forControlEvents:UIControlEventEditingChanged];
    [self addSubview:field];
    [web.superview insertSubview:self aboveSubview:web];
    [field becomeFirstResponder];
}
- (BOOL)visibleForInput {
    return self.window && !self.window.hidden && !self.hidden && field.isFirstResponder
        && CGRectIntersectsRect([self convertRect:self.bounds toView:self.window], self.window.bounds);
}
- (NSString *)string { return field.text; }
- (void)invalidateEditor { [self setNeedsDisplay]; }
- (void)replaceInput {
    if (typing) {
        selection = 0;
        [field insertText:digit];
        return;
    }
    field.selectedTextRange = [field textRangeFromPosition:field.beginningOfDocument toPosition:field.endOfDocument];
    selection = milliseconds(start);
    [field insertText:expected];
}
#endif
- (void)fail:(const char *)reason {
    if (pending) pending->reject(reason);
    pending.reset();
}
- (void)begin:(Call)call {
    if (pending) return call.reject("Input already pending");
    if (![self visibleForInput]) return call.reject("Editor is occluded");
    const auto delay = call.options()["delay"].asNumber(0);
    if (!((delay >= 3 && delay <= 11) || (delay >= 27 && delay <= 35))) return call.reject("Invalid input delay");
    int next = ++serial;
    pending = call;
    edit = first = answer = -1;
    if (recordPaints) {
        paints.clear();
        signals.clear();
#if !TARGET_OS_OSX
        lastTick = 0;
        cadence.clear();
#endif
    }
    NSString *replacement = [NSString stringWithFormat:@"Crossbind  ·  %04d", next];
#if !TARGET_OS_OSX
    // Selecting all text can dominate the simulator's edit time. The
    // typing control appends a single digit and verifies the entire prefix.
    if (typing) {
        digit = [NSString stringWithFormat:@"%d", next % 10];
        replacement = [(expected ?: @"") stringByAppendingString:digit];
    }
#endif
    expected = replacement;
    __weak CBBenchEditor *weakEditor = self;
    call.onCancel([weakEditor, next] {
        onMainThread([weakEditor, next] {
            CBBenchEditor *editor = weakEditor;
            if (editor && editor->serial == next) [editor removeFromSuperview];
        });
    });
    // The input is scheduled on the main queue independently of the page's
    // callback producer. Vary its phase relative to the platform's drawing cycle.
    scheduled = InputClock::now() + std::chrono::milliseconds(int(delay));
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, int(delay) * NSEC_PER_MSEC), dispatch_get_main_queue(), ^{
        if (!pending || serial != next) return;
        if (![self visibleForInput]) return [self fail:"Editor hidden before input"];
        late = milliseconds(scheduled);
        start = InputClock::now();
        [self replaceInput];
        if (edit < 0) [self fail:"Native control did not deliver the edit"];
    });
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 3 * NSEC_PER_SEC), dispatch_get_main_queue(), ^{
        CBBenchEditor *editor = weakEditor;
        if (editor && editor->pending && editor->serial == next) [editor fail:"Input or display timeout"];
    });
}
- (void)changed {
    if (!pending) return;
    if (edit >= 0 || ![self.string isEqualToString:expected]) return [self fail:"Unexpected text change"];
    edit = milliseconds(start);
    [self invalidateEditor];
    pending->send(double(serial));
}
- (void)drawRect:(CGRect)rect {
    [super drawRect:rect];
    if (!pending || edit < 0) return;
    if (![self visibleForInput] || ![self.string isEqualToString:expected]) return [self fail:"Invalid editor draw"];
    // The colored strip is part of the invalidated region in both states.
    CGRect strip = CGRectMake(0, 0, 5, CGRectGetHeight(self.bounds));
    if (!CGRectIntersectsRect(rect, strip)) return;
#if TARGET_OS_OSX
    [(answer < 0 ? NSColor.systemOrangeColor : NSColor.systemGreenColor) setFill];
    NSRectFill(strip);
#else
    [(answer < 0 ? UIColor.systemOrangeColor : UIColor.systemGreenColor) setFill];
    UIRectFill(strip);
#endif
    double drawn = milliseconds(start);
    if (recordPaints) paints.emplace_back(drawn);
    if (first < 0) first = drawn;
    if (answer < 0) return;
    Value::Object sample{{"id", double(serial)}, {"late", late}, {"edit", edit},
        {"first", first}, {"answer", answer}, {"draw", drawn}};
    if (recordPaints) sample.emplace_back("paints", std::move(paints));
    if (link) sample.emplace_back("signals", std::move(signals));
#if !TARGET_OS_OSX
    sample.emplace_back("selection", selection);
    if (requestedHz) sample.emplace_back("cadence", std::move(cadence));
#endif
    pending->resolve(std::move(sample));
    pending.reset();
}
@end

void registerBenchInput(Registry &registry) {
    registry.function("benchprobe.input", [](Call call) {
        onMainThread([call] {
            auto host = windowOf(call.page().windowId());
            if (!host || host->page().id() != call.page().id()) return call.reject("Page closed");
            BenchView *web = (__bridge BenchView *)host->webView();
            CBBenchEditor *editor = nil;
            for (BenchView *child in web.superview.subviews) {
                if ([child isKindOfClass:CBBenchEditor.class]) editor = (CBBenchEditor *)child;
            }
            const auto action = call.options()["action"].asString("");
            if (action == "mount") {
                if (editor) return call.reject("Duplicate editor");
                editor = [[CBBenchEditor alloc] initWithFrame:CGRectMake(20, 96, 300, 48)];
                editor->pageId = call.page().id();
                [editor mount:web];
                editor->recordPaints = call.options()["trackDraw"].asBool(false);
                if (editor->recordPaints && call.options()["signals"].asBool(false) && ![editor trackDraw]) {
                    [editor removeFromSuperview];
                    return call.reject("Display link unavailable");
                }
                return call.resolve();
            }
            if (!editor || editor->pageId != call.page().id()) return call.reject("Missing editor");
            if (action == "state") return call.resolve(Value::Object{
                {"visible", bool([editor visibleForInput])},
#if !TARGET_OS_OSX
                {"requestedHz", editor->requestedHz},
                {"editMode", editor->typing ? "append" : "select"},
#endif
                {"key", bool(web.window.isKeyWindow)}, {"hz", double(web.window.screen.maximumFramesPerSecond)}});
            if (action == "start") return [editor begin:call];
            if (action == "ack") {
                if (!editor->pending || editor->edit < 0 || editor->answer >= 0 ||
                    call.options()["id"].asNumber() != editor->serial) return call.reject("Stale acknowledgement");
                editor->answer = milliseconds(editor->start);
                [editor invalidateEditor];
                return call.resolve();
            }
            if (action != "unmount") return call.reject("Invalid input action");
            [editor fail:"Editor removed"];
            [editor removeFromSuperview];
            call.resolve();
        });
    });
}
