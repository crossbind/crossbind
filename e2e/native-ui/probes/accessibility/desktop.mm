#import <Cocoa/Cocoa.h>
#import <QuartzCore/QuartzCore.h>
#include "crossbind/extension.h"
#include <chrono>

// Test-only access to the same table update without a JS hop per edit.
// Keep the production data source, row storage, selection and invalidation.
@protocol CBProbeTableUpdates
- (BOOL)apply:(const crossbind::Value &)options initial:(BOOL)initial;
@end

using Timer = std::chrono::steady_clock;
static double elapsed(Timer::time_point since) {
    return std::chrono::duration<double, std::milli>(Timer::now() - since).count();
}

static void nativeRows(NSTableView *table, crossbind::Call call) {
    using crossbind::Value;
    if (![table.dataSource respondsToSelector:@selector(apply:initial:)] || table.numberOfRows != 32)
        return call.reject("Expected AppKit list");
    id<CBProbeTableUpdates> source = (id<CBProbeTableUpdates>)table.dataSource;
    double update = 0, draw = 0;
    for (int step = 0; step < 24; ++step) {
        @autoreleasepool {
            auto start = Timer::now();
            Value::Array patches;
            for (int i = 0; i < 8; ++i)
                patches.emplace_back(Value::Object{{"id", std::to_string(i)}, {"index", double(i)},
                    {"title", "Updated " + std::to_string(80000 + step * 8 + i)}});
            Value opts = Value::Object{{"action", "rows"}, {"revision", 0.0}, {"rows", std::move(patches)}};
            if (![source apply:opts initial:NO]) return call.reject("Native patch failed");
            update += elapsed(start);
            auto applied = Timer::now();
            [table layoutSubtreeIfNeeded];
            [table displayIfNeeded];
            draw += elapsed(applied);
            if (table.selectedRow != 1) return call.reject("Lost selection");
            for (int i = 0; i < 8; ++i) {
                NSString *expected = [NSString stringWithFormat:@"Updated %d   Detail %d", 80000 + step * 8 + i, i];
                if (![[table preparedCellAtColumn:0 row:i].stringValue isEqualToString:expected])
                    return call.reject("Wrong AppKit cell");
            }
        }
    }
    call.resolve(Value::Object{{"update", update / 24}, {"draw", draw / 24}, {"total", (update + draw) / 24}});
}


static void inspect(NSView *view, NSMutableArray *fields, NSMutableArray *tables, NSMutableArray *covers) {
    if ([view isKindOfClass:NSTextField.class] && [view.accessibilityLabel isEqualToString:@"Bench cover"])
        [covers addObject:view];
    if ([view isKindOfClass:NSTextField.class] && ([view.accessibilityLabel isEqualToString:@"Bench input"] || [view.accessibilityLabel isEqualToString:@"Record name"]))
        [fields addObject:view];
    if ([view isKindOfClass:NSTableView.class] && ([view.accessibilityLabel isEqualToString:@"Bench rows"] || [view.accessibilityLabel isEqualToString:@"Directory entries"]))
        [tables addObject:view];
    for (NSView *child in view.subviews) inspect(child, fields, tables, covers);
}

static void adapterControls(NSView *view, NSMutableDictionary *labels, NSMutableArray *buttons) {
    if ([view isKindOfClass:NSTextField.class]) labels[((NSTextField *)view).stringValue] = view;
    if ([view isKindOfClass:NSButton.class] && [((NSButton *)view).title isEqualToString:@"Reverse"])
        [buttons addObject:view];
    for (NSView *child in view.subviews) adapterControls(child, labels, buttons);
}

static void inspectAdapter(NSView *page, const std::string &action, crossbind::Call call) {
    static __weak NSButton *tracked;
    static __weak NSView *item;
    NSMutableDictionary *labels = [NSMutableDictionary dictionary];
    NSMutableArray *buttons = [NSMutableArray array];
    for (NSView *child in page.superview.subviews) if (child != page) adapterControls(child, labels, buttons);
    NSButton *button = buttons.firstObject;
    NSView *first = labels[@"First"], *last = labels[@"Last"];
    if (action == "adapterTrack") {
        tracked = button;
        item = first;
    }
    if (action == "adapterPress") [button performClick:nil];
    call.resolve(crossbind::Value::Object{{"buttons", int(buttons.count)}, {"initial", labels[@"Initial"] != nil},
        {"updated", labels[@"Updated"] != nil}, {"same", button && tracked == button && first && item == first},
        {"ordered", first && last && NSMinY(first.frame) < NSMinY(last.frame)},
        {"reversed", first && last && NSMinY(last.frame) < NSMinY(first.frame)},
        {"alive", tracked != nil || item != nil}});
}

