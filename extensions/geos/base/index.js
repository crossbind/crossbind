import cpp from '@crossbind/extension-cpp';
import { cmake } from 'crossbind/kit';

const geom = (names) => names.map((name) => `geos/geom/${name}.h`);

export default (options) => ({
    name: 'geos',
    contract: 13,
    root: import.meta.dirname,
    ...(options === undefined ? {} : { options }),
    features: { tools: false },
    extensions: [cpp({
        // The C API is the stable one; GEOS makes no compatibility promise for its C++ headers.
        publicHeaders: ['geos_c.h'],
        // GEOS C++ headers forward-declare the geometry classes their signatures use; bindings need them complete.
        headerPrelude: geom([
            'Coordinate', 'CoordinateFilter', 'CoordinateSequence', 'Dimension', 'Envelope', 'Geometry', 'GeometryCollection',
            'GeometryComponentFilter', 'GeometryFactory', 'GeometryFilter', 'LineString', 'LinearRing', 'MultiLineString', 'MultiPoint',
            'MultiPolygon', 'Point', 'Polygon', 'PrecisionModel', 'LineSegment', 'IntersectionMatrix', 'Location',
        ]),
    })],
    library: {
        packages: {
            wasm: '@crossbind/extension-geos-wasm',
            wasi: '@crossbind/extension-geos-wasi',
            android: '@crossbind/extension-geos-android',
            ios: '@crossbind/extension-geos-ios',
            macos: '@crossbind/extension-geos-darwin',
            linux: '@crossbind/extension-geos-linux',
            linuxmusl: '@crossbind/extension-geos-linuxmusl',
            windows: '@crossbind/extension-geos-win32',
        },
        libName: ['geos', 'geos_c'],
        programs: ({ features }) => (features.tools ? ['geosop'] : []),
        recipe: {
            source: ({ version }) => `https://download.osgeo.org/geos/geos-${version}.tar.bz2`,
            sha256: '8eb6dc2ea78b00c2f5109c6b0dba9e028c60bad42d7b1b0cc9952b12dc71f571',
            edits: [
                // wasi-sdk 34 libc++ include hygiene; a no-op elsewhere.
                { files: ['include/geos/geom/CoordinateSequence.h'], find: '#include <cassert>', replace: '#include <cassert>\n#include <type_traits>' },
                { files: ['include/geos/algorithm/distance/DiscreteFrechetDistance.h'], find: '#include <cstdint>', replace: '#include <cstdint>\n#include <algorithm>' },
                { files: ['include/geos/index/strtree/TemplateSTRtree.h'], find: '#include <geos/geom/Geometry.h>', replace: '#include <algorithm>\n#include <geos/geom/Geometry.h>' },
                { files: ['include/geos/shape/fractal/HilbertEncoder.h'], find: '#include <geos/export.h>', replace: '#include <geos/export.h>\n#include <algorithm>' },
            ],
            args: ({ features }) => ['-DBUILD_TESTING=OFF', `-DBUILD_GEOSOP=${features.tools ? 'ON' : 'OFF'}`],
            build: cmake,
        },
    },
});
