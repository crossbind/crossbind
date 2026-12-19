#include "desktop-list.h"
// A sibling of WKWebView, clipped to the page's viewport. Its coordinates
// follow the page's top-left corner, including when the rail moves the page.
static NSString *cbText(const Value &value) {
    const auto &text = value.asString();
    return [[NSString alloc] initWithBytes:text.data() length:text.size() encoding:NSUTF8StringEncoding];
}

@interface CBMacAnchor : NSView {
@public
    std::optional<Call> owner;
    __weak NSView *page;
    NSView *content;
}
@end

@implementation CBMacAnchor
- (BOOL)isFlipped { return YES; }
- (NSView *)hitTest:(NSPoint)point {
    NSView *hit = [super hitTest:point];
    return hit == self ? nil : hit;
}
- (void)followPage:(NSNotification *)note { self.frame = page.frame; }
- (void)windowClosing:(NSNotification *)note { [self close]; }
- (void)place:(const Value &)opts {
    NSRect rect = NSMakeRect(opts["x"].asNumber(), opts["y"].asNumber(),
                             opts["width"].asNumber(), opts["height"].asNumber());
    content.hidden = NSIsEmptyRect(rect);
    if (!content.hidden) content.frame = rect;
    else if ([content isKindOfClass:NSTextField.class] && [(NSTextField *)content currentEditor])
        [self.window makeFirstResponder:nil];
}
- (void)close {
    owner.reset();
    [NSNotificationCenter.defaultCenter removeObserver:self];
    [self removeFromSuperview];
}
@end

@interface CBMacInput : CBMacAnchor <NSTextFieldDelegate> {
@public
    NSTextField *field;
    BOOL focused;
}
- (void)focusChanged:(BOOL)active;
@end

// AppKit's begin-editing notification waits for the first keystroke.
// Track the field editor itself so focusing an unchanged value also emits.
@interface CBMacField : NSTextField
@end

@implementation CBMacField
- (BOOL)becomeFirstResponder {
    BOOL accepted = [super becomeFirstResponder];
    if (accepted) [(CBMacInput *)self.delegate focusChanged:YES];
    return accepted;
}
- (void)textDidEndEditing:(NSNotification *)notification {
    [super textDidEndEditing:notification];
    [(CBMacInput *)self.delegate focusChanged:NO];
}
@end

// System text services can retain a detached field beyond its view's lifetime.
static void cbDisconnectField(NSTextField *field, NSView *fallback) {
    if (!field.delegate) return;
    NSWindow *window = field.window;
    // Transfer focus before disabling the current field. Otherwise AppKit can
    // keep the detached control until an inactive window becomes key again.
    const bool editing = field.currentEditor || window.firstResponder == field;
    field.delegate = nil;
    if (editing) {
        [window makeFirstResponder:fallback.window == window ? fallback : nil];
        [window endEditingFor:field];
    }
    field.enabled = NO;
    field.editable = NO;
    field.selectable = NO;
    field.stringValue = @"";
}

@implementation CBMacInput
- (void)emit:(const char *)kind {
    if (owner) owner->send(Value::Object{{"kind", kind}, {"value", field.stringValue.UTF8String ?: ""}});
}
- (void)controlTextDidChange:(NSNotification *)note { [self emit:"change"]; }
- (void)focusChanged:(BOOL)active {
    if (focused == active) return;
    focused = active;
    [self emit:active ? "focus" : "blur"];
}
- (void)controlTextDidBeginEditing:(NSNotification *)note { [self focusChanged:YES]; }
- (void)setText:(NSString *)text {
    if ([field.stringValue isEqualToString:text]) return;
    field.stringValue = text;
    if (field.currentEditor) field.currentEditor.string = text;
    [self emit:"change"];
}
- (void)submit {
    if ([(NSTextView *)field.currentEditor hasMarkedText]) return;
    if (![field.stringValue stringByTrimmingCharactersInSet:NSCharacterSet.whitespaceAndNewlineCharacterSet].length) return;
    [self emit:"submit"];
    [self setText:@""];
}
- (BOOL)control:(NSControl *)control textView:(NSTextView *)textView doCommandBySelector:(SEL)command {
    if (command != @selector(insertNewline:) || textView.hasMarkedText) return NO;
    [self submit];
    return YES;
}
- (void)disconnect {
    cbDisconnectField(field, nil);
}
- (void)viewWillMoveToWindow:(NSWindow *)next {
    // WebKit may detach its container before the page's cancellation reaches us.
    if (!next && self.window) [self disconnect];
    [super viewWillMoveToWindow:next];
}
- (void)close {
    [self disconnect];
    [super close];
}
@end

