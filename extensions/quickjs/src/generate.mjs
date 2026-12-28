import { execFileSync } from 'node:child_process';
import { parseSurface } from '@crossbind/extension-rust/src/rustBridgeGen.js';

function cppSignature(fn) {
    const params = (fn.inner ?? []).filter(node => node.kind === 'ParmVarDecl');
    if (fn.variadic || fn.explicitlyDeleted || fn.virtual || fn.storageClass === 'static' || params.some(p => p.init)) {
        throw new Error('Unsupported QuickJS signature: ' + fn.name);
    }
    const args = params.map(node => node.type.qualType);
    const ret = fn.type.qualType.split(' (')[0];
    return { language: 'cpp', name: fn.name, jsName: fn.name, args, ret };
}

function cppClass(record) {
    if (!record.completeDefinition || record.tagUsed !== 'class') throw new Error('Expected a complete QuickJS class: ' + record.name);
    const [parent] = record.bases ?? [];
    if (parent && (record.bases.length !== 1 || parent.access !== 'public' || parent.isVirtual)) {
        throw new Error('Expected a single public non-virtual base: ' + record.name);
    }
    const base = parent?.type.desugaredQualType?.replace(/^quickjs_api::/, '');
    if (parent && !base) throw new Error('Unknown QuickJS base: ' + record.name);
    let visible = false;
    let ctor;
    const methods = [];
    for (const member of record.inner) {
        if (member.isImplicit) continue;
        if (member.kind === 'AccessSpecDecl') {
            visible = member.access === 'public';
        } else if (member.kind === 'CXXDestructorDecl') {
            if (!visible || member.explicitlyDeleted || member.virtual) throw new Error('Unsupported destructor: ' + record.name);
        } else if (visible) {
            if (member.kind === 'CXXConstructorDecl' && !ctor) ctor = cppSignature(member);
            else if (member.kind === 'CXXMethodDecl') methods.push(cppSignature(member));
            else throw new Error('Unsupported QuickJS class member: ' + member.name);
        }
    }
    if (!ctor) throw new Error('Expected one public constructor: ' + record.name);
    return { ...ctor, methods, base };
}

// A single explicit namespace keeps standard-library declarations out of the export list.
export function cppFunctions(header, compiler, flags = [], run) {
    const argv = [
        compiler, ...flags, '-std=c++20', '-x', 'c++-header', '-fsyntax-only', '-Xclang', '-ast-dump=json',
        '-Xclang', '-ast-dump-filter=quickjs_api', header,
    ];
    const json = run ? run(argv, { isRead: true, hasNetwork: false }) : execFileSync(compiler, argv.slice(1), { encoding: 'utf8' });
    // Clang prints one JSON object per matching declaration, including each
    // reopening of the namespace. A newline between } and { separates documents.
    const roots = JSON.parse('[' + String(json).replace(/}\s*\n\s*\{/g, '},{') + ']');
    if (!roots.length || roots.some(root => root?.kind !== 'NamespaceDecl' || root.name !== 'quickjs_api')) {
        throw new Error('Expected namespace quickjs_api');
    }
    return roots.flatMap(root => root.inner ?? []).map(fn => {
        if (fn.kind === 'CXXRecordDecl') return cppClass(fn);
        if (fn.kind !== 'FunctionDecl') throw new Error('Unsupported QuickJS declaration: ' + fn.name);
        return cppSignature(fn);
    });
}

export function rustFunctions(source) {
    const model = parseSurface(source, message => { throw new Error(message); });
    if (model.enums.length || model.valueObjects.length || model.consts.length) {
        throw new Error('QuickJS expects functions or classes');
    }
    function signature(fn) {
        if (fn.optionalRet) throw new Error('QuickJS cannot return Option from ' + fn.name);
        const jsName = fn.jsName ?? fn.name.replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
        return { ...fn, language: 'rust', jsName, args: fn.args.map(arg => arg.ty) };
    }
    const classes = model.classes.map(({ name, ctor, factories, methods, fields, statics }) => {
        if (!ctor || factories.length || fields.length || statics.length) throw new Error('Unsupported QuickJS class: ' + name);
        return { ...signature({ ...ctor, name, jsName: name }), methods: methods.map(signature) };
    });
    return [...model.freeFns.map(signature), ...classes];
}

