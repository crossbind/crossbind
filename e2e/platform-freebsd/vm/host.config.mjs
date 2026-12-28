// The guest generates probe.i.cpp locally with the workspace's SWIG WebAssembly module.
import nodeAddon from '@crossbind/extension-node-addon';
import freebsd from '@crossbind/extension-freebsd';

// The linker keeps the Bridge archive's static registrations. The Source archive is demand-loaded.
const addon = nodeAddon();
const output = addon.outputs['node-addon'];
addon.outputs['node-addon'] = {
    ...output,
    binding: {
        ...output.binding,
        compileFlags: [...output.binding.compileFlags, '-I' + import.meta.dirname + '/src/native'],
        sources: [import.meta.dirname + '/../probe.i.cpp'],
    },
};

export default {
    platforms: ['freebsd'],
    output: ['executable', 'node-addon'],
    outDir: '../dist',
    extensions: [freebsd(), addon],
};
