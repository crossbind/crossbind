// Native function components run on the page, outside any framework.
export function jsx(component, props, key) {
    if (typeof component !== 'function') throw new TypeError('native-ui: expected a native component');
    const node = component(props);
    return key === undefined || node == null ? node : { ...node, key };
}
export { jsx as jsxs, jsx as jsxDEV };