#include "mac-row-image.h"

@interface CBMacList : CBMacAnchor <NSTableViewDataSource, NSTableViewDelegate, NSMenuDelegate> {
@public
    NSTableView *table;
    NSScrollView *scroll;
    nativeui::DesktopList data;
    CBMacThumbnails *pictures;
    BOOL loading, changing;
    NSInteger actionIndex;
    int64_t actionRevision;
}
@end

@implementation CBMacList
- (NSInteger)numberOfRowsInTableView:(NSTableView *)view { return data.rows.size(); }
- (id)tableView:(NSTableView *)view objectValueForTableColumn:(NSTableColumn *)column row:(NSInteger)index {
    if (index < 0 || index >= (NSInteger)data.rows.size()) return @"";
    return cbText(Value(data.title(size_t(index))));
}
- (void)tableView:(NSTableView *)view willDisplayCell:(id)cell forTableColumn:(NSTableColumn *)column row:(NSInteger)index {
    if (![cell isKindOfClass:CBMacRowCell.class]) return;
    CBMacRowCell *label = cell;
    label.thumbnail = nil;
    label.hasPicture = NO;
    if (index < 0 || index >= (NSInteger)data.rows.size()) return;
    const auto &parts = data.rows[index]["parts"];
    if (parts.isNull()) return;
    for (const auto &part : parts.asArray()) {
        if (part["type"].asString() != "image") continue;
        if (!pictures) pictures = [CBMacThumbnails new];
        label.hasPicture = YES;
        label.radius = part["radius"].asNumber();
        label.thumbnail = [pictures imageFor:cbText(part["src"]) table:view];
        break;
    }
}
- (void)menuNeedsUpdate:(NSMenu *)menu {
    actionIndex = table.clickedRow;
    if (actionIndex < 0) actionIndex = table.selectedRow;
    actionRevision = data.revision;
}
- (void)performAction:(NSMenuItem *)item {
    NSInteger index = actionIndex;
    actionIndex = -1;
    if (!owner || changing || content.isHiddenOrHasHiddenAncestor || !table.window ||
        actionRevision != data.revision || index < 0 || index >= (NSInteger)data.rows.size()) return;
    const auto &action = owner->options()["actions"].asArray().at(item.tag);
    owner->send(Value::Object{{"kind", "action"}, {"action", action["id"]}, {"id", data.rows[index]["id"]},
        {"index", double(data.first + index)}, {"revision", double(data.revision)}});
}
- (void)tableViewSelectionDidChange:(NSNotification *)note {
    NSInteger index = table.selectedRow;
    if (changing || !owner || index < 0 || index >= (NSInteger)data.rows.size()) return;
    owner->send(Value::Object{{"kind", "select"}, {"id", data.rows[index]["id"]},
        {"index", double(data.first + index)}, {"revision", double(data.revision)}});
}
- (void)scrolled:(NSNotification *)note {
    if (!owner || changing || loading || content.isHiddenOrHasHiddenAncestor || !scroll.window) return;
    NSRect visible = scroll.documentVisibleRect;
    BOOL older = data.before && NSMinY(visible) < table.rowHeight * 8;
    if (!older && !(data.after && NSMaxY(visible) >= NSHeight(table.bounds) - table.rowHeight * 8)) return;
    loading = YES;
    owner->send(Value::Object{{"kind", older ? "older" : "newer"}, {"revision", double(data.revision)}});
}
- (BOOL)apply:(const Value &)opts initial:(BOOL)initial {
    const CGFloat height = table.rowHeight + table.intercellSpacing.height;
    // The system table style can inset its first row below the document
    // origin. Convert both ways relative to the rows, preserving partial scroll.
    const CGFloat origin = table.numberOfRows ? NSMinY([table rectOfRow:0]) : 0;
    double position = MAX(0, NSMinY(scroll.documentVisibleRect) - origin) / height;
    std::vector<size_t> indices;
    int selection = int(table.selectedRow);
    if (!data.apply(opts, initial, position, selection, indices)) return NO;
    if (!indices.empty()) {
        NSMutableIndexSet *changed = [NSMutableIndexSet indexSet];
        for (size_t index : indices) [changed addIndex:index];
        [table reloadDataForRowIndexes:changed columnIndexes:[NSIndexSet indexSetWithIndex:0]];
        return YES;
    }
    changing = YES;
    actionIndex = -1;
    [table deselectAll:nil];
    [table reloadData];
    if (selection >= 0)
        [table selectRowIndexes:[NSIndexSet indexSetWithIndex:NSUInteger(selection)] byExtendingSelection:NO];
    const CGFloat top = table.numberOfRows ? NSMinY([table rectOfRow:0]) : 0;
    const CGFloat y = position > 0 ? top + position * height : 0;
    [table scrollPoint:NSMakePoint(0, y)];
    changing = loading = NO;
    return YES;
}
- (void)close {
    changing = YES;
    pictures = nil;
    table.menu.delegate = nil;
    table.delegate = nil;
    table.dataSource = nil;
    [super close];
}
@end