static void treeControls(NSView *view, NSMutableDictionary *controls) {
    if ([view.accessibilityLabel hasPrefix:@"Tree "]) controls[view.accessibilityLabel] = view;
    for (NSView *child in view.subviews) treeControls(child, controls);
}

// Exercise a desktop-only editor in the fixture before extending the shared
// TextInput contract. Anchor it to the actual mounted button in this page.
static void checkPopover(NSButton *button, crossbind::Call call) {
    NSWindow *window = button.window;
    if (!window) return call.reject("Missing popover anchor");
    NSResponder *previous = window.firstResponder;
    NSPopover *popover = [NSPopover new];
    popover.animates = NO;
    popover.behavior = NSPopoverBehaviorApplicationDefined;
    NSScrollView *scroll = [[NSScrollView alloc] initWithFrame:NSMakeRect(0, 0, 256, 130)];
    NSTextView *editor = [[NSTextView alloc] initWithFrame:scroll.bounds];
    editor.richText = NO;
    editor.allowsUndo = YES;
    editor.accessibilityLabel = @"Notes";
    scroll.documentView = editor;
    popover.contentViewController = [NSViewController new];
    popover.contentViewController.view = scroll;
    popover.contentSize = scroll.frame.size;
    @try {
        [popover showRelativeToRect:button.bounds ofView:button preferredEdge:NSMaxYEdge];
        if (!popover.shown || !editor.window || ![editor.window makeFirstResponder:editor] ||
            editor.window.firstResponder != editor) return call.reject("Popover edit focus failed");
        [editor insertText:@"İzmir" replacementRange:editor.selectedRange];
        [editor insertNewline:nil];
        [editor insertText:@"Plan 🧩" replacementRange:editor.selectedRange];
        if (![editor.string isEqual:@"İzmir\nPlan 🧩"]) return call.reject("Multiline input failed");
        [editor setSelectedRange:[editor.string rangeOfString:@"Plan"]];
        [editor setMarkedText:@"予定" selectedRange:NSMakeRange(2, 0) replacementRange:editor.selectedRange];
        if (!editor.hasMarkedText) return call.reject("Missing IME composition");
        [editor unmarkText];
        if (![editor.string isEqual:@"İzmir\n予定 🧩"] || editor.hasMarkedText)
            return call.reject("Multiline composition failed");
    } @finally {
        [popover close];
        [window makeFirstResponder:previous];
    }
    if (popover.shown || window.firstResponder != previous) return call.reject("Popover focus not restored");
    call.resolve();
}

