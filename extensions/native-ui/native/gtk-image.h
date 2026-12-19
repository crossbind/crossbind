// Included inside linux.cpp's private namespace.
// Only packaged images. Walk the validated components without following links,
// and decode on a worker with bounded input and output dimensions.
static GdkPixbuf *decodePicture(const std::string &path, GCancellable *cancel) {
    const auto root = std::filesystem::path(crossbind::app::paths().resources).parent_path() / "page";
    const int flags = O_RDONLY | O_CLOEXEC | O_NOFOLLOW | O_NONBLOCK;
    int fd = open(root.c_str(), flags | O_DIRECTORY);
    for (const auto &part : std::filesystem::path(path)) {
        if (fd < 0) return nullptr;
        int child = openat(fd, part.c_str(), flags);
        close(fd);
        fd = child;
    }
    if (fd < 0) return nullptr;
    struct stat st{};
    if (fstat(fd, &st) || !S_ISREG(st.st_mode) || st.st_size <= 0 || st.st_size > 8 * 1024 * 1024) {
        close(fd);
        return nullptr;
    }
    bool png = g_ascii_strcasecmp(path.c_str() + path.size() - 4, ".png") == 0;
    auto *loader = gdk_pixbuf_loader_new_with_type(png ? "png" : "jpeg", nullptr);
    if (!loader) { close(fd); return nullptr; }
    g_signal_connect(loader, "size-prepared", G_CALLBACK(+[](GdkPixbufLoader *loader, int w, int h, gpointer) {
        double scale = 384.0 / std::max(w, h);
        if (scale < 1) gdk_pixbuf_loader_set_size(loader, std::max(1, int(w * scale)), std::max(1, int(h * scale)));
    }), nullptr);
    guchar bytes[16384];
    auto left = st.st_size;
    while (left && !g_cancellable_is_cancelled(cancel)) {
        auto count = read(fd, bytes, std::min<size_t>(left, sizeof bytes));
        if (count <= 0 || !gdk_pixbuf_loader_write(loader, bytes, count, nullptr)) break;
        left -= count;
    }
    close(fd);
    GdkPixbuf *pixels = nullptr;
    if (gdk_pixbuf_loader_close(loader, nullptr) && !left) pixels = gdk_pixbuf_loader_get_pixbuf(loader);
    if (pixels) g_object_ref(pixels);
    g_object_unref(loader);
    return pixels;
}

struct GtkPicture {
    std::string path;
    GCancellable *request = nullptr;
    GdkPixbuf *pixels = nullptr;
    double radius = 0;

    void reset() {
        if (request) g_cancellable_cancel(request);
        g_clear_object(&request);
        g_clear_object(&pixels);
    }

    static gboolean draw(GtkWidget *widget, cairo_t *cr, gpointer data) {
        auto &picture = *static_cast<GtkPicture *>(data);
        auto *image = picture.pixels;
        if (!image) return TRUE;
        paint(image, picture.radius, cr, gtk_widget_get_allocated_width(widget), gtk_widget_get_allocated_height(widget));
        return TRUE;
    }

    static void paint(GdkPixbuf *image, double radius, cairo_t *cr, double w, double h) {
        double iw = gdk_pixbuf_get_width(image), ih = gdk_pixbuf_get_height(image);
        double r = std::min(radius, std::min(w, h) / 2);
        double scale = std::max(w / iw, h / ih);
        cairo_save(cr);
        if (r > 0) {
            cairo_arc(cr, w - r, r, r, -G_PI_2, 0);
            cairo_arc(cr, w - r, h - r, r, 0, G_PI_2);
            cairo_arc(cr, r, h - r, r, G_PI_2, G_PI);
            cairo_arc(cr, r, r, r, G_PI, 3 * G_PI_2);
            cairo_close_path(cr);
            cairo_clip(cr);
        }
        cairo_translate(cr, (w - iw * scale) / 2, (h - ih * scale) / 2);
        cairo_scale(cr, scale, scale);
        gdk_cairo_set_source_pixbuf(cr, image, 0, 0);
        cairo_paint(cr);
        cairo_restore(cr);
    }