function kind(type, fn) {
    const rust = fn.language === 'rust';
    if (rust ? type === 'i32' : type === 'int' || type === 'int32_t') return 'int32_t';
    if (rust ? type === 'String' || type === '&str' : type === 'std::string' || type === 'const std::string &') return 'std::string';
    if (rust ? type === 'Vec<u8>' || type === '&[u8]' :
        type === 'std::vector<uint8_t>' || type === 'const std::vector<uint8_t> &') return 'std::vector<uint8_t>';
    if (rust ? type === 'Vec<i32>' || type === '&[i32]' :
        type === 'std::vector<int>' || type === 'const std::vector<int> &') return 'std::vector<int32_t>';
    if (rust ? type === 'Vec<String>' :
        type === 'std::vector<std::string>' || type === 'const std::vector<std::string> &') return 'std::vector<std::string>';
    throw new Error(`QuickJS cannot bind ${fn.name}: unsupported type ${type}`);
}

// Rust copies its result into the caller's QuickJS context while the input and return value are alive.
function rustWrapper(fn, symbol, owner) {
    const receiver = owner ? `, object: *mut source::${owner.name}` : '';
    const signature = fn.args.map((arg, i) => `, a${i}: ${arg === 'i32' ? 'i32' : 'Input'}`).join('');
    const params = fn.args.map((arg, i) => {
        if (arg === 'i32') return 'a' + i;
        if (arg === '&[u8]' || arg === 'Vec<u8>') return `a${i}.bytes()` + (arg === 'Vec<u8>' ? '.to_vec()' : '');
        if (arg === '&[i32]' || arg === 'Vec<i32>') return `a${i}.integers()` + (arg === 'Vec<i32>' ? '.to_vec()' : '');
        if (arg === 'Vec<String>') return `a${i}.strings()?`;
        return `a${i}.read()?` + (arg === 'String' ? '.to_owned()' : '');
    });
    const access = fn.consumes ? 'Box::from_raw(object)' : `&${fn.byRef ? '' : 'mut '}*object`;
    const target = owner ? `unsafe { ${access} }.${fn.name}` :
        'source::' + fn.name + (fn.methods ? '::new' : '');
    const call = `${target}(${params.join(', ')})`;
    const value = fn.throws ? call + '.map_err(|e| e.to_string())' : 'Ok(' + call + ')';
    return `#[unsafe(no_mangle)]
extern "C" fn ${symbol}(out: *mut c_void${receiver}${signature}) {
    invoke(out, || ${value}${fn.methods ? '.map(Box::new)' : ''});
}`;
}

function unique(fn, seen) {
    if (![fn.name, fn.jsName].every(name => /^[A-Za-z_]\w*$/.test(name))) throw new Error('Invalid QuickJS function name');
    if (seen.has(fn.jsName)) throw new Error('Duplicate QuickJS export ' + fn.jsName);
    seen.add(fn.jsName);
}

