// An MSIX package of a Windows app, for whoever it is made: the Microsoft Store, or the app's own users.
import fs from 'node:fs';
import path from 'node:path';
import { iconPng } from 'crossbind/kit';
import { LOGOS, appxManifest } from './manifest.js';
import { filesIn, writeMsix } from './pack.js';

const MAX_VERSION_NUMBER = 65535;
// The name of an MSIX package: the one Partner Center reserves for the app, or the app's id.
const PACKAGE_NAME = /^[-.A-Za-z0-9]{3,50}$/;
const IDENTITY = ['name', 'publisher', 'publisherDisplayName'];
const isPlainObject = (value) => Object.prototype.toString.call(value) === '[object Object]';

// The version of the app's package: package.json's three numbers and a 0, the fourth number, which the Store keeps for
// itself. The Store takes only a version above the last it has, which a prerelease cannot be told by.
export function msixVersion(version) {
    const numbers = /^(\d+)\.(\d+)\.(\d+)$/.exec(version)?.slice(1).map(Number);
    if (!numbers || numbers.some((number) => number > MAX_VERSION_NUMBER)) {
        throw new Error(`crossbind: package.json's version ${JSON.stringify(version)} is no version of an MSIX package, which is three numbers from 0 to ${MAX_VERSION_NUMBER}, as 1.2.3 is: the Store cannot tell a prerelease, as 1.2.3-beta.1, from its release, and refuses the second.`);
    }
    return `${numbers.join('.')}.0`;
}

// The identity Partner Center's Product identity page gives the app, which its package for the Store carries as it is.
export function storeIdentity(identity) {
    if (!isPlainObject(identity)) {
        throw new Error(`crossbind: microsoftStore() takes an object of ${IDENTITY.join(', ')}, which Partner Center's Product identity page gives, not ${JSON.stringify(identity)}.`);
    }
    const unknown = Object.keys(identity).filter((key) => !IDENTITY.includes(key));
    if (unknown.length > 0) throw new Error(`crossbind: microsoftStore() takes ${IDENTITY.join(', ')}; ${unknown.join(', ')} is none of them.`);
    const missing = IDENTITY.filter((key) => typeof identity[key] !== 'string' || !identity[key].trim());
    if (missing.length > 0) {
        throw new Error(`crossbind: microsoftStore() has no ${missing.join(' or ')}, which Partner Center's Product identity page gives as Package/Identity/Name, Package/Identity/Publisher and Package/Properties/PublisherDisplayName.`);
    }
    return { name: packageName(identity.name, "msix's name"), publisher: identity.publisher, publisherDisplayName: identity.publisherDisplayName };
}

export function packageName(name, where) {
    if (!PACKAGE_NAME.test(name)) throw new Error(`crossbind: ${where} ${JSON.stringify(name)} is no name of an MSIX package, which is 3 to 50 letters, digits, dots and hyphens.`);
    return name;
}

// Writes the package of an app's folder. Windows starts the app from it with the
// package's identity, through its alias as well, and registers its URL schemes and file types.
export function makePackage({ file, arch, product }, output, identity) {
    const { executable } = product;
    const manifest = appxManifest({
        identity: { name: identity.name, publisher: identity.publisher, version: msixVersion(product.version), arch },
        displayName: product.name,
        publisherDisplayName: identity.publisherDisplayName,
        description: product.description || product.name,
        executable,
        languages: product.languages ?? [],
        urlSchemes: product.urlSchemes ?? [],
        fileTypes: product.fileTypes ?? [],
        alias: executable,
    });
    const logos = Object.values(LOGOS).map(({ file, size }) => ({ name: file, data: iconPng(product.icon, size) }));
    fs.mkdirSync(path.dirname(output), { recursive: true });
    writeMsix({ files: [...filesIn(file), ...logos], manifest }, output);
    return output;
}