static void inspectTree(NSView *page, const std::string &action, crossbind::Call call) {
    static __weak NSTextField *tracked;
    static __weak NSView *trackedRoot;
    static NSHashTable<NSTextField *> *pending = [NSHashTable weakObjectsHashTable];
    NSMutableDictionary *controls = [NSMutableDictionary dictionary];
    for (NSView *child in page.superview.subviews) if (child != page) treeControls(child, controls);
    NSTextField *field = controls[@"Tree input"], *heading = controls[@"Tree heading"];
    NSButton *button = controls[@"Tree add"];
    NSView *root = field;
    while (root && ![root isKindOfClass:NSClassFromString(@"CBMacTree")]) root = root.superview;
    if (field && !root) return call.reject("Missing AppKit tree root");
    static __weak NSScreen *origin;
    static NSRect savedFrame;
    if (action == "treeMove") {
        NSWindow *window = page.window;
        origin = window.screen;
        savedFrame = window.frame;
        for (NSScreen *screen in NSScreen.screens) if (screen != origin) {
            NSRect bounds = screen.visibleFrame;
            NSRect next = NSMakeRect(NSMinX(bounds), NSMinY(bounds),
                MIN(NSWidth(bounds), NSWidth(savedFrame)), MIN(NSHeight(bounds), NSHeight(savedFrame)));
            [window setFrame:next display:YES animate:NO];
            return call.resolve();
        }
        return call.reject("No second desktop");
    }
    if (action == "treeRestore") {
        [page.window setFrame:savedFrame display:YES animate:NO];
        return call.resolve();
    }
    if (action == "treeDark") root.appearance = [NSAppearance appearanceNamed:NSAppearanceNameDarkAqua];
    if (action == "treeLight") root.appearance = [NSAppearance appearanceNamed:NSAppearanceNameAqua];
    if (action == "treeContrast")
        root.appearance = [NSAppearance appearanceNamed:NSAppearanceNameAccessibilityHighContrastDarkAqua];
    if (action == "treeRTL") root.userInterfaceLayoutDirection = NSUserInterfaceLayoutDirectionRightToLeft;
    if (action == "treeLTR") root.userInterfaceLayoutDirection = NSUserInterfaceLayoutDirectionLeftToRight;
    NSColor *color = [heading.textColor colorUsingColorSpace:NSColorSpace.sRGBColorSpace];
    if (action == "treeType" && field) {
        tracked = field;
        trackedRoot = root;
        [pending addObject:field];
        [field.window makeFirstResponder:field];
        NSTextView *editor = (NSTextView *)field.currentEditor;
        [editor selectAll:nil];
        [editor insertText:@"Edit 🧩" replacementRange:editor.selectedRange];
        editor.selectedRange = NSMakeRange(2, 0);
    }
    if (action == "treePress") [button performClick:nil];
    if (action == "treePopover") return checkPopover(button, call);
    if (action == "treeAccessibilityPress") {
        id target = NSAccessibilityUnignoredDescendant(button);
        if (!button.enabled || ![target isAccessibilityElement] || ![[target accessibilityRole] isEqual:NSAccessibilityButtonRole])
            return call.reject([NSString stringWithFormat:@"AX %@ enabled %d element %d role %@ actions %@",
                NSStringFromClass([target class]), button.enabled, [target isAccessibilityElement],
                [target accessibilityRole], [target accessibilityActionNames]].UTF8String);
        // Route AXPress via the control's advertised actions. The host page
        // checks that its JS handler runs exactly once.
        if (![[target accessibilityActionNames] containsObject:NSAccessibilityPressAction])
            return call.reject("No AXPress action");
        [target accessibilityPerformAction:NSAccessibilityPressAction];
    }
    if (action == "treeContext") {
        NSButton *context = controls[@"Tree context"];
        if (!context.menu.numberOfItems) return call.reject("Missing context menu");
        [context.menu performActionForItemAtIndex:0];
    }
    if (action == "treeRefresh") {
        [page.window makeKeyWindow];
        // In a locked session the app cannot take keyboard focus. Exercise the
        // menu extension's window observer, and tell the runner how it ran.
        const bool syntheticFocus = !page.window.keyWindow;
        if (syntheticFocus) [NSNotificationCenter.defaultCenter
            postNotificationName:NSWindowDidBecomeKeyNotification object:page.window];
        NSMenu *commands = [NSApp.mainMenu itemWithTitle:@"View"].submenu;
        NSMenuItem *refresh = [commands itemWithTitle:@"Refresh results"];
        if (!refresh) return call.reject(page.window.keyWindow ? "Missing refresh command" : "Window cannot become key");
        if (![refresh.keyEquivalent isEqual:@"r"] || refresh.keyEquivalentModifierMask != NSEventModifierFlagCommand)
            return call.reject("Wrong refresh accelerator");
        NSEvent *key = [NSEvent keyEventWithType:NSEventTypeKeyDown location:NSZeroPoint
            modifierFlags:NSEventModifierFlagCommand timestamp:NSProcessInfo.processInfo.systemUptime
            windowNumber:page.window.windowNumber context:nil characters:@"r"
            charactersIgnoringModifiers:@"r" isARepeat:NO keyCode:15];
        // Exercise the application event path with the field editor active. The
        // JS side verifies exactly one refresh and the resulting tree update.
        if (syntheticFocus) {
            if (![commands performKeyEquivalent:key]) return call.reject("No refresh shortcut");
        } else {
            if (![page.window makeFirstResponder:field] || !field.currentEditor)
                return call.reject("No active field editor for refresh");
            [NSApp sendEvent:key];
        }
        return call.resolve(crossbind::Value::Object{{"syntheticFocus", syntheticFocus}});
    }
    NSImageView *tile = controls[@"Tree image"];
    NSBitmapImageRep *bitmap = (NSBitmapImageRep *)tile.image.representations.firstObject;
    NSInteger image = -1;
    if ([bitmap isKindOfClass:NSBitmapImageRep.class] && bitmap.pixelsWide == 192 && bitmap.pixelsHigh == 192
        && NSWidth(tile.frame) == 48 && NSHeight(tile.frame) == 48 && tile.layer.cornerRadius == 6) {
        NSUInteger pixel[4]{};
        [bitmap getPixel:pixel atX:0 y:0];
        image = pixel[0];
    }
    NSColor *back = heading.layer.backgroundColor
        ? [[NSColor colorWithCGColor:heading.layer.backgroundColor] colorUsingColorSpace:NSColorSpace.sRGBColorSpace] : nil;
    NSView *search = controls[@"Tree search"];
    NSScrollView *scroll = search.enclosingScrollView;
    call.resolve(crossbind::Value::Object{
        {"count", double(controls.count)}, {"same", tracked && tracked == field}, {"alive", tracked != nil},
        {"firstResponder", NSStringFromClass(page.window.firstResponder.class).UTF8String ?: ""},
        {"pageFocused", [page.window.firstResponder isKindOfClass:NSView.class] &&
                        [(NSView *)page.window.firstResponder isDescendantOf:page]},
        {"pending", double(pending.allObjects.count)}, {"rootAlive", trackedRoot != nil}, {"attached", tracked.window != nil},
        {"active", tracked.currentEditor != nil || tracked.delegate != nil || tracked.enabled == YES ||
                   tracked.editable == YES || tracked.selectable == YES},
        {"hasText", tracked.stringValue.length != 0},
        {"focus", field.currentEditor != nil}, {"selection", double(field.currentEditor.selectedRange.location)},
        {"input", field.stringValue.UTF8String ?: ""}, {"text", heading.stringValue.UTF8String ?: ""},
        {"enabled", button.enabled == YES}, {"hint", field.accessibilityHelp.UTF8String ?: ""},
        {"image", int(image)},
        {"rgb", double((lround(color.redComponent * 255) << 16) | (lround(color.greenComponent * 255) << 8) |
                       lround(color.blueComponent * 255))},
        {"background", double((lround(back.redComponent * 255) << 16) | (lround(back.greenComponent * 255) << 8) |
                       lround(back.blueComponent * 255))},
        {"opaque", back && back.alphaComponent == 1 && color.alphaComponent == 1},
        {"animated", [field.layer animationForKey:@"position"] != nil || [button.layer animationForKey:@"position"] != nil},
        {"effective", root.effectiveAppearance.name.UTF8String ?: ""},
        {"motionReduced", NSWorkspace.sharedWorkspace.accessibilityDisplayShouldReduceMotion == YES},
        {"voiceOver", NSWorkspace.sharedWorkspace.voiceOverEnabled == YES},
        {"moved", origin && page.window.screen && page.window.screen != origin},
        {"scale", double(page.window.backingScaleFactor)},
        {"scaleMatches", page.window.screen && page.window.screen.backingScaleFactor == page.window.backingScaleFactor},
        {"fieldRole", [NSAccessibilityUnignoredDescendant(field) accessibilityRole].UTF8String ?: ""},
        {"buttonRole", [NSAccessibilityUnignoredDescendant(button) accessibilityRole].UTF8String ?: ""},
        {"displayCount", double(NSScreen.screens.count)},
        {"increaseContrast", NSWorkspace.sharedWorkspace.accessibilityDisplayShouldIncreaseContrast == YES},
        {"contrast", [root.effectiveAppearance.name isEqual:NSAppearanceNameAccessibilityHighContrastDarkAqua] == YES},
        {"rtl", root.userInterfaceLayoutDirection == NSUserInterfaceLayoutDirectionRightToLeft},
        {"size", heading.font.pointSize}, {"width", NSWidth(field.frame)},
        {"before", NSMinX(field.frame) < NSMinX(button.frame)},
        {"scrolling", scroll && NSHeight(scroll.documentView.frame) > NSHeight(scroll.bounds)},
    });
}

