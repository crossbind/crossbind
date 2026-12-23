// A single, page-owned sheet. NSWindow keeps it alive until the completion
// handler runs. Validation messages never start a nested AppKit event loop.
@interface CBMacSheet : NSPanel <NSSearchFieldDelegate, NSTableViewDataSource, NSTableViewDelegate> {
    std::optional<Call> pending;
    std::optional<Value> submission;
    Value result;
    int revision;
    BOOL awaiting, closing;
    NSScrollView *scroll;
    CBMacGroup *body;
    NSMutableDictionary<NSString *, NSControl *> *fields;
    NSMutableArray<NSButton *> *commands;
    NSMutableSet<NSString *> *required;
    NSTextField *message;
    NSSearchField *search;
    NSTableView *choices;
    NSButton *accept;
    std::vector<size_t> filtered;
}
- (void)present:(Call)call parent:(NSWindow *)parent;
- (void)reply:(Call)call;
@end

@implementation CBMacSheet
- (void)finish:(Value)value {
    if (!pending || closing) return;
    closing = YES;
    result = std::move(value);
    [self.sheetParent endSheet:self];
}
- (void)cancelOperation:(id)sender { [self finish:Value{}]; }
- (NSInteger)numberOfRowsInTableView:(NSTableView *)table { return filtered.size(); }
- (NSString *)tableView:(NSTableView *)table typeSelectStringForTableColumn:(NSTableColumn *)column row:(NSInteger)index {
    if (!pending || index < 0 || size_t(index) >= filtered.size()) return @"";
    return cbText(pending->options()["items"].asArray()[filtered[index]]["title"]);
}
- (NSView *)tableView:(NSTableView *)table viewForTableColumn:(NSTableColumn *)column row:(NSInteger)index {
    if (!pending || index < 0 || size_t(index) >= filtered.size()) return nil;
    NSTableCellView *cell = [table makeViewWithIdentifier:@"choice" owner:nil];
    if (!cell) {
        cell = [[NSTableCellView alloc] initWithFrame:NSMakeRect(0, 0, column.width, table.rowHeight)];
        cell.identifier = @"choice";
        for (CGFloat size : {NSFont.systemFontSize, NSFont.smallSystemFontSize}) {
            NSTextField *line = [NSTextField labelWithString:@""];
            line.font = [NSFont systemFontOfSize:size];
            line.lineBreakMode = NSLineBreakByTruncatingTail;
            line.autoresizingMask = NSViewWidthSizable;
            [cell addSubview:line];
        }
        ((NSTextField *)cell.subviews[1]).textColor = NSColor.secondaryLabelColor;
    }
    const auto &item = pending->options()["items"].asArray()[filtered[index]];
    const BOOL two = !item["subtitle"].isNull();
    const CGFloat middle = NSMidY(cell.bounds), width = NSWidth(cell.bounds);
    NSTextField *title = cell.subviews[0], *subtitle = cell.subviews[1];
    title.stringValue = cbText(item["title"]);
    title.frame = NSMakeRect(0, middle - (two ? 1 : 8), width, 16);
    subtitle.stringValue = two ? cbText(item["subtitle"]) : @"";
    subtitle.frame = NSMakeRect(0, middle - 15, width, 14);
    return cell;
}
- (void)filter {
    filtered.clear();
    const auto &items = pending->options()["items"].asArray();
    NSString *query = search.stringValue;
    for (size_t i = 0; i < items.size(); ++i)
        if (!query.length || [cbText(nativeui::bothLines(items[i])) localizedCaseInsensitiveContainsString:query]) filtered.push_back(i);
    [choices deselectAll:nil];
    [choices reloadData];
    if (filtered.size() == 1) [choices selectRowIndexes:[NSIndexSet indexSetWithIndex:0] byExtendingSelection:NO];
    accept.enabled = choices.selectedRow >= 0;
}
- (void)tableViewSelectionDidChange:(NSNotification *)note { accept.enabled = choices.selectedRow >= 0; }
- (void)choose:(id)sender {
    NSInteger index = choices.selectedRow;
    if (pending && index >= 0 && size_t(index) < filtered.size())
        [self finish:pending->options()["items"].asArray()[filtered[index]]["id"]];
}

