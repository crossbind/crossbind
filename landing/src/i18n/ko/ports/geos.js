// The GEOS library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Korean,
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    GEOS: 'GEOS',
    'Intersect, unite and subtract two polygons': '두 폴리곤의 교집합, 합집합, 차집합 구하기',
    'Overlay is the most used part of GEOS: GEOSIntersection_r, GEOSUnion_r and GEOSDifference_r on shapes read from WKT, with GEOSArea_r to measure the result.':
        '오버레이는 GEOS에서 가장 많이 쓰는 부분입니다. WKT에서 읽은 도형에 GEOSIntersection_r, GEOSUnion_r, GEOSDifference_r을 적용하고, GEOSArea_r로 결과를 측정합니다.',
    'The same reentrant calls the C++ makes, on `geos_c.h` as GEOS ships it. What the wrapper did is now yours: the context, a WKT reader and writer (the shorter `GEOSGeomToWKT_r` pads every number to `5.0000000000000000`), the `double *` of `GEOSArea_r` as an 8-byte `allocBuffer` read with `readNumberAt`, the `char *` WKT read with `readCString` and returned to `GEOSFree_r`, and every geometry destroyed by hand. GEOS hands its error text only to a callback and a JavaScript function cannot cross into the worker, so a failed call gives only its failure value (`null` for bad WKT) and no message.':
        'GEOS가 배포하는 그대로의 `geos_c.h`에서 C++가 하는 것과 같은 재진입 호출을 합니다. 래퍼가 하던 일은 이제 직접 해야 합니다. 컨텍스트와 WKT 리더, 라이터를 만들고(더 짧은 `GEOSGeomToWKT_r` 함수는 모든 숫자를 `5.0000000000000000`처럼 채웁니다), `GEOSArea_r` 함수의 `double *` 인수는 `readNumberAt`으로 읽는 8바이트 `allocBuffer`로 넘기고, `char *` WKT는 `readCString`으로 읽어 `GEOSFree_r`에 돌려주며, 모든 지오메트리를 직접 파괴합니다. GEOS는 오류 텍스트를 콜백에만 넘기며 JavaScript 함수는 워커로 넘어갈 수 없으므로, 실패한 호출은 실패 값(잘못된 WKT이면 `null`)만 주고 메시지는 주지 않습니다.',
    'Test points against a prepared polygon': '준비된 폴리곤으로 점 검사하기',
    'Point in polygon is the most common spatial question. GEOSPrepare_r indexes the polygon once; GEOSPreparedContainsXY_r and GEOSPreparedIntersectsXY_r then answer per point and differ only on the boundary, and GEOSPreparedRelate_r gives the full DE-9IM matrix.':
        '점이 폴리곤 안에 있는지는 가장 흔한 공간 질문입니다. GEOSPrepare_r은 폴리곤을 한 번 인덱싱하고, 그다음 GEOSPreparedContainsXY_r과 GEOSPreparedIntersectsXY_r이 점마다 답하는데 둘은 경계에서만 다르며, GEOSPreparedRelate_r은 전체 DE-9IM 행렬을 줍니다.',
    'The prepared geometry and the `XY` predicates work as they are. Each predicate returns a C `char`, which arrives as the number 1, 0 or 2 (GEOS failed), so JavaScript turns it into a boolean itself. The DE-9IM matrix is a `char *` to read with `readCString` and return to `GEOSFree_r`, and the prepared geometry is destroyed before the polygon it indexes.':
        '준비된 지오메트리와 `XY` 술어는 그대로 동작합니다. 각 술어는 C `char` 값을 반환하며, 이 값은 숫자 1, 0, 또는 2(GEOS 실패)로 도착하므로 JavaScript가 직접 불리언으로 바꿉니다. DE-9IM 행렬은 `readCString`으로 읽고 `GEOSFree_r`에 돌려주는 `char *` 값이며, 준비된 지오메트리는 그것이 인덱싱하는 폴리곤보다 먼저 파괴합니다.',
    'Measure area, length and distance': '면적, 길이, 거리 측정하기',
    'GEOSArea_r, GEOSLength_r and GEOSDistance_r in the units of the coordinates, GEOSNearestPoints_r for where two shapes come closest, and GEOSGetCentroid_r. GEOS works in the plane, so project longitude and latitude before measuring.':
        '좌표 단위로 측정하는 GEOSArea_r, GEOSLength_r, GEOSDistance_r, 두 도형이 가장 가까워지는 곳을 찾는 GEOSNearestPoints_r, 그리고 GEOSGetCentroid_r입니다. GEOS는 평면에서 작업하므로, 측정하기 전에 경도와 위도를 투영하세요.',
    "Area, length and distance come back through a `double *`: one 8-byte `allocBuffer` serves every call and `readNumberAt(out, 0, 'float64')` reads it after each. `GEOSNearestPoints_r` returns a coordinate sequence handle and `GEOSGeom_createLineString_r` takes ownership of it, so only the line is destroyed.":
        "면적, 길이, 거리는 `double *` 인수로 돌아옵니다. 8바이트 `allocBuffer` 하나가 모든 호출에 쓰이고, 각 호출 후에 `readNumberAt(out, 0, 'float64')`로 읽습니다. `GEOSNearestPoints_r` 함수는 좌표 시퀀스 핸들을 반환하고 `GEOSGeom_createLineString_r` 함수가 그 소유권을 가져가므로, 선만 파괴합니다.",
    'Buffer points, lines and polygons': '점, 선, 폴리곤 버퍼 만들기',
    "GEOSBuffer_r turns a point into a circle of straight segments, GEOSBufferWithStyle_r sets the caps and joins of a line's corridor, a negative distance shrinks a polygon, and GEOSOffsetCurve_r draws a parallel line.":
        'GEOSBuffer_r은 점을 직선 선분으로 된 원으로 바꾸고, GEOSBufferWithStyle_r은 선 주변 영역의 끝 모양과 이음 모양을 정하며, 음수 거리는 폴리곤을 줄이고, GEOSOffsetCurve_r은 평행선을 그립니다.',
    'GEOS declares the cap and join styles as `int` parameters and names their values in the `GEOSBufCapStyles` and `GEOSBufJoinStyles` enums. An `int` parameter takes an enum member as its value, so each member is read once with `await` and passed as it is.':
        'GEOS는 끝 모양과 이음 모양 스타일을 `int` 매개변수로 선언하고, 그 값의 이름은 `GEOSBufCapStyles`와 `GEOSBufJoinStyles` 열거형에 둡니다. `int` 매개변수는 열거형 멤버를 값으로 받으므로, 각 멤버는 `await`로 한 번 읽어 그대로 넘깁니다.',
    'Find why a polygon is invalid and repair it': '폴리곤이 유효하지 않은 이유를 찾아 고치기',
    'GEOSisValid_r and GEOSisValidReason_r say whether a shape breaks the OGC rules, what is wrong and where. GEOSMakeValidWithParams_r repairs it two ways, which agree on a bowtie and differ on a hole that leaks out of its shell.':
        'GEOSisValid_r과 GEOSisValidReason_r은 도형이 OGC 규칙을 어기는지, 무엇이 잘못되었고 어디인지 알려 줍니다. GEOSMakeValidWithParams_r은 두 가지 방식으로 도형을 고치며, 두 방식은 나비넥타이 모양에서는 같은 결과를 내고 외곽선 밖으로 새어 나가는 구멍에서는 다른 결과를 냅니다.',
    '`GEOSMakeValidParams_setMethod_r` takes an `enum GEOSMakeValidMethods`, as a member or its number. `GEOSisValid_r` returns a C `char` (1, 0, or 2 when GEOS failed), and the reason is a `char *` to read with `readCString` and return to `GEOSFree_r`.':
        '`GEOSMakeValidParams_setMethod_r` 함수는 `enum GEOSMakeValidMethods` 값을 멤버나 그 숫자로 받습니다. `GEOSisValid_r` 함수는 C `char` 값(1, 0, 또는 GEOS가 실패하면 2)을 반환하며, 이유는 `readCString`으로 읽고 `GEOSFree_r`에 돌려주는 `char *` 값입니다.',
    'A GEOS command-line tool': 'GEOS 명령줄 도구',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one reads shapes from WKT files and prints what GEOS makes of them.':
        'WASI에는 JavaScript 바인딩이 없습니다. 프로그램은 라이브러리를 링크하는 main()이며, .wasm 하나로 빌드해 wasmtime으로 실행합니다. 이 프로그램은 WKT 파일에서 도형을 읽고 GEOS가 그 도형을 어떻게 처리하는지 출력합니다.',
};
