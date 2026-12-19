#import <UIKit/UIKit.h>
#import <WebKit/WebKit.h>
#include <mach/mach.h>
#include <sys/resource.h>

#include "crossbind/extension.h"

// Host process only. Keep the kernel energy counter in its original units.
static crossbind::Value resources() {
    using namespace crossbind;
    Value::Object data{{"thermal", int(NSProcessInfo.processInfo.thermalState)}};
    struct rusage usage{};
    if (getrusage(RUSAGE_SELF, &usage) == 0) {
        auto ms = [](timeval t) { return t.tv_sec * 1000. + t.tv_usec / 1000.; };
        data.emplace_back("cpuMs", ms(usage.ru_utime) + ms(usage.ru_stime));
    }
    task_vm_info_data_t vm{};
    mach_msg_type_number_t count = TASK_VM_INFO_COUNT;
    if (task_info(mach_task_self(), TASK_VM_INFO, reinterpret_cast<task_info_t>(&vm), &count) == KERN_SUCCESS
            && count >= TASK_VM_INFO_REV1_COUNT) {
        data.emplace_back("footprint", double(vm.phys_footprint));
        if (count >= TASK_VM_INFO_REV3_COUNT) data.emplace_back("peak", double(vm.ledger_phys_footprint_peak));
    }
#if defined(__arm64__)
    task_power_info_v2_data_t power{};
    count = TASK_POWER_INFO_V2_COUNT;
    if (task_info(mach_task_self(), TASK_POWER_INFO_V2, reinterpret_cast<task_info_t>(&power), &count) == KERN_SUCCESS
            && count >= TASK_POWER_INFO_V2_COUNT_OLD) {
        data.emplace_back("energy", double(power.task_energy));
        data.emplace_back("wakeups", double(power.cpu_energy.task_interrupt_wakeups));
    }
#endif
    return data;
}

static bool hasPicture(UIView *view) {
    if ([view isKindOfClass:UIImageView.class] && [view.accessibilityIdentifier isEqualToString:@"image"])
        return ((UIImageView *)view).image != nil;
    for (UIView *child in view.subviews) if (hasPicture(child)) return true;
    return false;
}

static UITableView *profileTable(WKWebView *web) {
    for (UIView *child in web.superview.subviews) {
        if ([child isKindOfClass:UITableView.class] && [child.accessibilityIdentifier isEqualToString:@"Profile records"])
            return (UITableView *)child;
    }
    return nil;
}

static bool picturesReady(UITableView *table) {
    NSArray<UITableViewCell *> *cells = table.visibleCells;
    if (!cells.count) return false;
    for (UITableViewCell *cell in cells) if (!hasPicture(cell.contentView)) return false;
    return true;
}

// Record display-link cadence on the app's main thread independently of WebKit's page clock.
@interface CBJobFrames : NSObject {
@public
    crossbind::Value::Array gaps;
    uint64_t page;
    CFTimeInterval last;
    CFTimeInterval origin;
    CGFloat initial;
    bool reverse;
    bool paged;
    NSInteger base;
    crossbind::Value::Array bases, counts, missing;
    crossbind::Value::Array times, offsets, presented;
}
@property(nonatomic, strong) CADisplayLink *link;
@property(nonatomic, weak) UIScrollView *scroll;
@end

@implementation CBJobFrames
- (void)tick:(CADisplayLink *)link {
    if (last) gaps.emplace_back((link.timestamp - last) * 1000);
    last = link.timestamp;
    UIScrollView *view = self.scroll;
    if (view) {
        if (!origin) origin = last;
        const double elapsed = last - origin;
        // Sample the previous update before advancing either platform's scroll view.
        if (elapsed <= (paged ? 4.35 : reverse ? 2.35 : 1.35)) {
            if (paged && [view isKindOfClass:UITableView.class]) {
                // Table coordinates shift by 150 rows on eviction. Recover the global
                // origin from the visible record IDs without touching the data source.
                UITableView *table = (UITableView *)view;
                NSInteger start = -1;
                int absent = 0;
                for (UITableViewCell *cell in table.visibleCells) {
                    NSString *key = cell.accessibilityIdentifier;
                    NSIndexPath *path = [table indexPathForCell:cell];
                    if (!path || ![key hasPrefix:@"record-"]) { start = -1; break; }
                    NSInteger candidate = [key substringFromIndex:7].integerValue - path.row;
                    if (start != -1 && start != candidate) { start = -1; break; }
                    start = candidate;
                    if (!hasPicture(cell.contentView)) ++absent;
                }
                if (start >= 0) base = start;
                bases.emplace_back(double(start));
                counts.emplace_back(double([table numberOfRowsInSection:0]));
                missing.emplace_back(absent);
            }
            CGFloat shift = base * 58 - initial;
            times.emplace_back(elapsed * 1000);
            offsets.emplace_back(view.contentOffset.y + shift);
            CALayer *shown = view.layer.presentationLayer;
            if (shown) presented.emplace_back(shown.bounds.origin.y + shift);
            else presented.emplace_back();
        }
        const double progress = MAX(0., elapsed - 0.15);
        double y = 1740 * MIN(1., progress);
        if (paged) {
            constexpr double rows[] = {0, 160, 80, 260, 130, 410, 175};
            const double phase = MIN(6., progress * 1.5);
            const int i = MIN(5, int(phase));
            y = (rows[i] + (rows[i + 1] - rows[i]) * (phase - i) - base) * 58;
        } else if (reverse) {
            // Six equal time segments. Stay inside the initial page of 150 records.
            constexpr double stops[] = {0, 1740, 580, 2320, 1160, 2900, 1740};
            const double phase = MIN(6., progress * 3);
            const int i = MIN(5, int(phase));
            y = stops[i] + (stops[i + 1] - stops[i]) * (phase - i);
        }
        [view setContentOffset:CGPointMake(0, initial + y) animated:NO];
    }
    if (gaps.size() >= 600) [link invalidate];
}
@end

