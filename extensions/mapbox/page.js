export async function createMap({ accessToken, container, ...options } = {}) {
    if (typeof accessToken !== 'string' || !/^pk\..+/.test(accessToken)) {
        throw new TypeError('Mapbox requires a public token.');
    }
    if (!container) throw new TypeError('Mapbox requires a container.');
    const [{ default: mapboxgl }] = await Promise.all([
        import('mapbox-gl'),
        import('mapbox-gl/dist/mapbox-gl.css'),
    ]);
    return new mapboxgl.Map({ ...options, accessToken, container });
}