- (Value)values {
    Value::Object values;
    for (NSString *name in fields) {
        NSControl *control = fields[name];
        if ([control isKindOfClass:NSButton.class])
            values.emplace_back(name.UTF8String, bool(((NSButton *)control).state == NSControlStateValueOn));
        else values.emplace_back(name.UTF8String, control.stringValue.UTF8String);
    }
    return values;
}
- (void)layoutForm {
    CGFloat y = 0;
    const CGFloat width = NSWidth(scroll.contentView.bounds) - 20;
    for (NSView *view in body.subviews) {
        if (view.hidden) continue;
        view.frame = NSMakeRect(0, y, width, 28);
        y += 36;
    }
    body.frame = NSMakeRect(0, 0, width, MAX(y, NSHeight(scroll.contentView.bounds)));
    [self recalculateKeyViewLoop];
}
- (void)validateFields {
    BOOL valid = !awaiting;
    for (NSString *name in required) {
        NSControl *input = fields[name];
        if (!input.hidden && ![input.stringValue stringByTrimmingCharactersInSet:NSCharacterSet.whitespaceAndNewlineCharacterSet].length)
            valid = NO;
    }
    for (NSButton *button in commands) button.enabled = valid;
}
- (void)changed:(NSControl *)control {
    if (!pending || closing || submission) return;
    if (control == search && search) return [self filter];
    message.stringValue = @"";
    awaiting = pending->options()["observe"].asBool(false);
    [self validateFields];
    if (awaiting) {
        NSString *key = control ? [fields allKeysForObject:control].firstObject : nil;
        pending->send(Value::Object{{"kind", "change"}, {"revision", ++revision},
            {"field", key.UTF8String}, {"values", [self values]}});
    }
}
- (void)controlTextDidChange:(NSNotification *)notification {
    if (![(NSTextView *)[notification.object currentEditor] hasMarkedText]) [self changed:notification.object];
}
- (void)submit:(NSButton *)sender {
    if (!pending || closing || awaiting) return;
    [self validateFields];
    if (!sender.enabled) return;
    Value value = Value::Object{{"action", sender.identifier.UTF8String}, {"values", [self values]}};
    if (!pending->options()["validate"].asBool(false)) return [self finish:value];
    submission = value;
    awaiting = YES;
    [self validateFields];
    for (NSControl *control in fields.allValues) control.enabled = NO;
    pending->send(Value::Object{{"kind", "validate"}, {"revision", ++revision},
        {"action", value["action"]}, {"values", value["values"]}});
}
- (void)reply:(Call)call {
    const auto &opts = call.options();
    if (!pending || closing || !awaiting || pending->page().id() != call.page().id() ||
        pending->options()["id"].asString("") != opts["id"].asString() ||
        revision != opts["revision"].asNumber() || submission.has_value() != (opts["kind"].asString() == "validate"))
        return call.resolve(false);
    if (submission) {
        if (opts["error"].isNull()) {
            call.resolve(true);
            return [self finish:*submission];
        }
        submission.reset();
        for (NSControl *control in fields.allValues) control.enabled = YES;
        message.stringValue = cbText(opts["error"]);
        NSAccessibilityPostNotification(message, NSAccessibilityValueChangedNotification);
    } else {
        if (!opts["edits"].isNull()) {
            for (const auto &edit : opts["edits"].asArray()) {
                NSControl *control = fields[cbText(edit["id"])];
                if (!control || [control isKindOfClass:NSButton.class] != edit["value"].isBool())
                    return call.reject("native-ui: invalid form field");
            }
        }
        if (!opts["hidden"].isNull()) {
            NSMutableSet *hide = [NSMutableSet set];
            for (const auto &key : opts["hidden"].asArray()) {
                if (!fields[cbText(key)]) return call.reject("native-ui: unknown form field");
                [hide addObject:cbText(key)];
            }
            for (NSString *key in fields) {
                NSControl *control = fields[key];
                if ([hide containsObject:key] && control.currentEditor) [self makeFirstResponder:nil];
                control.hidden = [hide containsObject:key];
            }
            [self layoutForm];
        }
        if (!opts["edits"].isNull()) for (const auto &edit : opts["edits"].asArray()) {
            NSControl *control = fields[cbText(edit["id"])];
            if (edit["value"].isBool())
                ((NSButton *)control).state = edit["value"].asBool() ? NSControlStateValueOn : NSControlStateValueOff;
            else if (![(NSTextView *)control.currentEditor hasMarkedText]) control.stringValue = cbText(edit["value"]);
        }
    }
    awaiting = NO;
    [self validateFields];
    call.resolve(true);
}

