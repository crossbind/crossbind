// Fastly Compute ABI v1, freestanding wasm32-wasip1. No WASI component adapter.
using Word = unsigned;
#define HOST(module, name) __attribute__((import_module(module), import_name(name)))
extern "C" {
HOST("fastly_abi", "init") Word init(unsigned long long);
HOST("fastly_http_req", "body_downstream_get") Word incoming(Word*, Word*);
HOST("fastly_http_req", "method_get") Word method(Word, char*, Word, Word*);
HOST("fastly_http_body", "read") Word readBody(Word, char*, Word, Word*);
HOST("fastly_http_body", "new") Word newBody(Word*);
HOST("fastly_http_body", "write") Word writeBody(Word, const char*, Word, Word, Word*);
HOST("fastly_http_resp", "new") Word newResponse(Word*);
HOST("fastly_http_resp", "status_set") Word status(Word, unsigned short);
HOST("fastly_http_resp", "send_downstream") Word send(Word, Word, Word);
}

static void check(Word result) {
    if (result != 0) __builtin_trap();
}

static void reply(unsigned short code, const char* bytes, Word size) {
    Word response, body;
    check(newResponse(&response));
    check(status(response, code));
    check(newBody(&body));
    while (size) {
        Word n;
        check(writeBody(body, bytes, size, 0, &n));
        if (!n || n > size) __builtin_trap();
        bytes += n;
        size -= n;
    }
    check(send(response, body, 0));
}

extern "C" void _start() {
    Word request, body, length;
    check(init(1));
    check(incoming(&request, &body));
    char verb[32];
    if (method(request, verb, sizeof verb, &length) || length != 4 ||
        verb[0] != 'P' || verb[1] != 'O' || verb[2] != 'S' || verb[3] != 'T') {
        return reply(405, "Expected POST", 13);
    }
    // A single read can return only part of a request. Probe one byte past the limit.
    char bytes[4097];
    Word used = 0;
    while (used < sizeof bytes) {
        Word n;
        check(readBody(body, bytes + used, sizeof bytes - used, &n));
        if (!n) break;
        if (n > sizeof bytes - used) __builtin_trap();
        used += n;
    }
    if (used == sizeof bytes) return reply(413, "Body too large", 14);
    for (Word i = 0; i < used / 2; ++i) {
        const char saved = bytes[i];
        bytes[i] = bytes[used - 1 - i];
        bytes[used - 1 - i] = saved;
    }
    reply(200, bytes, used);
}