    void set(GtkWidget *widget, const Value &props) {
        radius = props["appearance"]["borderRadius"].asNumber(props["radius"].asNumber());
        gtk_widget_queue_draw(widget);
        if (path == props["src"].asString()) return;
        reset();
        path = props["src"].asString();
        request = g_cancellable_new();
        // The task retains the widget, never the tree. Destruction and rebind
        // cancel the request before a stale result can reach the drawing code.
        auto *task = g_task_new(widget, request, +[](GObject *source, GAsyncResult *result, gpointer data) {
            auto *task = G_TASK(result);
            if (g_cancellable_is_cancelled(g_task_get_cancellable(task))) return;
            static_cast<GtkPicture *>(data)->pixels = static_cast<GdkPixbuf *>(g_task_propagate_pointer(task, nullptr));
            gtk_widget_queue_draw(GTK_WIDGET(source));
        }, this);
        g_task_set_task_data(task, g_strdup(path.c_str()), g_free);
        g_task_run_in_thread(task, +[](GTask *task, gpointer, gpointer data, GCancellable *cancel) {
            if (g_task_return_error_if_cancelled(task)) return;
            GdkPixbuf *image = nullptr;
            try { image = decodePicture(static_cast<char *>(data), cancel); }
            catch (const std::exception &) { /* A missing resource leaves the slot blank. */ }
            g_task_return_pointer(task, image, image ? g_object_unref : nullptr);
        });
        g_object_unref(task);
    }

    static GtkWidget *make() {
        auto *widget = gtk_image_new();
        auto *picture = new GtkPicture;
        g_object_set_data_full(G_OBJECT(widget), "cb-picture", picture, +[](gpointer data) {
            delete static_cast<GtkPicture *>(data);
        });
        g_signal_connect(widget, "draw", G_CALLBACK(draw), picture);
        g_signal_connect(widget, "destroy", G_CALLBACK(+[](GtkWidget *, gpointer data) {
            static_cast<GtkPicture *>(data)->reset();
        }), picture);
        return widget;
    }
};

// The list requests only the rows GTK prepares. Key by resource, not row
// number, so that late completions after a sort or patch cannot replace a
// different row's picture. Store only the small, clipped result.
struct GtkRowPictures {
    struct Key {
        std::string path;
        double radius;
        bool operator<(const Key &other) const {
            return path < other.path || (path == other.path && radius < other.radius);
        }
    };
    std::map<Key, std::shared_ptr<GdkPixbuf>> cache;
    std::set<Key> pending;
    GCancellable *cancel = g_cancellable_new();
    GtkRowPictures() = default;
    GtkRowPictures(const GtkRowPictures &) = delete;
    GtkRowPictures &operator=(const GtkRowPictures &) = delete;
    ~GtkRowPictures() {
        g_cancellable_cancel(cancel);
        g_object_unref(cancel);
    }

    GdkPixbuf *get(GtkTreeView *view, const Value &part) {
        Key key{part["src"].asString(), part["radius"].asNumber()};
        auto found = cache.find(key);
        if (found != cache.end()) return found->second.get();
        if (pending.size() >= 4 || !pending.insert(key).second) return nullptr;
        auto *task = g_task_new(view, cancel, +[](GObject *source, GAsyncResult *result, gpointer data) {
            auto *task = G_TASK(result);
            if (g_cancellable_is_cancelled(g_task_get_cancellable(task))) return;
            auto &self = *static_cast<GtkRowPictures *>(data);
            const auto &key = *static_cast<Key *>(g_task_get_task_data(task));
            self.pending.erase(key);
            auto *pixels = static_cast<GdkPixbuf *>(g_task_propagate_pointer(task, nullptr));
            // One bounded window has at most 450 rows. Drop old pages together.
            if (self.cache.size() >= 450) self.cache.clear();
            auto &item = self.cache[key];
            if (pixels) item.reset(pixels, g_object_unref);
            gtk_widget_queue_draw(GTK_WIDGET(source));
        }, this);
        g_task_set_task_data(task, new Key(std::move(key)), +[](gpointer p) { delete static_cast<Key *>(p); });
        g_task_run_in_thread(task, +[](GTask *task, gpointer, gpointer data, GCancellable *cancel) {
            if (g_task_return_error_if_cancelled(task)) return;
            const auto &key = *static_cast<Key *>(data);
            GdkPixbuf *image = nullptr;
            try { image = decodePicture(key.path, cancel); }
            catch (const std::exception &) { /* Render the row without an image. */ }
            GdkPixbuf *thumb = nullptr;
            if (image) {
                auto *surface = cairo_image_surface_create(CAIRO_FORMAT_ARGB32, 24, 24);
                auto *cr = cairo_create(surface);
                GtkPicture::paint(image, key.radius, cr, 24, 24);
                cairo_destroy(cr);
                thumb = gdk_pixbuf_get_from_surface(surface, 0, 0, 24, 24);
                cairo_surface_destroy(surface);
                g_object_unref(image);
            }
            g_task_return_pointer(task, thumb, thumb ? g_object_unref : nullptr);
        });
        g_object_unref(task);
        return nullptr;
    }
};