export function generate(functions) {
    const seen = new Set();
    const cpp = [];
    const rust = [];
    const entries = [];
    const classes = new Map();
    if (!functions.length) throw new Error('No QuickJS exports');
    function callback(fn, i, owner, id = i) {
        if (!fn.methods) kind(fn.ret, fn);
        const types = fn.args.map(type => kind(type, fn));
        const read = types.map((type, j) => `${type} a${j}; if (!readArg(ctx, argv[${j}], a${j})) return JS_EXCEPTION;`);
        if (fn.language === 'rust') types.forEach((type, j) => {
            if (type === 'std::vector<std::string>') read.push(`auto strings${j} = stringViews(a${j});`);
        });
        // Array getters can call dispose or another consuming method. Borrow only after all conversions.
        if (owner) read.push(`auto *object = Bound${id}::get(ctx, self); if (!object) return JS_EXCEPTION;`);
        let call;
        if (fn.language === 'rust') {
            const symbol = 'quickjs_rust_' + i;
            const signature = types.map(type => type === 'int32_t' ? ', int32_t' : ', Input').join('');
            const params = types.map((type, j) => {
                const input = (type === 'std::vector<std::string>' ? 'strings' : 'a') + j;
                return type === 'int32_t' ? ', ' + input : `, Input{${input}.data(), ${input}.size()}`;
            }).join('');
            cpp.push(`extern "C" void ${symbol}(Reply*${owner ? ', Object' + id + '*' : ''}${signature});`);
            rust.push(rustWrapper(fn, symbol, owner));
            if (fn.consumes) read.push('JS_SetOpaque(self, nullptr);');
            call = `Reply reply{ctx, JS_EXCEPTION}; ${symbol}(&reply${owner ? ', object' : ''}${params});`;
            if (fn.methods) call += `
        if (reply.instance) return Bound${i}::adopt(ctx, self, static_cast<Object${i} *>(reply.instance));`;
            call += ' return reply.value;';
        } else {
            const params = types.map((type, j) => type === 'int32_t' ? 'a' + j : `std::move(a${j})`).join(', ');
            call = fn.methods ? `return Bound${i}::adopt(ctx, self, new Object${i}(${params}));` :
                `return result(ctx, ${owner ? 'object->' : 'quickjs_api::'}${fn.name}(${params}));`;
        }
        cpp.push(`static JSValue call${i}(JSContext *ctx, JSValueConst self, int argc, JSValueConst *argv) {
    return checked(ctx, argc, ${types.length}, [&]() -> JSValue {
        ${read.join('\n        ')}
        ${call}
    });
}`);
        return `{"${fn.jsName}", call${i}, ${types.length}${fn.methods ? ', bind' + i : ''}}`;
    }
    for (const [i, fn] of functions.entries()) {
        unique(fn, seen);
        if (fn.methods) {
            const parent = classes.get(fn.base);
            if (fn.base && (!parent || parent.fn.base || parent.fn.language !== 'cpp')) {
                throw new Error('Expected one directly bound C++ base: ' + fn.base);
            }
            classes.set(fn.name, { fn, id: i });
            if (fn.language === 'rust') {
                cpp.push(`struct Object${i};
extern "C" void quickjs_drop_${i}(Object${i} *);
using Bound${i} = Native<Object${i}, quickjs_drop_${i}>;`);
                rust.push(`#[unsafe(no_mangle)]
extern "C" fn quickjs_drop_${i}(object: *mut source::${fn.name}) {
    let _ = catch_unwind(AssertUnwindSafe(|| drop(unsafe { Box::from_raw(object) })));
}`);
            } else {
                const children = functions.filter(item => item.base === fn.name).map(item => `Native<quickjs_api::${item.name}>`);
                const bound = children.length ? `Family<Native<Object${i}>, ${children.join(', ')}>` : `Native<Object${i}>`;
                cpp.push(`using Object${i} = quickjs_api::${fn.name};
using Bound${i} = ${bound};`);
            }
            const names = new Set(['constructor', 'dispose', '__proto__']);
            for (const method of parent?.fn.methods ?? []) names.add(method.jsName);
            const methods = fn.methods.map((method, j) => {
                unique(method, names);
                return callback(method, i + '_' + j, fn, i);
            });
            methods.push(`{"dispose", Bound${i}::dispose, 0}`);
            cpp.push(`static JSValue bind${i}(JSContext *ctx, const Export &item) {
    static const Export methods[] = { ${methods.join(', ')} };
    return Bound${i}::bind(ctx, item, methods${parent ? ', Bound' + parent.id + '::id' : ''});
}`);
        }
        entries.push(callback(fn, i));
    }
    cpp.push(`static const Export exports[] = { ${entries.join(', ')} };`);
    return { cpp: cpp.join('\n'), rust: rust.join('\n') };
}
