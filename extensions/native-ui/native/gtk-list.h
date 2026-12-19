// Included inside linux.cpp's private namespace.
struct GtkPageList {
    Call owner;
    GtkWidget *scroll;
    GtkTreeView *table;
    GtkListStore *store;
    nativeui::DesktopList model;
    GtkRowPictures pictures;
    bool changing = false, loading = false;
    int pendingRow = -1;

    GtkWidget *menu = nullptr;
    int64_t actionRevision = -1;
    int actionIndex = -1;

    bool popup(GdkEventButton *button) {
        if (!menu || changing || !gtk_widget_get_mapped(scroll)) return false;
        GtkTreePath *path = nullptr;
        if (button) {
            if (!gdk_event_triggers_context_menu(reinterpret_cast<GdkEvent *>(button)) ||
                button->window != gtk_tree_view_get_bin_window(table) ||
                !gtk_tree_view_get_path_at_pos(table, int(button->x), int(button->y), &path, nullptr, nullptr, nullptr))
                return false;
        } else gtk_tree_view_get_cursor(table, &path, nullptr);
        if (!path) return false;
        actionIndex = gtk_tree_path_get_indices(path)[0];
        actionRevision = model.revision;
        GdkRectangle cell;
        gtk_tree_view_get_background_area(table, path, nullptr, &cell);
        gtk_tree_path_free(path);
        if (button) gtk_menu_popup_at_pointer(GTK_MENU(menu), reinterpret_cast<GdkEvent *>(button));
        else {
            auto *event = gtk_get_current_event();
            gtk_menu_popup_at_rect(GTK_MENU(menu), gtk_tree_view_get_bin_window(table), &cell,
                GDK_GRAVITY_SOUTH_WEST, GDK_GRAVITY_NORTH_WEST, event);
            if (event) gdk_event_free(event);
        }
        return true;
    }

    void setupActions() {
        const auto &actions = owner.options()["actions"].asArray();
        if (actions.empty()) return;
        menu = gtk_menu_new();
        g_object_set_data_full(G_OBJECT(table), "cb-actions", g_object_ref_sink(menu), +[](gpointer data) {
            gtk_widget_destroy(GTK_WIDGET(data));
            g_object_unref(data);
        });
        for (size_t i = 0; i < actions.size(); ++i) {
            auto *item = gtk_menu_item_new_with_label(actions[i]["title"].asString().c_str());
            g_object_set_data(G_OBJECT(item), "cb-action", GUINT_TO_POINTER(i));
            g_signal_connect_object(item, "activate", G_CALLBACK(+[](GtkMenuItem *choice, gpointer widget) {
                auto *list = static_cast<GtkPageList *>(g_object_get_data(G_OBJECT(widget), "cb-list"));
                if (!list || !gtk_widget_get_mapped(GTK_WIDGET(widget)) || list->changing) return;
                int index = list->actionIndex;
                list->actionIndex = -1;
                auto &state = list->model;
                if (list->actionRevision != state.revision || index < 0 || size_t(index) >= state.rows.size()) return;
                auto n = GPOINTER_TO_UINT(g_object_get_data(G_OBJECT(choice), "cb-action"));
                const auto &action = list->owner.options()["actions"].asArray().at(n);
                list->owner.send(Value::Object{{"kind", "action"}, {"action", action["id"]}, {"id", state.rows[index]["id"]},
                    {"index", double(state.first + index)}, {"revision", double(state.revision)}});
            }), table, GConnectFlags(0));
            gtk_menu_shell_append(GTK_MENU_SHELL(menu), item);
        }
        gtk_widget_show_all(menu);
        g_signal_connect(table, "button-press-event", G_CALLBACK(+[](GtkWidget *, GdkEventButton *event, gpointer data) -> gboolean {
            return static_cast<GtkPageList *>(data)->popup(event);
        }), this);
        g_signal_connect(table, "popup-menu", G_CALLBACK(+[](GtkWidget *, gpointer data) -> gboolean {
            return static_cast<GtkPageList *>(data)->popup(nullptr);
        }), this);
    }

