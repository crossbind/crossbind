// The names a dependency answers to: its own, its package's, its family's package's and its library's extension name.
export function identityNames(dep) {
    return [dep.general?.name, dep.package?.name, dep.general?.alias?.package, dep.general?.extension].filter(Boolean);
}

export function resolveExcludedNames(overrides) {
    if (!overrides || typeof overrides !== 'object') return [];
    return Object.keys(overrides).filter((k) => overrides[k]?.exclude === true);
}
