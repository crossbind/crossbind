// Included after gtk-anchors.h. The dialog owns the form and its signal data.
struct GtkSheet {
    Call owner;
    GtkWidget *dialog, *message;
    nativeui::DesktopForm form;
    std::map<std::string, GtkWidget *> inputs;
    std::vector<GtkWidget *> buttons;
    bool writing = false;

    GtkSheet(Call call, GtkWidget *widget) : owner(call), dialog(widget), form(call.options()) {}

    void finish(Value result) {
        auto call = owner;
        gtk_widget_destroy(dialog);
        call.resolve(result);
    }

    void refresh() {
        writing = true;
        for (const auto &[id, input] : inputs) {
            const auto &field = form.fields.at(id);
            gtk_widget_set_visible(input, !field.hidden);
            gtk_widget_set_sensitive(input, form.submission.isNull());
            if (field.value.isBool())
                gtk_toggle_button_set_active(GTK_TOGGLE_BUTTON(input), field.value.asBool());
            else if (field.value.asString() != gtk_entry_get_text(GTK_ENTRY(input)))
                gtk_entry_set_text(GTK_ENTRY(input), field.value.asString().c_str());
        }
        gtk_label_set_text(GTK_LABEL(message), form.error.c_str());
        const bool ready = form.ready();
        for (auto button : buttons) gtk_widget_set_sensitive(button, ready);
        writing = false;
    }

    void changed(GtkWidget *input) {
        if (writing) return;
        Value event;
        if (!input) event = form.change();
        else {
            auto id = static_cast<const char *>(g_object_get_data(G_OBJECT(input), "field"));
            Value value = GTK_IS_ENTRY(input) ? Value(gtk_entry_get_text(GTK_ENTRY(input)))
                : Value(bool(gtk_toggle_button_get_active(GTK_TOGGLE_BUTTON(input))));
            event = form.change(id, value);
        }
        refresh();
        if (!event.isNull()) owner.send(event);
    }

    void submit(GtkWidget *button) {
        if (!form.ready()) return;
        auto event = form.submit(static_cast<const char *>(g_object_get_data(G_OBJECT(button), "field")));
        if (event.isNull()) return finish(form.submission);
        refresh();
        owner.send(event);
    }

    void build(GtkWidget *content) {
        auto *scroll = gtk_scrolled_window_new(nullptr, nullptr);
        gtk_scrolled_window_set_policy(GTK_SCROLLED_WINDOW(scroll), GTK_POLICY_NEVER, GTK_POLICY_AUTOMATIC);
        auto *body = gtk_box_new(GTK_ORIENTATION_VERTICAL, 8);
        gtk_container_add(GTK_CONTAINER(scroll), body);
        gtk_box_pack_start(GTK_BOX(content), scroll, TRUE, TRUE, 4);
        message = gtk_label_new(nullptr);
        accessible(message, "Validation");
        gtk_label_set_line_wrap(GTK_LABEL(message), TRUE);
        gtk_box_pack_start(GTK_BOX(content), message, FALSE, FALSE, 4);
        for (const auto &part : form.options["content"].asArray()) {
            const auto &kind = part["type"].asString();
            const auto title = nativeui::sheetLabel(part).asString();
            GtkWidget *widget;
            if (kind == "row" || kind == "text") {
                widget = gtk_label_new(title.c_str());
                gtk_label_set_xalign(GTK_LABEL(widget), 0);
                gtk_label_set_line_wrap(GTK_LABEL(widget), TRUE);
                if (kind == "text" && part["bold"].asBool()) {
                    auto *markup = g_markup_printf_escaped("<b>%s</b>", title.c_str());
                    gtk_label_set_markup(GTK_LABEL(widget), markup);
                    g_free(markup);
                }
            } else {
                const auto &id = part["id"].asString();
                if (kind == "button") {
                    widget = gtk_button_new_with_label(title.c_str());
                    buttons.push_back(widget);
                    g_signal_connect(widget, "clicked", G_CALLBACK(+[](GtkWidget *button, gpointer data) {
                        static_cast<GtkSheet *>(data)->submit(button);
                    }), this);
                } else {
                    if (kind == "input") {
                        widget = gtk_entry_new();
                        gtk_entry_set_placeholder_text(GTK_ENTRY(widget), title.c_str());
                        gtk_entry_set_activates_default(GTK_ENTRY(widget), TRUE);
                    } else widget = gtk_check_button_new_with_label(title.c_str());
                    inputs.emplace(id, widget);
                    g_signal_connect(widget, kind == "input" ? "changed" : "toggled", G_CALLBACK(+[](GtkWidget *input, gpointer data) {
                        static_cast<GtkSheet *>(data)->changed(input);
                    }), this);
                }
                g_object_set_data_full(G_OBJECT(widget), "field", g_strdup(id.c_str()), g_free);
                accessible(widget, title);
            }
            gtk_box_pack_start(GTK_BOX(body), widget, FALSE, FALSE, 0);
        }
        if (!buttons.empty()) {
            gtk_widget_set_can_default(buttons.front(), TRUE);
            gtk_window_set_default(GTK_WINDOW(dialog), buttons.front());
        }
        g_signal_connect(dialog, "response", G_CALLBACK(+[](GtkDialog *, int, gpointer data) {
            static_cast<GtkSheet *>(data)->finish({});
        }), this);
        gtk_widget_show_all(dialog);
        changed(nullptr);
    }
};

void updateSheet(Call call) {
    auto host = crossbind::windowOf(call.page().windowId());
    auto dialog = host ? g_object_get_data(G_OBJECT(host->native()), "cb-ui-choices") : nullptr;
    auto sheet = dialog ? static_cast<GtkSheet *>(g_object_get_data(G_OBJECT(dialog), "cb-form")) : nullptr;
    if (!sheet || sheet->owner.page().id() != call.page().id()) return call.resolve(false);
    using Reply = nativeui::DesktopForm::Reply;
    auto reply = sheet->form.reply(call.options());
    if (reply == Reply::stale) return call.resolve(false);
    if (reply == Reply::invalid) return call.reject("native-ui: invalid form field");
    call.resolve(true);
    if (reply == Reply::finish) return sheet->finish(sheet->form.submission);
    sheet->refresh();
}