- (void)buildForm {
    fields = [NSMutableDictionary dictionary];
    commands = [NSMutableArray array];
    required = [NSMutableSet set];
    body = [CBMacGroup new];
    scroll.documentView = body;
    for (const auto &part : pending->options()["content"].asArray()) {
        const auto &type = part["type"].asString();
        NSControl *control;
        if (type == "text" || type == "row") {
            NSString *title;
            if (type == "text") title = cbText(part["text"]);
            else {
                nativeui::DesktopList summary;
                summary.rows.push_back(part);
                title = cbText(Value(summary.title(0)));
            }
            control = [NSTextField labelWithString:title];
            if (part["bold"].asBool(false)) control.font = [NSFont boldSystemFontOfSize:NSFont.systemFontSize];
        } else {
            NSString *name = cbText(part["id"]), *label = cbText(part["label"]);
            if (type == "input") {
                NSTextField *input = [NSTextField new];
                input.usesSingleLineMode = YES;
                input.placeholderString = label;
                input.stringValue = cbText(part["value"]);
                input.delegate = self;
                if (part["required"].asBool()) [required addObject:name];
                control = input;
            } else if (type == "toggle") {
                NSButton *toggle = [NSButton checkboxWithTitle:label target:self action:@selector(changed:)];
                toggle.state = part["value"].asBool() ? NSControlStateValueOn : NSControlStateValueOff;
                control = toggle;
            } else {
                NSButton *button = [NSButton buttonWithTitle:label target:self action:@selector(submit:)];
                if (!commands.count) button.keyEquivalent = @"\r";
                [commands addObject:button];
                control = button;
            }
            control.identifier = name;
            control.accessibilityLabel = label;
            if (type != "button") fields[name] = control;
        }
        [body addSubview:control];
    }
    [self layoutForm];
}
- (void)buildChoices {
    search = [[NSSearchField alloc] initWithFrame:NSMakeRect(20, NSMaxY(scroll.frame) + 8, NSWidth(scroll.frame), 26)];
    const auto &placeholder = pending->options()["searchPlaceholder"];
    search.placeholderString = placeholder.isNull() ? @"Search" : cbText(placeholder);
    search.accessibilityLabel = search.placeholderString;
    search.delegate = self;
    self.initialFirstResponder = search;
    [self.contentView addSubview:search];
    choices = [NSTableView new];
    choices.accessibilityLabel = @"Choices";
    choices.headerView = nil;
    for (const auto &item : pending->options()["items"].asArray()) if (!item["subtitle"].isNull()) choices.rowHeight = 36;
    NSTableColumn *column = [[NSTableColumn alloc] initWithIdentifier:@"title"];
    column.width = NSWidth(scroll.frame) - 24;
    column.editable = NO;
    [choices addTableColumn:column];
    choices.delegate = self;
    choices.dataSource = self;
    choices.target = self;
    choices.doubleAction = @selector(choose:);
    scroll.documentView = choices;
    accept = [NSButton buttonWithTitle:@"Choose" target:self action:@selector(choose:)];
    accept.frame = NSMakeRect(NSWidth(self.contentView.bounds) - 130, 10, 110, 30);
    accept.accessibilityLabel = @"Choose";
    accept.keyEquivalent = @"\r";
    [self.contentView addSubview:accept];
    [self filter];
}
- (void)present:(Call)call parent:(NSWindow *)parent {
    const auto &options = call.options();
    BOOL form = !options["content"].isNull() && call.name() == "native-ui.sheet";
    pending = call;
    self.releasedWhenClosed = NO;
    self.title = cbText(options["title"]);
    CGFloat width = NSWidth(self.contentView.bounds), height = NSHeight(self.contentView.bounds);
    NSButton *cancel = [NSButton buttonWithTitle:@"Cancel" target:self action:@selector(cancelOperation:)];
    cancel.accessibilityLabel = @"Cancel";
    cancel.keyEquivalent = @"\033";
    cancel.frame = NSMakeRect(20, 10, 96, 30);
    [self.contentView addSubview:cancel];
    scroll = [[NSScrollView alloc] initWithFrame:NSMakeRect(20, 52, width - 40, height - (form ? 70 : 108))];
    scroll.hasVerticalScroller = YES;
    [self.contentView addSubview:scroll];
    if (form) {
        message = [NSTextField labelWithString:@""];
        message.frame = NSMakeRect(124, 14, width - 144, 24);
        message.accessibilityLabel = @"Validation";
        message.textColor = NSColor.systemRedColor;
        [self.contentView addSubview:message];
        [self buildForm];
    } else [self buildChoices];
    __weak CBMacSheet *weak = self;
    [parent beginSheet:self completionHandler:^(NSModalResponse response) {
        CBMacSheet *panel = weak;
        if (!panel || !panel->pending) return;
        panel->closing = YES;
        panel->search.delegate = nil;
        [panel->search abortEditing];
        panel->search.stringValue = @"";
        panel.initialFirstResponder = nil;
        panel->choices.delegate = nil;
        panel->choices.dataSource = nil;
        for (NSControl *control in panel->fields.allValues) if ([control isKindOfClass:NSTextField.class]) {
            [(NSTextField *)control setDelegate:nil];
            [control abortEditing];
            control.enabled = NO;
            control.stringValue = @"";
        }
        auto request = *panel->pending;
        panel->pending.reset();
        // AppKit can retain a closed panel. Release the page's data and controls
        // at dismissal, independently of the window's lifetime.
        [panel makeFirstResponder:nil];
        [panel close];
        panel.title = @"";
        panel.contentView = nil;
        panel->scroll = nil;
        panel->body = nil;
        panel->fields = nil;
        panel->commands = nil;
        panel->required = nil;
        panel->message = nil;
        panel->search = nil;
        panel->choices = nil;
        panel->accept = nil;
        std::vector<size_t>().swap(panel->filtered);
        panel->submission.reset();
        request.resolve(std::move(panel->result));
    }];
    call.onCancel([weak] {
        crossbind::onMainThread([weak] { [weak finish:Value{}]; });
    });
    if (form) [self changed:nil];
}
@end

static void macSheet(NSWindow *window, Call call) {
    const auto &opts = call.options();
    if (call.name() == "native-ui.update") {
        if (![window.attachedSheet isKindOfClass:CBMacSheet.class]) return call.resolve(false);
        return [(CBMacSheet *)window.attachedSheet reply:call];
    }
    if (!window || window.attachedSheet) return call.reject("native-ui: window unavailable for sheet");
    if (call.name() == "native-ui.sheet" && !opts["content"].isNull())
        for (const auto &part : opts["content"].asArray())
            if (part["type"].asString() == "row" && nativeui::rowImage(part)) return call.reject("native-ui: unsupported row image");
    auto height = call.name() == "native-ui.sheet" && nativeui::SheetOptions(opts).startLarge ? 580 : 380;
    NSRect size = NSMakeRect(0, 0, MAX(280, MIN(480, NSWidth(window.frame) - 32)), MAX(180, MIN(height, NSHeight(window.frame) - 64)));
    CBMacSheet *sheet = [[CBMacSheet alloc] initWithContentRect:size styleMask:NSWindowStyleMaskTitled
        backing:NSBackingStoreBuffered defer:NO];
    [sheet present:call parent:window];
}