#include "mac-tree.h"
#include "mac-screen.h"

static void anchorCommand(NSView *page, const std::string &method, Call call) {
    const auto &opts = call.options();
    const auto type = opts["type"].asString("");
    CBMacScreen *screen = nil;
    if (!opts["screenId"].isNull()) {
        auto parent = findAnchor(page.superview, page, call, opts["screenId"].asString());
        if (![parent isKindOfClass:CBMacScreen.class]) return call.reject("native-ui: missing screen");
        screen = (CBMacScreen *)parent;
    }
    NSView *container = screen ? screen->content : page.superview;
    CBMacAnchor *anchor = findAnchor(container, page, call, opts["id"].asString());
    if (type != "tree" && type != "list" && type != "text" && type != "screen")
        return call.reject("native-ui: unsupported macOS view");
    if (method != "mount") {
        if (!anchor || anchor->owner->options()["type"].asString() != type)
            return call.reject("native-ui: missing view");
        if (method == "resize") [anchor place:opts];
        else if (type == "screen") [(CBMacScreen *)anchor update:opts];
        else if (type == "tree") {
            CBMacTree *tree = (CBMacTree *)anchor;
            using Result = nativeui::DesktopTree::Result;
            const auto result = tree->model.apply(opts);
            if (result == Result::resync) return call.resolve("resync");
            if (result == Result::stale) return call.reject("native-ui: stale tree");
            if (result != Result::applied) return call.reject("native-ui: invalid tree target");
            [tree render:opts];
            [screen arrange];
        } else if (type == "list") {
            if (![(CBMacList *)anchor apply:opts initial:NO]) return call.reject("native-ui: invalid or unsupported list update");
        } else {
            CBMacInput *input = (CBMacInput *)anchor;
            const auto &action = opts["action"].asString();
            if (action == "focus" && !input->field.hidden) [page.window makeFirstResponder:input->field];
            if (action == "blur" && input->field.currentEditor) [page.window makeFirstResponder:nil];
            if (action == "submit") [input submit];
            if (action == "set") [input setText:cbText(opts["text"])];
        }
        return call.resolve();
    }
    if (anchor) return call.reject("native-ui: duplicate view");
    if (screen && ((type == "tree" && screen->body) || (type == "list" &&
        (screen->list || !screen->owner->options()["hasList"].asBool()))))
        return call.reject("native-ui: invalid screen slot");
    if (type == "screen") {
        anchor = [CBMacScreen new];
    } else if (type == "tree") {
        CBMacTree *tree = [CBMacTree new];
        tree->content = [CBMacGroup new];
        tree->model.apply(opts);
        [tree render:opts];
        [tree->content addSubview:tree->items.firstObject->view];
        anchor = tree;
    } else if (type == "text") {
        CBMacInput *input = [CBMacInput new];
        NSTextField *field = [CBMacField new];
        field.delegate = input;
        field.usesSingleLineMode = YES;
        field.accessibilityLabel = cbText(opts["label"]);
        field.placeholderString = cbText(opts["placeholder"]);
        field.stringValue = cbText(opts["value"]);
        input->content = input->field = field;
        anchor = input;
    } else {
        CBMacList *list = [CBMacList new];
        NSScrollView *scroll = [NSScrollView new];
        scroll.hasVerticalScroller = YES;
        scroll.autohidesScrollers = YES;
        NSTableView *table = [NSTableView new];
        table.headerView = nil;
        if (!opts["actions"].isNull() && !opts["actions"].asArray().empty()) {
            NSMenu *menu = [NSMenu new];
            NSInteger i = 0;
            for (const auto &action : opts["actions"].asArray()) {
                NSMenuItem *item = [menu addItemWithTitle:cbText(action["title"]) action:@selector(performAction:) keyEquivalent:@""];
                item.target = list;
                item.tag = i++;
            }
            menu.delegate = list;
            table.menu = menu;
        }
        table.accessibilityLabel = cbText(opts["label"]);
        table.usesAlternatingRowBackgroundColors = YES;
        table.rowHeight = 28;
        table.intercellSpacing = NSMakeSize(0, 0);
        NSTableColumn *column = [[NSTableColumn alloc] initWithIdentifier:@"title"];
        column.dataCell = [[CBMacRowCell alloc] initTextCell:@""];
        column.editable = NO;
        column.resizingMask = NSTableColumnAutoresizingMask;
        [table addTableColumn:column];
        table.columnAutoresizingStyle = NSTableViewLastColumnOnlyAutoresizingStyle;
        table.autoresizingMask = NSViewWidthSizable;
        table.delegate = list;
        table.dataSource = list;
        scroll.documentView = table;
        list->table = table;
        list->content = list->scroll = scroll;
        anchor = list;
    }
    anchor->owner = call;
    anchor->page = page;
    anchor.clipsToBounds = YES;
    anchor.frame = screen ? container.bounds : page.frame;
    if (type == "screen") [(CBMacScreen *)anchor update:opts];
    else {
        [anchor addSubview:anchor->content];
        if (!screen) [anchor place:opts];
    }
    if (type == "list") {
        CBMacList *list = (CBMacList *)anchor;
        if (![list apply:opts initial:YES]) return call.reject("native-ui: unsupported macOS list rows");
        list->scroll.contentView.postsBoundsChangedNotifications = YES;
        [NSNotificationCenter.defaultCenter addObserver:list selector:@selector(scrolled:)
            name:NSViewBoundsDidChangeNotification object:list->scroll.contentView];
    }
    [container addSubview:anchor positioned:NSWindowAbove relativeTo:nil];
    if (screen) {
        if (type == "tree") screen->body = (CBMacTree *)anchor;
        else screen->list = (CBMacList *)anchor;
        [screen arrange];
    } else {
        if (page.window) [NSNotificationCenter.defaultCenter addObserver:anchor selector:@selector(windowClosing:)
            name:NSWindowWillCloseNotification object:page.window];
        page.postsFrameChangedNotifications = YES;
        [NSNotificationCenter.defaultCenter addObserver:anchor selector:@selector(followPage:)
            name:NSViewFrameDidChangeNotification object:page];
    }
    __weak CBMacAnchor *weak = anchor;
    call.onCancel([weak] { crossbind::onMainThread([weak] { [weak close]; }); });
    call.send("ready");
}