static void taskViews(NSView *view, NSMutableDictionary *controls) {
    if (view.hidden) return;
    if ([view isKindOfClass:NSButton.class] && [(NSButton *)view title].length)
        controls[[(NSButton *)view title]] = view;
    if ([view isKindOfClass:NSTextField.class] && [(NSTextField *)view stringValue].length)
        controls[[(NSTextField *)view stringValue]] = view;
    if (view.accessibilityLabel.length) controls[view.accessibilityLabel] = view;
    // The search field owns a magnifier button with the same accessible label.
    if ([view isKindOfClass:NSSearchField.class]) return;
    for (NSView *child in view.subviews) taskViews(child, controls);
}

static void inspectSheet(NSView *page, const std::string &action, crossbind::Call call) {
    // A closed NSPanel can outlive its content on macOS 26. Check the content
    // on every dismissal and catch windows accumulating across presentations.
    static __weak NSView *content;
    static NSHashTable<NSWindow *> *panels = [NSHashTable weakObjectsHashTable];
    NSWindow *panel = page.window.attachedSheet;
    if (panel) {
        content = panel.contentView;
        [panels addObject:panel];
    }
    NSMutableDictionary *controls = [NSMutableDictionary dictionary];
    if (panel) taskViews(panel.contentView, controls);
    NSTextField *name = controls[@"Folder name"], *alias = controls[@"Alias"], *message = controls[@"Validation"];
    NSTableView *table = controls[@"Choices"];
    BOOL edited = NO;
    NSButton *submit = controls[@"Save"];
    if (action == "sheet:filter" || action == "sheet:taken" || action == "sheet:edit") {
        NSTextField *input = action == "sheet:filter" ? controls[@"Search"] : name;
        if (![input isKindOfClass:NSTextField.class])
            return call.reject("Expected text input, got " + std::string(NSStringFromClass(input.class).UTF8String ?: "none"));
        [panel makeFirstResponder:input];
        [input selectText:nil];
        NSTextView *editor = (NSTextView *)input.currentEditor;
        edited = editor != nil;
        [editor selectAll:nil];
        NSString *text = action == "sheet:filter" ? @"10000" : action == "sheet:taken" ? @"Taken" : @"Folder 🧩";
        [editor insertText:text replacementRange:editor.selectedRange];
    }
    if (action == "sheet:toggle") [(NSButton *)controls[@"Shared"] performClick:nil];
    if (action == "sheet:save") [submit performClick:nil];
    if (action == "sheet:choose") [(NSButton *)controls[@"Choose"] performClick:nil];
    if (action == "sheet:cancel") [panel cancelOperation:nil];
    NSArray<NSWindow *> *remaining = panels.allObjects;
    NSWindow *last = remaining.firstObject;
    bool alive = content || remaining.count > 1 || last.isVisible || last.sheetParent || last.title.length;
    call.resolve(crossbind::Value::Object{
        {"open", panel != nil}, {"alive", alive}, {"rows", int(table.numberOfRows)},
        {"contentAlive", content != nil}, {"panels", int(remaining.count)},
        {"visible", bool(panel.isVisible)}, {"key", bool(panel.isKeyWindow)}, {"edited", bool(edited)},
        {"responder", NSStringFromClass(panel.firstResponder.class).UTF8String ?: ""}, {"search", controls[@"Search"] != nil},
        {"enabled", submit.enabled == YES}, {"input", name != nil}, {"aliasHidden", alias == nil || alias.hidden == YES},
        {"alias", alias.stringValue.UTF8String ?: ""}, {"message", message.stringValue.UTF8String ?: ""},
    });
}

