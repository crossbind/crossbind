// The sign-in's return on Windows and Linux, whose zip and tarball register no scheme: a port of this device's loopback
// that the system picks, on 127.0.0.1 alone, as RFC 8252 7.3 has it. Each connection is read on a thread of its own, as
// a browser may open one it sends nothing on, for a few seconds at most; a GET of /signed-in goes to the listener's took,
// which answers the browser with the words of how the sign-in ended, and any other request gets 404.
#if defined(_WIN32)
#if !defined(NOMINMAX)
#define NOMINMAX
#endif
#include <winsock2.h>
#include <ws2tcpip.h>
#else
#include <netinet/in.h>
#include <poll.h>
#include <sys/socket.h>
#include <unistd.h>

#include <cerrno>
#include <cstring>
#endif

#include "preview.h"

#include <atomic>
#include <memory>
#include <stdexcept>
#include <thread>

namespace preview {
namespace {

// A request's head is read no further than this, nor for longer than this.
constexpr std::size_t MAX_HEAD_BYTES = 8192;
constexpr int READ_SECONDS = 10;
// How often the listener looks whether it was closed.
constexpr int POLL_MS = 250;
constexpr int BACKLOG = 8;

#if defined(_WIN32)
using Socket = SOCKET;
using AddressSize = int;
const Socket NO_SOCKET = INVALID_SOCKET;
constexpr int SEND_FLAGS = 0;

void closeSocket(Socket socket) { closesocket(socket); }
std::string lastError() { return "Winsock's error " + std::to_string(WSAGetLastError()); }

// Winsock, started once for the process: it counts its starts, and nothing here ends it.
bool isNetworkReady() {
    static const bool isStarted = [] {
        WSADATA data;
        return WSAStartup(MAKEWORD(2, 2), &data) == 0;
    }();
    return isStarted;
}

// A socket no process the app starts inherits.
Socket openSocket() { return WSASocketW(AF_INET, SOCK_STREAM, IPPROTO_TCP, nullptr, 0, WSA_FLAG_OVERLAPPED | WSA_FLAG_NO_HANDLE_INHERIT); }
Socket acceptOn(Socket listener) { return accept(listener, nullptr, nullptr); }

// Whether a connection waits: 1, 0 after the time given, or -1 for a listener that broke.
int waiting(Socket socket, int ms) {
    WSAPOLLFD polled{socket, POLLRDNORM, 0};
    const int ready = WSAPoll(&polled, 1, ms);
    return ready < 0 ? -1 : ready;
}

// No other process takes the port, as SO_REUSEADDR would let one.
void ownPort(Socket socket) {
    const BOOL isExclusive = TRUE;
    setsockopt(socket, SOL_SOCKET, SO_EXCLUSIVEADDRUSE, reinterpret_cast<const char *>(&isExclusive), sizeof isExclusive);
}

void limitTime(Socket socket) {
    const DWORD ms = READ_SECONDS * 1000;
    setsockopt(socket, SOL_SOCKET, SO_RCVTIMEO, reinterpret_cast<const char *>(&ms), sizeof ms);
    setsockopt(socket, SOL_SOCKET, SO_SNDTIMEO, reinterpret_cast<const char *>(&ms), sizeof ms);
}

void endWrites(Socket socket) { shutdown(socket, SD_SEND); }
#else
using Socket = int;
using AddressSize = socklen_t;
const Socket NO_SOCKET = -1;
// A browser gone before its answer ends the write, not the app.
constexpr int SEND_FLAGS = MSG_NOSIGNAL;

void closeSocket(Socket socket) { close(socket); }
std::string lastError() { return std::strerror(errno); }
bool isNetworkReady() { return true; }
Socket openSocket() { return socket(AF_INET, SOCK_STREAM | SOCK_CLOEXEC, 0); }
Socket acceptOn(Socket listener) { return accept4(listener, nullptr, nullptr, SOCK_CLOEXEC); }

int waiting(Socket socket, int ms) {
    pollfd polled{socket, POLLIN, 0};
    const int ready = poll(&polled, 1, ms);
    return ready < 0 && errno != EINTR ? -1 : (ready > 0 ? 1 : 0);
}

void ownPort(Socket) {}

void limitTime(Socket socket) {
    const timeval time{READ_SECONDS, 0};
    setsockopt(socket, SOL_SOCKET, SO_RCVTIMEO, &time, sizeof time);
    setsockopt(socket, SOL_SOCKET, SO_SNDTIMEO, &time, sizeof time);
}

void endWrites(Socket socket) { shutdown(socket, SHUT_WR); }
#endif

// A connection, closed as the last copy of its answer lets go of it, which answers it once.
struct Connection {
    explicit Connection(Socket socket) : socket(socket) {}
    ~Connection() { closeSocket(socket); }
    Connection(const Connection &) = delete;
    Connection &operator=(const Connection &) = delete;

