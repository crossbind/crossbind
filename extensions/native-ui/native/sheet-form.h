// Small bounded forms keep one control per field, even when a row scrolls
// off screen. The presentation controller owns cancellation and dismissal.
@interface CBUISheetForm : CBUISelection <UITextFieldDelegate> {
    NSMutableArray<UITableViewCell *> *cells;
    NSArray<UITableViewCell *> *allCells;
    NSMutableDictionary<NSString *, UITableViewCell *> *fieldCells;
    NSMutableDictionary<NSString *, UIControl *> *fields;
    NSMutableArray<UITextField *> *requiredFields;
    NSMutableArray<UIButton *> *buttons;
    int revision;
    BOOL observe, awaiting;
    std::optional<Value> submission;
}
- (void)update:(Call)reply;
@end

@implementation CBUISheetForm
- (void)viewDidLoad {
    [super viewDidLoad];
    self.tableView.allowsSelection = NO;
    self.tableView.separatorStyle = UITableViewCellSeparatorStyleNone;
    self.tableView.keyboardDismissMode = UIScrollViewKeyboardDismissModeInteractive;
    cells = [NSMutableArray array];
    fields = [NSMutableDictionary dictionary];
    fieldCells = [NSMutableDictionary dictionary];
    requiredFields = [NSMutableArray array];
    buttons = [NSMutableArray array];
    if (!pending) return;
    observe = pending->options()["observe"].asBool(false);
    for (const auto &part : pending->options()["content"].asArray()) {
        [cells addObject:[self cellForPart:part]];
    }
    allCells = cells.copy;
    [self changed:nil];
}
- (UITableViewCell *)cellForPart:(const Value &)part {
    const auto &type = part["type"].asString();
    if (type == "row") {
        CBListCell *row = [CBListCell new];
        [row bind:part];
        row.accessibilityTraits = UIAccessibilityTraitStaticText;
        return row;
    }
    UITableViewCell *cell = [UITableViewCell new];
    if (type == "text") {
        UIListContentConfiguration *content = cell.defaultContentConfiguration;
        content.text = stringOf(part["text"]);
        content.textProperties.numberOfLines = 0;
        if (part["bold"].asBool()) content.textProperties.font = [UIFont preferredFontForTextStyle:UIFontTextStyleHeadline];
        cell.contentConfiguration = content;
        return cell;
    }
    NSString *key = stringOf(part["id"]);
    NSString *label = stringOf(part["label"]);
    UIControl *control;
    if (type == "toggle") {
        UISwitch *toggle = [UISwitch new];
        toggle.on = part["value"].asBool();
        toggle.accessibilityLabel = label;
        [toggle addTarget:self action:@selector(changed:) forControlEvents:UIControlEventValueChanged];
        fields[key] = toggle;
        fieldCells[key] = cell;
        cell.accessoryView = toggle;
        UIListContentConfiguration *content = cell.defaultContentConfiguration;
        content.text = label;
        cell.contentConfiguration = content;
        return cell;
    }
    if (type == "input") {
        UITextField *input = [UITextField new];
        input.borderStyle = UITextBorderStyleRoundedRect;
        input.placeholder = label;
        input.accessibilityLabel = label;
        input.text = stringOf(part["value"]);
        input.font = [UIFont preferredFontForTextStyle:UIFontTextStyleBody];
        input.adjustsFontForContentSizeCategory = YES;
        input.returnKeyType = UIReturnKeyDone;
        input.delegate = self;
        if (part["required"].asBool()) [requiredFields addObject:input];
        [input addTarget:self action:@selector(changed:) forControlEvents:UIControlEventEditingChanged];
        fields[key] = input;
        fieldCells[key] = cell;
        control = input;
    } else {
        // One button stands out, the first.
        UIButtonConfiguration *style = buttons.count ? UIButtonConfiguration.plainButtonConfiguration : UIButtonConfiguration.filledButtonConfiguration;
        style.title = label;
        UIButton *button = [UIButton buttonWithConfiguration:style primaryAction:nil];
        button.accessibilityIdentifier = key;
        [button addTarget:self action:@selector(submit:) forControlEvents:UIControlEventTouchUpInside];
        [buttons addObject:button];
        control = button;
    }
    control.translatesAutoresizingMaskIntoConstraints = NO;
    [cell.contentView addSubview:control];
    UILayoutGuide *guide = cell.contentView.layoutMarginsGuide;
    [NSLayoutConstraint activateConstraints:@[
        [control.leadingAnchor constraintEqualToAnchor:guide.leadingAnchor],
        [control.trailingAnchor constraintEqualToAnchor:guide.trailingAnchor],
        [control.topAnchor constraintEqualToAnchor:cell.contentView.topAnchor constant:6],
        [control.bottomAnchor constraintEqualToAnchor:cell.contentView.bottomAnchor constant:-6],
        [control.heightAnchor constraintGreaterThanOrEqualToConstant:44],
    ]];
    return cell;
}
- (void)validateFields {
    BOOL valid = !awaiting;
    for (UITextField *input in requiredFields) {
        if (!input.hidden && ![input.text stringByTrimmingCharactersInSet:NSCharacterSet.whitespaceAndNewlineCharacterSet].length)
            valid = NO;
    }
    for (UIButton *button in buttons) button.enabled = valid;
}
- (BOOL)textFieldShouldReturn:(UITextField *)input {
    [input resignFirstResponder];
    return NO;
}
- (Value)values {
    Value::Object result;
    for (NSString *key in fields) {
        UIControl *control = fields[key];
        if ([control isKindOfClass:UISwitch.class])
            result.emplace_back(key.UTF8String, bool(((UISwitch *)control).on));
        else result.emplace_back(key.UTF8String, ((UITextField *)control).text.UTF8String ?: "");
    }
    return result;
}
- (void)changed:(UIControl *)sender {
    if (!pending || submission) return;
    if (self.tableView.tableHeaderView) self.tableView.tableHeaderView = nil;
    awaiting = observe;
    [self validateFields];
    if (!observe) return;
    NSString *key = sender ? [fields allKeysForObject:sender].firstObject : nil;
    pending->send(Value::Object{{"kind", "change"}, {"revision", ++revision},
        {"field", key.UTF8String}, {"values", [self values]}});
}
- (void)submit:(UIButton *)sender {
    [self validateFields];
    if (!pending || !sender.enabled) return;
    Value result = Value::Object{{"action", sender.accessibilityIdentifier.UTF8String}, {"values", [self values]}};
    if (!pending->options()["validate"].asBool(false)) return [self finish:result];
    submission = result;
    awaiting = YES;
    [self validateFields];
    for (UIControl *field in fields.allValues) field.enabled = NO;
    self.tableView.tableHeaderView = nil;
    UIActivityIndicatorView *spinner = [[UIActivityIndicatorView alloc] initWithActivityIndicatorStyle:UIActivityIndicatorViewStyleMedium];
    [spinner startAnimating];
    self.navigationItem.rightBarButtonItem = [[UIBarButtonItem alloc] initWithCustomView:spinner];
    pending->send(Value::Object{{"kind", "validate"}, {"revision", ++revision},
        {"action", result["action"]}, {"values", result["values"]}});
}
- (void)applyChanges:(const Value &)options {
    if (!options["edits"].isNull()) {
        for (const auto &edit : options["edits"].asArray()) {
            UIControl *control = fields[stringOf(edit["id"])];
            if ([control isKindOfClass:UISwitch.class] && edit["value"].isBool())
                ((UISwitch *)control).on = edit["value"].asBool();
            if ([control isKindOfClass:UITextField.class] && edit["value"].isString()) {
                UITextField *input = (UITextField *)control;
                NSString *value = stringOf(edit["value"]);
                if (![input.text isEqualToString:value]) input.text = value;
            }
        }
    }
    if (options["hidden"].isNull()) return;
    NSMutableSet *hidden = [NSMutableSet set];
    for (const auto &key : options["hidden"].asArray()) [hidden addObject:stringOf(key)];
    NSMutableArray *visible = allCells.mutableCopy;
    for (NSString *key in fields) {
        UIControl *field = fields[key];
        BOOL hide = [hidden containsObject:key];
        if (hide) {
            [field resignFirstResponder];
            [visible removeObject:fieldCells[key]];
        }
        field.hidden = hide;
    }
    if ([visible isEqualToArray:cells]) return;
    // Update just the changed rows so an unrelated text field keeps its keyboard.
    NSMutableArray *removed = [NSMutableArray array], *added = [NSMutableArray array];
    for (NSUInteger i = 0; i < cells.count; i++)
        if (![visible containsObject:cells[i]]) [removed addObject:[NSIndexPath indexPathForRow:i inSection:0]];
    for (NSUInteger i = 0; i < visible.count; i++)
        if (![cells containsObject:visible[i]]) [added addObject:[NSIndexPath indexPathForRow:i inSection:0]];
    [self.tableView performBatchUpdates:^{
        self->cells = visible;
        [self.tableView deleteRowsAtIndexPaths:removed withRowAnimation:UITableViewRowAnimationFade];
        [self.tableView insertRowsAtIndexPaths:added withRowAnimation:UITableViewRowAnimationFade];
    } completion:nil];
}
- (void)update:(Call)reply {
    const auto &options = reply.options();
    if (!pending || !awaiting || pending->options()["id"].asString() != options["id"].asString()
        || revision != options["revision"].asNumber() || submission.has_value() != (options["kind"].asString() == "validate"))
        return reply.resolve(false);
    awaiting = NO;
    if (submission) {
        if (options["error"].isNull()) {
            reply.resolve(true);
            return [self finish:*submission];
        }
        submission.reset();
        self.navigationItem.rightBarButtonItem = nil;
        UILabel *message = [UILabel new];
        message.text = stringOf(options["error"]);
        message.textColor = UIColor.systemRedColor;
        message.font = [UIFont preferredFontForTextStyle:UIFontTextStyleBody];
        message.adjustsFontForContentSizeCategory = YES;
        message.numberOfLines = 0;
        CGFloat width = self.tableView.bounds.size.width;
        CGFloat height = [message sizeThatFits:CGSizeMake(width - 40, CGFLOAT_MAX)].height;
        UIView *header = [[UIView alloc] initWithFrame:CGRectMake(0, 0, width, height + 16)];
        message.frame = CGRectMake(20, 8, width - 40, height);
        message.autoresizingMask = UIViewAutoresizingFlexibleWidth;
        [header addSubview:message];
        self.tableView.tableHeaderView = header;
        self.tableView.contentOffset = CGPointMake(0, -self.tableView.adjustedContentInset.top);
        UIAccessibilityPostNotification(UIAccessibilityAnnouncementNotification, message.text);
        for (UIControl *field in fields.allValues) field.enabled = YES;
    } else [self applyChanges:options];
    [self validateFields];
    reply.resolve(true);
}
- (NSInteger)tableView:(UITableView *)table numberOfRowsInSection:(NSInteger)section {
    return cells.count;
}
- (CGFloat)tableView:(UITableView *)table heightForRowAtIndexPath:(NSIndexPath *)path {
    if ([cells[path.row] isKindOfClass:CBListCell.class]) return MAX(64, [UIFontMetrics.defaultMetrics scaledValueForValue:64]);
    return UITableViewAutomaticDimension;
}
- (UITableViewCell *)tableView:(UITableView *)table cellForRowAtIndexPath:(NSIndexPath *)path {
    return cells[path.row];
}
@end
