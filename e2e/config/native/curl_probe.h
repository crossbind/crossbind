#ifndef _CURL_PROBE_H
#define _CURL_PROBE_H

#include <string>

// curl_easy_perform cases against the server in e2e/config/curl-probe-server.mjs, one report
// line per case. run waits inside C++: suspended with -sJSPI, else on a request that keeps its thread, which only a worker allows.
class CurlProbe {
public:
  static std::string run(std::string base, std::string deadUrl);
};

#endif