    int selectedIndex() const {
        GtkTreeIter iter;
        if (!gtk_tree_selection_get_selected(gtk_tree_view_get_selection(table), nullptr, &iter)) return -1;
        unsigned index;
        gtk_tree_model_get(GTK_TREE_MODEL(store), &iter, 1, &index, -1);
        return index < model.rows.size() ? int(index) : -1;
    }

    void selected() {
        if (changing || !gtk_widget_get_mapped(scroll)) return;
        const int index = selectedIndex();
        if (index < 0) return;
        owner.send(Value::Object{{"kind", "select"}, {"id", model.rows[index]["id"]},
            {"index", double(model.first + index)}, {"revision", double(model.revision)}});
    }

    void scrolled(GtkAdjustment *adjustment) {
        if (changing || pendingRow >= 0 || loading || !gtk_widget_get_mapped(scroll)) return;
        auto value = gtk_adjustment_get_value(adjustment);
        auto end = gtk_adjustment_get_upper(adjustment) - gtk_adjustment_get_page_size(adjustment);
        if (end <= 0) return;
        bool older = model.before && value < 8 * 32;
        if (!older && !(model.after && value >= end - 8 * 32)) return;
        loading = true;
        owner.send(Value::Object{{"kind", older ? "older" : "newer"}, {"revision", double(model.revision)}});
    }

    void create() {
        store = gtk_list_store_new(2, G_TYPE_STRING, G_TYPE_UINT);
        table = GTK_TREE_VIEW(gtk_tree_view_new_with_model(GTK_TREE_MODEL(store)));
        g_object_unref(store);
        auto *label = gtk_cell_renderer_text_new();
        g_object_set(label, "height", 32, "ellipsize", PANGO_ELLIPSIZE_END, nullptr);
        g_object_set_data(G_OBJECT(table), "cb-list", this);
        auto *icon = gtk_cell_renderer_pixbuf_new();
        gtk_cell_renderer_set_fixed_size(icon, 32, 32);
        auto *column = gtk_tree_view_column_new_with_attributes("Title", icon, nullptr);
        gtk_tree_view_column_pack_start(column, label, TRUE);
        gtk_tree_view_column_add_attribute(column, label, "text", 0);
        gtk_tree_view_column_set_cell_data_func(column, icon, +[](GtkTreeViewColumn *column, GtkCellRenderer *cell,
            GtkTreeModel *store, GtkTreeIter *iter, gpointer) {
            auto *view = gtk_tree_view_column_get_tree_view(column);
            auto *list = view ? static_cast<GtkPageList *>(g_object_get_data(G_OBJECT(view), "cb-list")) : nullptr;
            unsigned index = 0;
            gtk_tree_model_get(store, iter, 1, &index, -1);
            const Value *image = nullptr;
            if (list && index < list->model.rows.size()) {
                const auto &parts = list->model.rows[index]["parts"];
                if (!parts.isNull()) for (const auto &part : parts.asArray())
                    if (part["type"].asString() == "image") { image = &part; break; }
            }
            auto *pixels = image ? list->pictures.get(list->table, *image) : nullptr;
            g_object_set(cell, "visible", image != nullptr, "pixbuf", pixels, nullptr);
        }, nullptr, nullptr);
        gtk_tree_view_column_set_sizing(column, GTK_TREE_VIEW_COLUMN_FIXED);
        gtk_tree_view_append_column(table, column);
        gtk_tree_view_set_fixed_height_mode(table, TRUE);
        gtk_tree_view_set_headers_visible(table, FALSE);
        // A new window changes the adjustment's range. Ignore its intermediate
        // scrolls until the new rows have been allocated and positioned.
        g_signal_connect_after(table, "size-allocate", G_CALLBACK(+[](GtkWidget *widget, GtkAllocation *, gpointer data) {
            auto &list = *static_cast<GtkPageList *>(data);
            if (list.pendingRow < 0) return;
            auto *path = gtk_tree_path_new_from_indices(list.pendingRow, -1);
            auto *offset = gtk_scrollable_get_vadjustment(GTK_SCROLLABLE(widget));
            GdkRectangle rect;
            gtk_tree_view_get_background_area(list.table, path, nullptr, &rect);
            gtk_adjustment_set_value(offset, gtk_adjustment_get_value(offset) + rect.y);
            gtk_tree_path_free(path);
            list.pendingRow = -1;
        }), this);
        gtk_tree_view_set_enable_search(table, FALSE);
        setupActions();
        accessible(GTK_WIDGET(table), owner.options()["label"].asString());
        gtk_container_add(GTK_CONTAINER(scroll), GTK_WIDGET(table));
        gtk_scrolled_window_set_policy(GTK_SCROLLED_WINDOW(scroll), GTK_POLICY_NEVER, GTK_POLICY_AUTOMATIC);
        g_signal_connect(gtk_tree_view_get_selection(table), "changed", G_CALLBACK(+[](GtkTreeSelection *, gpointer data) {
            static_cast<GtkPageList *>(data)->selected();
        }), this);
        g_signal_connect_object(gtk_scrolled_window_get_vadjustment(GTK_SCROLLED_WINDOW(scroll)), "value-changed",
            G_CALLBACK(+[](GtkAdjustment *a, gpointer widget) {
                static_cast<GtkPageList *>(g_object_get_data(G_OBJECT(widget), "cb-list"))->scrolled(a);
            }), scroll, GConnectFlags(0));
        g_object_set_data(G_OBJECT(scroll), "cb-list", this);
        g_signal_connect(table, "destroy", G_CALLBACK(+[](GtkWidget *view, gpointer data) {
            g_object_set_data(G_OBJECT(view), "cb-list", nullptr);
            g_object_set_data(G_OBJECT(view), "cb-actions", nullptr);
            g_signal_handlers_disconnect_by_data(gtk_tree_view_get_selection(GTK_TREE_VIEW(view)), data);
            g_signal_handlers_disconnect_by_data(view, data);
        }), this);
    }