    const Socket socket;
    std::atomic<bool> isAnswered{false};
};

std::string escapedHtml(const std::string &text) {
    std::string out;
    for (const char c : text) {
        if (c == '&') out += "&amp;";
        else if (c == '<') out += "&lt;";
        else if (c == '>') out += "&gt;";
        else if (c == '"') out += "&quot;";
        else out += c;
    }
    return out;
}

// A page of these words, which loads nothing and sends nothing on, the connection's answer.
void respond(Connection &connection, int status, const std::string &reason, const std::string &words) {
    if (connection.isAnswered.exchange(true)) return;
    const std::string body = "<!doctype html><html lang=\"" + wordsLanguage() + "\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width\">"
                             "<meta name=\"color-scheme\" content=\"light dark\"><title>crossbind</title>"
                             "<style>body{font:17px/1.5 system-ui,sans-serif;margin:4em auto;max-width:32em;padding:0 1em}</style><p dir=\"auto\">"
                             + escapedHtml(words) + "</p></html>\n";
    const std::string sent = "HTTP/1.1 " + std::to_string(status) + " " + reason + "\r\nContent-Type: text/html; charset=utf-8\r\nContent-Length: "
                             + std::to_string(body.size())
                             + "\r\nCache-Control: no-store\r\nReferrer-Policy: no-referrer\r\nContent-Security-Policy: default-src 'none'; style-src "
                               "'unsafe-inline'\r\nConnection: close\r\n\r\n"
                             + body;
    for (std::size_t at = 0; at < sent.size();) {
        const auto count = send(connection.socket, sent.data() + at, static_cast<int>(sent.size() - at), SEND_FLAGS);
        if (count <= 0) return;
        at += static_cast<std::size_t>(count);
    }
    endWrites(connection.socket);
}

// The request's head, its blank line read as well, which a close with bytes unread would answer with a reset that the
// browser takes for no answer; "" for none within its time or its size.
std::string headOf(Socket socket) {
    std::string head;
    char bytes[1024];
    while (head.find("\r\n\r\n") == std::string::npos) {
        if (head.size() > MAX_HEAD_BYTES) return "";
        const auto count = recv(socket, bytes, sizeof bytes, 0);
        if (count <= 0) return "";
        head.append(bytes, static_cast<std::size_t>(count));
    }
    return head;
}

using Took = std::function<void(std::string query, Answer answer)>;

void serve(std::shared_ptr<Connection> connection, std::shared_ptr<Took> took) {
    const std::string head = headOf(connection->socket);
    const std::string line = head.substr(0, head.find("\r\n"));
    const std::size_t first = line.find(' ');
    const std::size_t second = first == std::string::npos ? std::string::npos : line.find(' ', first + 1);
    const std::string target = second == std::string::npos ? "" : line.substr(first + 1, second - first - 1);
    const std::size_t mark = target.find('?');
    if (line.substr(0, first) != "GET" || target.substr(0, mark) != "/signed-in") {
        respond(*connection, 404, "Not Found", "crossbind: there is nothing here.");
        return;
    }
    (*took)(mark == std::string::npos ? "" : target.substr(mark + 1), [connection](const std::string &words) { respond(*connection, 200, "OK", words); });
}

// The listener, which its thread and close() share.
struct Listening {
    Socket socket = NO_SOCKET;
    std::atomic<bool> isClosed{false};
};

void listenFor(std::shared_ptr<Listening> listening, std::shared_ptr<Took> took) {
    while (!listening->isClosed) {
        const int ready = waiting(listening->socket, POLL_MS);
        if (ready < 0 || listening->isClosed) break;
        if (ready == 0) continue;
        const Socket accepted = acceptOn(listening->socket);
        if (accepted == NO_SOCKET) continue;
        limitTime(accepted);
        std::thread(serve, std::make_shared<Connection>(accepted), took).detach();
    }
    closeSocket(listening->socket);
}

}  // namespace

Listener listenOnLoopback(std::function<void(std::string query, Answer answer)> took) {
    if (!isNetworkReady()) throw std::runtime_error(lastError());
    auto listening = std::make_shared<Listening>();
    listening->socket = openSocket();
    if (listening->socket == NO_SOCKET) throw std::runtime_error(lastError());
    ownPort(listening->socket);
    sockaddr_in address{};
    address.sin_family = AF_INET;
    address.sin_addr.s_addr = htonl(INADDR_LOOPBACK);
    address.sin_port = 0;
    AddressSize size = sizeof address;
    if (bind(listening->socket, reinterpret_cast<const sockaddr *>(&address), sizeof address) != 0 || listen(listening->socket, BACKLOG) != 0
        || getsockname(listening->socket, reinterpret_cast<sockaddr *>(&address), &size) != 0) {
        const std::string why = lastError();
        closeSocket(listening->socket);
        throw std::runtime_error(why);
    }
    std::thread(listenFor, listening, std::make_shared<Took>(std::move(took))).detach();
    return Listener{ntohs(address.sin_port), [listening] { listening->isClosed = true; }};
}

}  // namespace preview