static void inspectTasks(NSView *page, const std::string &action, crossbind::Call call) {
    NSMutableDictionary *controls = [NSMutableDictionary dictionary];
    for (NSView *child in page.superview.subviews) if (child != page) taskViews(child, controls);
    NSTableView *table = controls[@"Task list"];
    NSTextField *field = controls[@"Task title"];
    if (action == "tasks:new") [(NSButton *)controls[@"+ New task"] performClick:nil];
    if (action == "tasks:save") [(NSButton *)controls[@"Save task"] performClick:nil];
    if (action == "tasks:delete") [(NSButton *)controls[@"Delete task"] performClick:nil];
    if (action == "tasks:confirm") [(NSButton *)controls[@"Confirm deletion"] performClick:nil];
    if (action == "tasks:open" && table.numberOfRows)
        [table selectRowIndexes:[NSIndexSet indexSetWithIndex:0] byExtendingSelection:NO];
    if (action == "tasks:sort") {
        NSPopUpButton *sort = controls[@"Sort"];
        [sort selectItemWithTitle:@"Priority"];
        [sort sendAction:sort.action to:sort.target];
    }
    if (action == "tasks:done") [(NSButton *)controls[@"Done"] performClick:nil];
    if (action == "tasks:all") [(NSButton *)controls[@"All"] performClick:nil];
    if (action == "tasks:write" || action == "tasks:rename" || action == "tasks:find") {
        NSTextField *target = action == "tasks:find" ? controls[@"Find tasks"] : field;
        [target.window makeFirstResponder:target];
        NSTextView *editor = (NSTextView *)target.currentEditor;
        [editor selectAll:nil];
        [editor insertText:action == "tasks:write" ? @"Desktop plan" : @"Plan 🧩" replacementRange:editor.selectedRange];
    }
    NSString *first = table.numberOfRows ? [table.dataSource tableView:table
        objectValueForTableColumn:table.tableColumns.firstObject row:0] : @"";
    call.resolve(crossbind::Value::Object{
        {"board", table != nil}, {"rows", double(table.numberOfRows)}, {"first", first.UTF8String ?: ""},
        {"editor", field != nil}, {"title", field.stringValue.UTF8String ?: ""},
        {"valid", [(NSButton *)controls[@"Save task"] isEnabled] == YES},
        {"all", [(NSButton *)controls[@"All"] state] == NSControlStateValueOn},
        {"done", [(NSButton *)controls[@"Done"] state] == NSControlStateValueOn},
        {"confirm", controls[@"Confirm deletion"] != nil}, {"sorted", controls[@"Sort by priority"] != nil},
        {"height", NSHeight(table.enclosingScrollView.bounds)}, {"fieldWidth", NSWidth(field.frame)},
    });
}