    bool apply(const Value &options, bool initial) {
        GtkTreePath *top = nullptr;
        gtk_tree_view_get_visible_range(table, &top, nullptr);
        double position = top ? gtk_tree_path_get_indices(top)[0] : 0;
        if (top) gtk_tree_path_free(top);
        std::vector<size_t> changes;
        int selection = selectedIndex();
        if (!model.apply(options, initial, position, selection, changes)) return false;
        changing = true;
        GtkTreeIter iter;
        if (changes.empty()) {
            actionIndex = -1;
            if (menu) gtk_menu_popdown(GTK_MENU(menu));
            gtk_list_store_clear(store);
            for (size_t i = 0; i < model.rows.size(); ++i)
                gtk_list_store_insert_with_values(store, &iter, -1, 0, model.title(i).c_str(), 1, unsigned(i), -1);
            if (selection >= 0) {
                auto *path = gtk_tree_path_new_from_indices(selection, -1);
                gtk_tree_view_set_cursor(table, path, nullptr, FALSE);
                gtk_tree_path_free(path);
            }
            pendingRow = model.rows.empty() ? -1 : std::clamp(int(position), 0, int(model.rows.size() - 1));
            gtk_widget_queue_resize(GTK_WIDGET(table));
            loading = false;
        } else for (auto index : changes) {
            if (gtk_tree_model_iter_nth_child(GTK_TREE_MODEL(store), &iter, nullptr, int(index)))
                gtk_list_store_set(store, &iter, 0, model.title(index).c_str(), -1);
        }
        changing = false;
        return true;
    }
};
