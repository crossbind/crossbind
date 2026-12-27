#include <emscripten.h>
#include <emscripten/bind.h>
#include <emscripten/wasmfs.h>

// The browser answers for OPFS with promises, which take a thread to wait for, or JSPI.
#if defined(__EMSCRIPTEN_PTHREADS__) || defined(CROSSBIND_JSPI)
void crossbind_init_opfs() {
  backend_t opfs_backend = wasmfs_create_opfs_backend();
  wasmfs_create_directory("/opfs", 0777, opfs_backend);
}

EMSCRIPTEN_BINDINGS(Browser) {
#ifdef __EMSCRIPTEN_PTHREADS__
  emscripten::function("crossbind_init_opfs", &crossbind_init_opfs);
#else
  emscripten::function("crossbind_init_opfs_async", &crossbind_init_opfs, emscripten::async());
#endif
};
#endif