// Test-only. Inspect AppKit objects in this page, without system accessibility permissions.
void crossbind_extension_a11yprobe(crossbind::Registry &registry) {
    registry.function("a11yprobe.toolbar", [](crossbind::Call call) {
        crossbind::onMainThread([call] {
            auto host = crossbind::windowOf(call.page().windowId());
            if (!host || host->page().id() != call.page().id()) return call.reject("Page closed");
            NSView *page = (__bridge NSView *)host->webView();
            NSView *parent = page.superview;
            if (!parent) return call.reject("No AppKit parent");
            [parent layoutSubtreeIfNeeded];
            NSMutableDictionary *controls = [NSMutableDictionary dictionary];
            for (NSView *child in parent.subviews) if (child != page) taskViews(child, controls);
            NSButton *tab = controls[@"Saved"], *action = controls[@"Edit"];
            if (!tab && !action && NSEqualRects(page.frame, parent.bounds)) return call.resolve("absent");
            if (![tab isKindOfClass:NSButton.class] || ![action isKindOfClass:NSButton.class]) return call.resolve("pending");
            for (NSButton *button in @[tab, action]) {
                NSRect frame = [button convertRect:button.bounds toView:parent];
                if (NSIsEmptyRect(frame) || NSMaxX(frame) > NSMinX(page.frame)) return call.resolve("pending");
            }
            if (call.options()["click"].asBool(false)) {
                [tab performClick:nil];
                [action performClick:nil];
            }
            call.resolve("mapped");
        });
    });
    registry.function("a11yprobe.desktop", [](crossbind::Call call) {
        crossbind::onMainThread([call] {
            auto host = crossbind::windowOf(call.page().windowId());
            if (!host || host->page().id() != call.page().id()) return call.reject("Page closed");
            NSView *page = (__bridge NSView *)host->webView();
            static NSHashTable *pastFields = [NSHashTable weakObjectsHashTable];
            static __weak NSView *childAnchor;
            static __weak NSTextField *childField;
            static __weak NSTableView *childTable;
            NSMutableArray *fields = [NSMutableArray array], *tables = [NSMutableArray array], *covers = [NSMutableArray array];
            for (NSView *child in page.superview.subviews) if (child != page) inspect(child, fields, tables, covers);
            NSTextField *field = fields.firstObject;
            NSTextField *cover = covers.firstObject;
            NSTableView *table = tables.firstObject;
            NSRect frame = [field convertRect:field.bounds toView:page];
            const auto action = call.options()["action"].asString("");
            if (action.rfind("adapter", 0) == 0) return inspectAdapter(page, action, call);
            if (action.rfind("sheet:", 0) == 0) return inspectSheet(page, action, call);
            if (action.rfind("tasks:", 0) == 0) return inspectTasks(page, action, call);
            if (action.rfind("tree", 0) == 0) return inspectTree(page, action, call);
            if (action.rfind("edit:", 0) == 0) {
                @try {
                    NSTextView *editor = (NSTextView *)field.currentEditor;
                    if (!editor || field.window.firstResponder != editor) return call.reject("Missing field editor");
                    if (action == "edit:type") {
                        [editor selectAll:nil];
                        [editor insertText:@"İzmir 🧩" replacementRange:editor.selectedRange];
                        [editor breakUndoCoalescing];
                    } else if (action == "edit:undo" || action == "edit:redo") {
                        BOOL undo = action == "edit:undo";
                        if (undo ? !editor.undoManager.canUndo : !editor.undoManager.canRedo)
                            return call.reject(undo ? "Undo unavailable" : "Redo unavailable");
                        if (undo) [editor.undoManager undo];
                        else [editor.undoManager redo];
                    } else if (action == "edit:paste") {
                        NSPasteboard *board = [NSPasteboard pasteboardWithUniqueName];
                        editor.selectedRange = NSMakeRange(0, 5);
                        BOOL copied = [editor writeSelectionToPasteboard:board types:editor.writablePasteboardTypes];
                        [editor setSelectedRange:NSMakeRange(editor.string.length, 0)];
                        BOOL pasted = copied && [editor readSelectionFromPasteboard:board];
                        [board releaseGlobally];
                        if (!pasted) return call.reject(copied ? "Private paste failed" : "Private copy failed");
                    } else if (action == "edit:mark") {
                        [editor selectAll:nil];
                        [editor setMarkedText:@"仮" selectedRange:NSMakeRange(1, 0) replacementRange:editor.selectedRange];
                    } else if (action == "edit:commit") {
                        [editor insertText:@"確定" replacementRange:editor.markedRange];
                        [editor unmarkText];
                    }
                    return call.resolve(crossbind::Value::Object{{"text", editor.string.UTF8String ?: ""},
                        {"marked", editor.hasMarkedText == YES}, {"undo", editor.allowsUndo == YES}});
                } @catch (NSException *error) {
                    return call.reject(action + ": " + (error.reason.UTF8String ?: "AppKit exception"));
                }
            }
            if (action == "trackChild") {
                if (field) [pastFields addObject:field];
                childAnchor = field.superview;
                childField = field;
                childTable = table;
            }
            if (action == "nativeRows") return nativeRows(table, call);
            static NSTimer *timer;
            static Timer::time_point previous;
            static double maxGap;
            static int ticks;
            if (action == "listStart") {
                [timer invalidate];
                previous = Timer::now();
                maxGap = ticks = 0;
                timer = [NSTimer scheduledTimerWithTimeInterval:0.008 repeats:YES block:^(NSTimer *) {
                    maxGap = std::max(maxGap, elapsed(previous));
                    previous = Timer::now();
                    ++ticks;
                }];
                return call.resolve();
            }
            if (action == "listStop") {
                [timer invalidate];
                timer = nil;
                return call.resolve(crossbind::Value::Object{{"ticks", ticks}, {"maxGap", std::max(maxGap, elapsed(previous))}});
            }
            if (action == "drawRows" || action == "listDraw") {
                auto start = Timer::now();
                [table layoutSubtreeIfNeeded];
                [table displayIfNeeded];
                double draw = elapsed(start);
                NSRange visible = [table rowsInRect:table.visibleRect];
                if (!table.window.isVisible || (action == "drawRows" && visible.location != 0) || visible.length < 8)
                    return call.reject("Expected eight visible AppKit rows");
                crossbind::Value::Array labels;
                for (NSInteger i = 0; i < 8; ++i) {
                    NSCell *cell = [table preparedCellAtColumn:0 row:visible.location + i];
                    labels.emplace_back(cell.stringValue.UTF8String ?: "");
                }
                return call.resolve(crossbind::Value::Object{
                    {"draw", draw}, {"labels", std::move(labels)}, {"selected", double(table.selectedRow)},
                });
            }
            if (action == "rowMenu") [table.menu.delegate menuNeedsUpdate:table.menu];
            if (action == "rowAction") [table.menu performActionForItemAtIndex:0];
            if (action == "select" && table.numberOfRows > 1)
                [table selectRowIndexes:[NSIndexSet indexSetWithIndex:1] byExtendingSelection:NO];
            if ((action == "up" || action == "down") && table) {
                [table.window makeFirstResponder:table];
                unichar arrow = action == "up" ? NSUpArrowFunctionKey : NSDownArrowFunctionKey;
                NSString *key = [NSString stringWithCharacters:&arrow length:1];
                NSEvent *event = [NSEvent keyEventWithType:NSEventTypeKeyDown location:NSZeroPoint
                    modifierFlags:NSEventModifierFlagFunction | NSEventModifierFlagNumericPad timestamp:0
                    windowNumber:table.window.windowNumber context:nil characters:key charactersIgnoringModifiers:key
                    isARepeat:NO keyCode:action == "up" ? 126 : 125];
                [table keyDown:event];
            }
            if (action == "type" && field.currentEditor) {
                NSTextView *editor = (NSTextView *)field.currentEditor;
                [editor selectAll:nil];
                [editor insertText:@"Edited name" replacementRange:editor.selectedRange];
            }
            if (action == "end" && table.numberOfRows > 0) [table scrollRowToVisible:table.numberOfRows - 1];
            if (action == "start" && table.numberOfRows > 0) [table scrollRowToVisible:0];
            if (action == "resize") {
                NSRect rect = page.window.frame;
                rect.size.width += 48;
                [page.window setFrame:rect display:YES];
            }
            int tile = -1;
            if (table.numberOfRows == 2 && [table.accessibilityLabel isEqualToString:@"Bench rows"]) {
                NSCell *cell = [table preparedCellAtColumn:0 row:1];
                if ([cell respondsToSelector:@selector(thumbnail)]) {
                    NSImage *image = [cell valueForKey:@"thumbnail"];
                    if (image) {
                        NSBitmapImageRep *bitmap = [[NSBitmapImageRep alloc] initWithData:image.TIFFRepresentation];
                        NSUInteger pixel[4]{};
                        [bitmap getPixel:pixel atX:0 y:0];
                        tile = int(pixel[0]);
                    }
                }
            }
            NSString *row = table.numberOfRows > 1 ? [table.dataSource tableView:table
                objectValueForTableColumn:table.tableColumns.firstObject row:1] : @"";
            NSPoint center = [field convertPoint:NSMakePoint(NSMidX(field.bounds), NSMidY(field.bounds)) toView:page.superview];
            NSView *hit = [page.superview hitTest:[page.superview convertPoint:center toView:page.superview.superview]];
            call.resolve(crossbind::Value::Object{
                {"tile", tile}, {"webWidth", NSWidth(page.frame)}, {"hostWidth", NSWidth(page.superview.frame)},
                {"fields", double(fields.count)}, {"tables", double(tables.count)}, {"rows", double(table.numberOfRows)},
                {"selected", double(table ? table.selectedRow : -1)},
                {"value", field.stringValue.UTF8String ?: ""}, {"row", row.UTF8String ?: ""},
                {"focus", field.currentEditor != nil}, {"hidden", field.hidden == YES},
                {"hit", field != nil && (hit == field || [hit isDescendantOf:field])},
                {"coverHit", cover != nil && (hit == cover || [hit isDescendantOf:cover])},
                // A non-clipping field can draw beyond its bounds. Only the
                // intersection represents the exposed portion of the control.
                {"visibleHeight", NSHeight(NSIntersectionRect(field.bounds, field.visibleRect))},
                {"scale", page.window.backingScaleFactor},
                {"childAnchor", childAnchor != nil}, {"childAttached", childField.window != nil},
                {"editing", childField.currentEditor != nil}, {"childDelegate", childField.delegate != nil},
                {"trackedFields", double(pastFields.allObjects.count)}, {"childEnabled", childField.enabled == YES},
                {"childLength", double(childField.stringValue.length)},
                {"childField", childField != nil}, {"childTable", childTable != nil},
                {"x", NSMinX(frame)}, {"y", page.isFlipped ? NSMinY(frame) : NSHeight(page.bounds) - NSMaxY(frame)},
                {"width", NSWidth(frame)}, {"height", NSHeight(frame)},
            });
        });
    });
}