void installJobFrames(crossbind::Registry &registry) {
    static CBJobFrames *frames;
    registry.function("jobprobe.resources", [](crossbind::Call call) { call.resolve(resources()); });
    registry.function("jobprobe.imagesReady", [](crossbind::Call call) {
        crossbind::onMainThread([call] {
            auto host = crossbind::windowOf(call.page().windowId());
            if (!host || host->page().id() != call.page().id()) return call.reject("Page closed");
            call.resolve(picturesReady(profileTable((__bridge WKWebView *)host->webView())));
        });
    });
    registry.function("jobprobe.startFrames", [](crossbind::Call call) {
        crossbind::onMainThread([call] {
            auto host = crossbind::windowOf(call.page().windowId());
            if (!host || host->page().id() != call.page().id()) return call.reject("Page closed");
            UIWindow *window = (__bridge UIWindow *)host->native();
            const int maximum = static_cast<int>(window.windowScene.screen.maximumFramesPerSecond);
            UIScrollView *scroll = nil;
            const auto &kind = call.options()["scroll"];
            const bool reverse = call.options()["reverse"].asBool(false);
            if (kind.isString()) {
                WKWebView *web = (__bridge WKWebView *)host->webView();
                if (kind.asString() == "web") scroll = web.scrollView;
                if (kind.asString() == "table") {
                    UITableView *table = profileTable(web);
                    if (table.rowHeight != 58) return call.reject("Unexpected row height");
                    if (reverse && !picturesReady(table)) return call.reject("Missing row image");
                    scroll = table;
                }
                if (!scroll || !scroll.window || scroll.contentSize.height < scroll.bounds.size.height + (reverse ? 2900 : 1740))
                    return call.reject("Scroll target unavailable");
            }
            const bool enabled = [[NSBundle.mainBundle objectForInfoDictionaryKey:@"CADisableMinimumFrameDurationOnPhone"] boolValue];
            int requested = 0;
            [frames.link invalidate];
            frames = [CBJobFrames new];
            frames->page = call.page().id();
            frames->reverse = reverse;
            frames->paged = call.options()["paged"].asBool(false);
            frames.scroll = scroll;
            if (scroll) frames->initial = scroll.contentOffset.y;
            frames.link = [CADisplayLink displayLinkWithTarget:frames selector:@selector(tick:)];
            if (@available(iOS 15.0, *)) {
                if (enabled && maximum >= 120) {
                    requested = 120;
                    frames.link.preferredFrameRateRange = CAFrameRateRangeMake(80, 120, 120);
                }
            }
            [frames.link addToRunLoop:NSRunLoop.mainRunLoop forMode:NSRunLoopCommonModes];
            call.resolve(crossbind::Value::Object{
                {"maximum", maximum}, {"requested", requested}, {"enabled", enabled},
                {"height", double(scroll.bounds.size.height)}, {"width", double(scroll.bounds.size.width)},
                {"lowPower", bool(NSProcessInfo.processInfo.lowPowerModeEnabled)},
            });
        });
    });
    registry.function("jobprobe.endFrames", [](crossbind::Call call) {
        crossbind::onMainThread([call] {
            if (!frames || frames->page != call.page().id()) return call.reject("No display link");
            [frames.link invalidate];
            if (!frames->times.empty()) {
                crossbind::Value::Object trace{
                    {"times", std::move(frames->times)}, {"offsets", std::move(frames->offsets)},
                    {"presented", std::move(frames->presented)},
                };
                if (!frames->bases.empty()) {
                    trace.emplace_back("bases", std::move(frames->bases));
                    trace.emplace_back("counts", std::move(frames->counts));
                    trace.emplace_back("missing", std::move(frames->missing));
                }
                frames = nil;
                return call.resolve(std::move(trace));
            }
            auto gaps = std::move(frames->gaps);
            frames = nil;
            call.resolve(std::move(gaps));
        });
    });
    registry.onPage([](const crossbind::Page &page) {
        crossbind::onMainThread([id = page.id()] {
            if (frames && frames->page != id) {
                [frames.link invalidate];
                frames = nil;
            }
        });
    });
}
