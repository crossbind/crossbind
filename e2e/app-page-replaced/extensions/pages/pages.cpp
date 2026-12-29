// The app's own page with every "first" of its index.html, version.js and version.json made "second", in the app's data
// folder. pages.use shows it, or the app's own again, and pages.next has the app's next start show it from the start on.
#include "crossbind/app.h"
#include "crossbind/extension.h"

#include <filesystem>
#include <fstream>
#include <sstream>
#include <string>

namespace {

namespace fs = std::filesystem;

fs::path pathOf(const std::string &text) { return fs::path(std::u8string(text.begin(), text.end())); }
fs::path dataFolder() { return pathOf(crossbind::app::paths().data); }
fs::path nextFile() { return dataFolder() / "next"; }

std::string secondPage() {
    const fs::path own = pathOf(crossbind::app::paths().resources).parent_path() / "page";
    const fs::path second = dataFolder() / "second page";
    fs::remove_all(second);
    fs::copy(own, second, fs::copy_options::recursive);
    for (const char *name : {"index.html", "version.js", "version.json"}) {
        std::ostringstream read;
        read << std::ifstream(own / name, std::ios::binary).rdbuf();
        std::string text = read.str();
        for (size_t at; (at = text.find("first")) != std::string::npos;) text.replace(at, 5, "second");
        fs::remove(second / name);
        std::ofstream(second / name, std::ios::binary) << text;
    }
    const std::u8string path = second.u8string();
    return std::string(path.begin(), path.end());
}

}  // namespace

void crossbind_extension_pages(crossbind::Registry &registry) {
    // The launch is the app's by then, and no window is open yet.
    registry.onStart([] {
        if (fs::remove(nextFile())) crossbind::usePage(secondPage());
    });
    registry.function("pages.nativePart", [](crossbind::Call call) { call.resolve(crossbind::nativePart()); });
    registry.function("pages.use", [](crossbind::Call call) {
        const std::string page = call.options()["page"].asString();
        crossbind::usePage(page == "second" ? secondPage() : page);
        call.resolve();
    });
    registry.function("pages.next", [](crossbind::Call call) {
        std::ofstream(nextFile()) << "second";
        call.resolve();
    });
}
