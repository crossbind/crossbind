export default {
    slug: 'custom-bindings',
    title: 'Custom bindings',
    description: 'Write a SWIG interface by hand where the generated one is not enough: type mappings, a template registered by hand, a method a class lacks.',
    lede: 'crossbind generates a SWIG `.i` interface for every header it binds. Write one by hand only when the generated one is not enough; for anything else a [C++ wrapper](/guide/cpp/#wrapper) is easier to reason about, and does not drift when SWIG changes.',
    blocks: [
        { type: 'h2', id: 'when', text: 'When to write one' },
        { type: 'p', text: 'Write your own `.i` for one of these:' },
        {
            type: 'ol',
            items: [
                '**Type mappings** with `%typemap`, as turning an unusual upstream type into one JavaScript takes.',
                '**Some names only:** a header has 100 and you want 10, while a generated `.i` binds them all.',
                '**Renaming** with `%rename`, for a C++ name that is a reserved word in JavaScript, or a more idiomatic one.',
                '**Leaving members out** with `%ignore`: a declaration the library never defines, or a member you do not want bound, in a header you cannot change. For whole names, cpp\'s `ignoredDeclarations` does the same without a `.i` file ([cpp()](/reference/extension-options/cpp/)).',
                '**Directors**, for polymorphism across the two languages (rare).',
                '**A type the generator leaves out**, as a template instance or a container outside the [type table](/guide/cpp/#types), registered by hand ([below](#register)).',
                '**A method or a constructor the class lacks**, with `%extend`, written in the `.i` and called from JavaScript as the class\'s own ([below](#extend)).',
            ],
        },

        { type: 'h2', id: 'wire', text: 'Where crossbind finds it' },
        {
            type: 'p',
            text: 'crossbind uses a hand-written `.i` instead of generating one when it finds it in one of two places, in this order.',
        },
        { type: 'h3', text: 'Beside the header' },
        {
            type: 'p',
            text: 'When `src/native/foo.h` has `src/native/foo.i` beside it, crossbind uses that file:',
        },
        {
            type: 'code',
            file: 'src/native',
            code: `src/native/
├── foo.h    the header
└── foo.i    your interface, used instead of a generated one`,
        },
        { type: 'h3', text: 'In another folder' },
        { type: 'p', text: 'Point cpp at the folder that holds the `.i` files, in `crossbind.config.js`:' },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: { name: 'myapp' },
    extensions: [cpp({ paths: { module: ['src/swig'] } })],   // .i files live here
    paths: {
        config: import.meta.url,
        native: ['src/native'],
    },
}`,
        },
        {
            type: 'p',
            text: 'cpp reads `paths.module`, which defaults to `paths.native`, for `.i` files, and `ext.module` names the endings it takes, `[\'i\']` by default.',
        },

        { type: 'h2', id: 'template', text: 'A minimal interface' },
        {
            type: 'code',
            file: 'src/native/myheader.i',
            code: `%module MYHEADER

%{
#include "myheader.h"
%}

%feature("shared_ptr");
%feature("polymorphic_shared_ptr");

// Optional: a more idiomatic name for a method
%rename(processData) MyClass::process_data;

// Optional: leave out a method that cannot bind
%ignore MyClass::raw_pointer_method;

// The header itself, so SWIG sees its declarations
%include "myheader.h"`,
        },
        {
            type: 'p',
            text: 'Name the module after the file in upper case, as generated files do, and save the file beside the header it includes.',
        },

        { type: 'h2', id: 'register', text: 'Register a type by hand' },
        {
            type: 'p',
            text: 'A `.i` file can carry embind registrations of its own, for a type the generator leaves out: a template instantiation, or a container outside the type table. This one stands beside `box.h`, whose `Box<T>` is a template, as `src/native/boxes.i`:',
        },
        {
            type: 'code',
            file: 'src/native/boxes.i',
            code: `#pragma once

%module boxes

%{
#include <map>
#include <string>
#include "box.h"

EMSCRIPTEN_BINDINGS(boxes) {
    emscripten::class_<Box<int>>("BoxInt")
        .constructor<>()
        .function("set", &Box<int>::set)
        .function("get", &Box<int>::get);
    emscripten::register_map<std::string, double>("MapStringDouble");
}
%}

%feature("shared_ptr");
%feature("polymorphic_shared_ptr");`,
        },
        { type: 'p', text: 'Import it from JavaScript, beside the header:' },
        {
            type: 'code',
            file: 'src/index.js',
            code: `import { initNative } from './native/box.h';
import './native/boxes.i';

const m = await initNative();   // m.BoxInt, m.MapStringDouble`,
        },
        {
            type: 'p',
            text: 'The module then has the classes `BoxInt` and `MapStringDouble`, and a function of `box.h` that takes or returns a `Box<int>` can be called. A template instance also binds through SWIG\'s own `%template`, in the `.i` beside its header after the `%include`: `%template(BoxInt) Box<int>;` binds the class `BoxInt`, and `%template(largerInt) larger<int>;` the function `largerInt`.',
        },

        { type: 'h2', id: 'extend', text: 'Add a method to a class' },
        {
            type: 'p',
            text: '`%extend` gives a class methods its header does not have. A method\'s body is C++ and reaches the object as `$self`. This one stands beside `reading.h` as `src/native/reading.i`. `Reading::as<T>()` is a member template, which the generator leaves out, and the added methods call it with a type:',
        },
        {
            type: 'code',
            file: 'src/native/reading.i',
            code: `%module READING

%{
#include <memory>
#include <string>
#include "reading.h"
%}

%feature("shared_ptr");
%feature("polymorphic_shared_ptr");

%extend Reading {
    int rounded() { return $self->as<int>(); }
    std::string label(const std::string &unit) { return std::to_string($self->as<int>()) + " " + unit; }
    static std::shared_ptr<Reading> fromFahrenheit(double fahrenheit) {
        return std::make_shared<Reading>((fahrenheit - 32) / 1.8);
    }
}

%include "reading.h"`,
        },
        {
            type: 'code',
            file: 'src/index.js',
            code: `import { initNative } from './native/reading.h';

const m = await initNative();
const reading = await new m.Reading(21.6);
await reading.rounded();          // 21
await reading.label('°C');        // '21 °C'
const boiling = await m.Reading.fromFahrenheit(212);
await boiling.value();            // 100`,
        },
        {
            type: 'p',
            text: 'An added method takes strings, numbers and objects as a method of the class does, may be `static`, and may overload a method the class has itself under another argument count.',
        },
        {
            type: 'p',
            text: 'A constructor is added the same way, as a function that returns the new object: with `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` in the block, `new m.Reading(21, 6).value()` is `21.6`. Its argument count must be one that no constructor of the class has. When the class has a constructor of the same argument count, the build leaves the added one out with a line; give the class a static method that returns the object instead, as `fromFahrenheit` does.',
        },

        { type: 'h2', id: 'beyond', text: 'When a .i file is not enough' },
        {
            type: 'p',
            text: 'Wrap the code in C++: a plain class over it, with types that bind, binds as any other ([Wrapping what does not fit](/guide/cpp/#wrapper)). How the generator writes an interface, and what it cannot do: [SWIG directives](/reference/bindings/swig/).',
        },
    ],
};
