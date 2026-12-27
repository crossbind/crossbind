#ifndef _WAITING_H
#define _WAITING_H

#include <chrono>
#include <curl/curl.h>
#include <fstream>
#include <iterator>
#include <string>
#include <thread>

// C++ that waits in functions with ordinary names: the build links with -sJSPI, and the page calls them through the
// worker.
class Waiting {
public:
  static int add(int a, int b) { return a + b; }

  // What `url` answers, or curl's error.
  static std::string get(std::string url) {
    std::string text;
    CURL *curl = curl_easy_init();
    curl_easy_setopt(curl, CURLOPT_URL, url.c_str());
    curl_easy_setopt(curl, CURLOPT_WRITEDATA, &text);
    curl_easy_setopt(curl, CURLOPT_WRITEFUNCTION, +[](char *data, size_t, size_t size, void *to) {
      static_cast<std::string *>(to)->append(data, size);
      return size;
    });
    const CURLcode code = curl_easy_perform(curl);
    curl_easy_cleanup(curl);
    return code == CURLE_OK ? text : curl_easy_strerror(code);
  }

  // What a thread of its own says after that many milliseconds.
  static int askThread(int ms, int answer) {
    int said = 0;
    std::thread([&] {
      std::this_thread::sleep_for(std::chrono::milliseconds(ms));
      said = answer;
    }).join();
    return said;
  }

  // What the file holds once `text` is at its end.
  static std::string note(std::string path, std::string text) {
    std::ofstream(path, std::ios::app) << text;
    std::ifstream file(path);
    return {std::istreambuf_iterator<char>(file), std::istreambuf_iterator<char>()};
  }
};

#endif
