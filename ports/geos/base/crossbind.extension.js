import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// @crossbind/port-geos: a library, its package for each platform linking what that package's package.json names.
export default function geos(options) {
    return {
        name: 'geos',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/port-geos-wasm',
                wasi: '@crossbind/port-geos-wasi',
                android: '@crossbind/port-geos-android',
                ios: '@crossbind/port-geos-ios',
                darwin: '@crossbind/port-geos-darwin',
                linux: '@crossbind/port-geos-linux',
                linuxmusl: '@crossbind/port-geos-linuxmusl',
                win32: '@crossbind/port-geos-win32',
            },
        },
        // Its public headers and what SWIG needs to read them, which cpp applies to its headers alone.
        extensions: () => [cpp({
            // The C API is the stable one; GEOS makes no compatibility promise for its C++ headers.
            publicHeaders: ['geos_c.h'],
            // GEOS C++ headers forward-declare the geometry classes their signatures use; bindings need them complete.
            // These are the headers geos/geom.h includes: geos/geom.h itself adds `using namespace geos::geom` globally.
            headerPrelude: [
                'geos/geom/Coordinate.h', 'geos/geom/CoordinateFilter.h', 'geos/geom/CoordinateSequence.h', 'geos/geom/Dimension.h',
                'geos/geom/Envelope.h', 'geos/geom/Geometry.h', 'geos/geom/GeometryCollection.h', 'geos/geom/GeometryComponentFilter.h',
                'geos/geom/GeometryFactory.h', 'geos/geom/GeometryFilter.h', 'geos/geom/LineString.h', 'geos/geom/LinearRing.h',
                'geos/geom/MultiLineString.h', 'geos/geom/MultiPoint.h', 'geos/geom/MultiPolygon.h', 'geos/geom/Point.h',
                'geos/geom/Polygon.h', 'geos/geom/PrecisionModel.h', 'geos/geom/LineSegment.h', 'geos/geom/IntersectionMatrix.h',
                'geos/geom/Location.h',
            ],
        })],
        ...(options === undefined ? {} : { options }),
    };
}
