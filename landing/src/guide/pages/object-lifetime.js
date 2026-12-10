export default {
    slug: 'object-lifetime',
    title: 'Object lifetime',
    description: 'When the C++ and Rust objects JavaScript holds are freed, when to free one yourself, and what stays for C++ to free.',
    lede: 'An object crossbind hands to JavaScript is freed when the garbage collector reclaims its last handle, and `.delete()` frees it at once. Most objects need nothing more: call `.delete()` for the few that hold a lot of memory or a resource, and free what a library returns through a raw pointer with the library\'s own function.',
    blocks: [
        { type: 'h2', id: 'collector', text: 'What the collector frees' },
        {
            type: 'p',
            text: 'Where the runtime has `FinalizationRegistry` (browsers, on the page thread and in a worker; Node.js, in wasm and Node-API builds; React Native 0.88 and later), the collector frees:',
        },
        {
            type: 'ul',
            items: [
                'an instance of a C++ class made with `new`, which C++ holds through a `std::shared_ptr`;',
                'a value a function or a method returns, a struct, a class or a `std::vector`, which crosses as a copy;',
                'a vector `toVector` builds, and an instance of a Rust struct made with `new`;',
                'in worker mode, the worker\'s object behind each handle the main thread lets go of. A vector the worker returns arrives as a plain array, and its C++ copy is freed as it crosses.',
            ],
        },
        {
            type: 'p',
            text: 'The collector runs when it chooses, and it weighs only a handle\'s small JavaScript object, not the C++ memory behind it. Call `.delete()` on an object that holds a lot of memory or a resource, and on objects made in a loop; the handle cannot be used after it. On React Native before 0.88, whose Hermes engine has no `FinalizationRegistry`, `.delete()` is the only way to free an object.',
        },

        { type: 'h2', id: 'cpp-side', text: 'What stays with C++' },
        {
            type: 'ul',
            items: [
                'An object a function returns through a raw pointer (`T *`): the instance points at it and frees nothing, and nor does a `NativePointer` handle for memory a library returns ([rule 1](/reference/bindings/cpp/#1-pointers-cross-as-handles-const-char-as-strings)). Free that memory with the library\'s own function. A handle does free what crossbind allocated for it (`allocBuffer`, `allocPointer`, `allocString`, `cstring`).',
                'An object C++ keeps: a C++ function that stores an object it gets from JavaScript takes it as a `std::shared_ptr`, or the object goes when JavaScript lets go of it.',
                'The handle a mutable global arrives as ([rule 10](/reference/bindings/cpp/#10-macros-variadic-functions-and-mutable-globals-bind-when-the-app-imports-them-by-name)): the module keeps it while it runs, so letting go of it frees nothing.',
            ],
        },

        { type: 'h2', id: 'pointers', text: 'Pointers into an object' },
        {
            type: 'p',
            text: 'A pointer a method or a field hands out can point into the object it came from: a raw pointer or a reference to an object that cannot be copied, a member behind a `std::unique_ptr`, the object itself from a fluent call, or a `NativePointer` into its memory. The pointer\'s handle keeps that object alive, so the object goes once nothing reaches either handle, and `.delete()` on the object\'s own handle frees it only after the pointer\'s handle goes too:',
        },
        {
            type: 'code',
            file: 'src/index.js',
            code: `const tree = await new m.Tree();
const leaf = await tree.child(); // leaf keeps tree alive
await leaf.value();              // safe after any number of collections, with tree out of scope`,
        },
        {
            type: 'p',
            text: 'A pointer a free function or a static method returns keeps nothing alive: hold the object it points into for as long as you use the pointer.',
        },

        { type: 'h2', id: 'resources', text: 'Files, sockets and other resources' },
        {
            type: 'p',
            text: 'A C++ class that wraps a file, a GPU buffer or a socket releases it in its destructor (RAII), so `.delete()` closes it at once:',
        },
        {
            type: 'code',
            file: 'src/native/file_reader.h',
            code: `class FileReader {
  public:
    FileReader(const std::string& path) : fp_(std::fopen(path.c_str(), "r")) {}
    ~FileReader() { if (fp_) std::fclose(fp_); }
    std::string readAll();
  private:
    FILE* fp_;
};`,
        },
        {
            type: 'code',
            file: 'src/index.js',
            code: `const reader = await new m.FileReader('/memfs/myapp/data.txt');
const text = await reader.readAll();
await reader.delete(); // ~FileReader runs now and closes the file`,
        },

        { type: 'h2', id: 'cycles', text: 'Reference cycles' },
        {
            type: 'p',
            text: 'Handles follow JavaScript\'s rules. A handle of a C++ `shared_ptr` held by a closure that the same object keeps makes a cycle the collector does not break: capture no such handle in a long-lived closure, or break the cycle when you are done. The full rules of pointers and handles: [C++ types](/reference/bindings/cpp/).',
        },
    ],
};
