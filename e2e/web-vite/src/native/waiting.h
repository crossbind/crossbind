#ifndef _WAITING_H
#define _WAITING_H

#include <cpl_http.h>

#include <fstream>
#include <iterator>
#include <string>

// C++ that waits for the browser in functions with ordinary names: the build links with -sJSPI, and the page
// calls them through the worker.
class Waiting {
public:
  static int add(int a, int b) { return a + b; }

  // What `url` answers within that many seconds, or curl's error.
  static std::string get(std::string url, std::string seconds) {
    const std::string timeout = "TIMEOUT=" + seconds;
    const char *options[] = {timeout.c_str(), nullptr};
    CPLHTTPResult *answer = CPLHTTPFetch(url.c_str(), options);
    const std::string text = answer->pszErrBuf
        ? answer->pszErrBuf
        : std::string(reinterpret_cast<const char *>(answer->pabyData), answer->nDataLen);
    CPLHTTPDestroyResult(answer);
    return text;
  }

  // What the file holds once `text` is at its end.
  static std::string note(std::string path, std::string text) {
    std::ofstream(path, std::ios::app) << text;
    std::ifstream file(path);
    return {std::istreambuf_iterator<char>(file), std::istreambuf_iterator<char>()};
  }
};

#endif
