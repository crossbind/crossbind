import fs from 'node:fs';
import path from 'node:path';

// Layout: extensions/<family>/<target>, where target is "base" (the brand package,
// @crossbind/extension-<family>) or a platform (wasm, wasi, standalone-wasi, android, ios, darwin, linux, linuxmusl, win32).
// A family's folder sits among crossbind's other extensions, a package each, and is one by its base package.
export const BASE = 'base';
export const PLATFORMS = ['wasm', 'wasi', 'standalone-wasi', 'android', 'ios', 'darwin', 'linux', 'linuxmusl', 'win32'];

export const familiesRoot = (root) => path.join(root, 'extensions');
export const familyDir = (root, family) => path.join(familiesRoot(root), family);
export const portDir = (root, family, target = BASE) => path.join(familiesRoot(root), family, target);
export const portName = (family, target = BASE) => `@crossbind/extension-${family}${target === BASE ? '' : `-${target}`}`;
// The identifier a family's descriptor function goes by, which a hyphen in its name may not be.
export const identifierOf = (family) => family.replace(/-([a-z0-9])/g, (_, letter) => letter.toUpperCase());
export const familyOfName = (name) => name.replace(/^@crossbind\/extension-/, '').replace(new RegExp(`-(${PLATFORMS.join('|')})$`), '');
// Whether a package name is one of the families' own: crossbind's other extensions share the @crossbind/extension- prefix.
export const isPortName = (name, families) => name.startsWith('@crossbind/extension-') && families.includes(familyOfName(name));

const dirsIn = (dir) =>
    fs.existsSync(dir)
        ? fs
              .readdirSync(dir, { withFileTypes: true })
              .filter((e) => e.isDirectory())
              .map((e) => e.name)
              .sort()
        : [];

export const isFamily = (root, name) => fs.existsSync(path.join(familiesRoot(root), name, BASE, 'package.json'));
export const listFamilies = (root) => dirsIn(familiesRoot(root)).filter((name) => isFamily(root, name));

export const listPorts = (root) =>
    listFamilies(root).flatMap((family) =>
        dirsIn(familyDir(root, family)).map((target) => ({ family, target, dir: portDir(root, family, target), name: portName(family, target) })),
    );
