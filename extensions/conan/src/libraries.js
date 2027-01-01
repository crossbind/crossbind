import fs from 'node:fs';
import path from 'node:path';

// The user and channel of a library the graph links already. No ConanCenter reference has them.
const OURS = '@crossbind/prebuilt';
// What ConanCenter's recipe of a library calls it to CMake and pkg-config: the recipes that require it find it by these.
const NAMES = {
    zlib: { file: 'ZLIB', target: 'ZLIB::ZLIB', pkgConfig: 'zlib' },
};

const referenceOf = ({ name, version }) => `${name}/${version}${OURS}`;
export const isOurs = (reference) => typeof reference === 'string' && reference.split('#')[0].endsWith(OURS);

// A package the project declares is the one it asked for.
export const librariesFor = (libraries = [], dependencies = {}) => libraries.filter(({ name }) => Object.hasOwn(NAMES, name) && !Object.hasOwn(dependencies, name));

const recipeOf = ({ name, version, libs }) => {
    const { file, target, pkgConfig } = NAMES[name];
    const [user, channel] = OURS.slice(1).split('/');
    const text = JSON.stringify;
    return `import os
from conan import ConanFile
from conan.tools.files import copy


class Library(ConanFile):
    name = ${text(name)}
    version = ${text(version)}
    user = ${text(user)}
    channel = ${text(channel)}
    package_type = "static-library"
    settings = "os", "arch", "compiler", "build_type"

    def package(self):
        copy(self, "*", os.path.join(self.recipe_folder, "package"), self.package_folder)

    def package_info(self):
        self.cpp_info.set_property("cmake_find_mode", "both")
        self.cpp_info.set_property("cmake_file_name", ${text(file)})
        self.cpp_info.set_property("cmake_target_name", ${text(target)})
        self.cpp_info.set_property("pkg_config_name", ${text(pkgConfig)})
        self.cpp_info.libs = ${text(libs)}
`;
};

// The library's files beside its recipe, in the run's work directory, for conan export-pkg.
export function writeLibrary(dir, library) {
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'conanfile.py'), recipeOf(library));
    ['include', 'lib'].forEach((folder) => fs.cpSync(path.join(library.dir, folder), path.join(dir, 'package', folder), { recursive: true }));
}

// Added to a profile, these packages take the place of ConanCenter's wherever a recipe requires one.
export const replacedRequires = (libraries) => (libraries.length === 0 ? '' : [
    '[replace_requires]', ...libraries.map((library) => `${library.name}/*: ${referenceOf(library)}`), '',
].join('\n'));

// The lock without them: each install exports them again, as the graph has them by then.
export const withoutOurs = (lock) => Object.fromEntries(Object.entries(lock).map(([key, value]) => [
    key, Array.isArray(value) ? value.filter((reference) => !isOurs(reference)) : value,
]));
