// Keep both implementations in one addon. The Rust producer owns the original C names.
#define probe_add cpp_add
#define probe_copy cpp_copy
#define probe_free cpp_free
#include "../platform-abi/producer.cpp"
