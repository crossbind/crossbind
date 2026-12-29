// Checks a list of an update of the page as the app does. Its arguments: the folder of the update, the list's name, the
// public key, the app's id and its target. Prints the version and the files, or why the app does not take it.
#include "../native/page_list.h"

#include <cstdio>
#include <exception>
#include <filesystem>
#include <fstream>
#include <iterator>

using namespace crossbind::updater;

int main(int, char **argv) {
    const std::filesystem::path folder = argv[1];
    std::ifstream in(folder / argv[2], std::ios::binary);
    const std::string text((std::istreambuf_iterator<char>(in)), std::istreambuf_iterator<char>());
    try {
        const PageList list = pageListOf(text, keyOf(argv[3]), argv[4], argv[5]);
        std::printf("%s\n", list.version.c_str());
        for (const PageFile &file : list.files) {
            const std::filesystem::path place = folder / file.hash;
            const bool isThere = std::filesystem::file_size(place) == file.size && hasHash(file, sha512OfFile(place));
            std::printf("%s %s\n", isThere ? "has" : "lacks", file.path.c_str());
        }
    } catch (const std::exception &error) {
        std::printf("%s\n", error.what());
    }
}
