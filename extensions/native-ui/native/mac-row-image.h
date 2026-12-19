#import <ImageIO/ImageIO.h>

// The table reuses the cell for different rows. A completion only invalidates
// the display. The delegate always supplies the current row's image.
@interface CBMacRowCell : NSTextFieldCell
@property(nonatomic, strong) NSImage *thumbnail;
@property(nonatomic) CGFloat radius;
@property(nonatomic) BOOL hasPicture;
@end

@implementation CBMacRowCell
- (void)drawInteriorWithFrame:(NSRect)frame inView:(NSView *)view {
    if (self.hasPicture) {
        CGFloat side = MIN(24, NSHeight(frame));
        NSRect box = NSMakeRect(NSMinX(frame) + 2, NSMidY(frame) - side / 2, side, side);
        if (self.thumbnail) {
            [NSGraphicsContext saveGraphicsState];
            CGFloat r = MIN(side / 2, self.radius);
            [[NSBezierPath bezierPathWithRoundedRect:box xRadius:r yRadius:r] addClip];
            NSSize size = self.thumbnail.size;
            CGFloat edge = MIN(size.width, size.height);
            NSRect crop = NSMakeRect((size.width - edge) / 2, (size.height - edge) / 2, edge, edge);
            [self.thumbnail drawInRect:box fromRect:crop operation:NSCompositingOperationSourceOver
                fraction:1 respectFlipped:YES hints:nil];
            [NSGraphicsContext restoreGraphicsState];
        }
        frame.origin.x += side + 8;
        frame.size.width = MAX(0, frame.size.width - side - 8);
    }
    [super drawInteriorWithFrame:frame inView:view];
}
@end

@interface CBMacThumbnails : NSObject {
    NSOperationQueue *queue;
    NSCache<NSString *, id> *cache;
    NSMutableSet<NSString *> *pending;
}
- (NSImage *)imageFor:(NSString *)name table:(NSTableView *)table;
@end

@implementation CBMacThumbnails
- (instancetype)init {
    if ((self = [super init])) {
        queue = [NSOperationQueue new];
        queue.maxConcurrentOperationCount = 1;
        queue.qualityOfService = NSQualityOfServiceUserInitiated;
        pending = [NSMutableSet set];
        cache = [NSCache new];
        cache.countLimit = 128;
        cache.totalCostLimit = 4 * 1024 * 1024;
    }
    return self;
}
- (void)dealloc { [queue cancelAllOperations]; }

- (NSImage *)imageFor:(NSString *)name table:(NSTableView *)table {
    id cached = [cache objectForKey:name];
    if (cached) return cached == NSNull.null ? nil : cached;
    if ([pending containsObject:name]) return nil;
    [pending addObject:name];
    __weak CBMacThumbnails *weak = self;
    __weak NSTableView *target = table;
    [queue addOperationWithBlock:^{
        @autoreleasepool {
            NSURL *root = [NSBundle.mainBundle.resourceURL URLByAppendingPathComponent:@"page" isDirectory:YES];
            NSURL *url = [root URLByAppendingPathComponent:name];
            CGImageSourceRef source = nullptr;
            if ([url.URLByResolvingSymlinksInPath.path hasPrefix:[root.URLByResolvingSymlinksInPath.path stringByAppendingString:@"/"]])
                source = CGImageSourceCreateWithURL((__bridge CFURLRef)url, nullptr);
            CGImageRef pixels = nullptr;
            if (source) {
                NSDictionary *options = @{
                    (__bridge NSString *)kCGImageSourceCreateThumbnailFromImageAlways: @YES,
                    (__bridge NSString *)kCGImageSourceCreateThumbnailWithTransform: @YES,
                    (__bridge NSString *)kCGImageSourceThumbnailMaxPixelSize: @96,
                    (__bridge NSString *)kCGImageSourceShouldCacheImmediately: @YES,
                };
                if (CGImageSourceGetCount(source) == 1)
                    pixels = CGImageSourceCreateThumbnailAtIndex(source, 0, (__bridge CFDictionaryRef)options);
                CFRelease(source);
            }
            dispatch_async(dispatch_get_main_queue(), ^{
                CBMacThumbnails *current = weak;
                if (current) {
                    [current->pending removeObject:name];
                    // Cache a missing immutable asset as well to avoid repeat I/O on every redraw.
                    id image = pixels ? [[NSImage alloc] initWithCGImage:pixels size:NSZeroSize] : (id)NSNull.null;
                    [current->cache setObject:image forKey:name
                        cost:pixels ? CGImageGetBytesPerRow(pixels) * CGImageGetHeight(pixels) : 1];
                    target.needsDisplay = YES;
                }
                if (pixels) CGImageRelease(pixels);
            });
        }
    }];
    return nil;
}
@end
