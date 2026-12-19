import XCTest

final class ListMotion: XCTestCase {
    func testBothScrollViews() throws {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        app.launch()
        let web = app.webViews.firstMatch
        let table = app.tables["Profile records"]
        let other = web.buttons.matching(NSPredicate(format: "label == 'Directory' OR label BEGINSWITH 'Update ' OR label == 'Test touch'"))
        try XCTSkipIf(other.firstMatch.waitForExistence(timeout: 2), "Requires VITE_PROFILE_JOBS=lists")
        let show = web.buttons["Show UIKit list"]
        if !show.waitForExistence(timeout: 18) {
            let failure = web.staticTexts.matching(NSPredicate(format: "label BEGINSWITH 'List profile failed'")).firstMatch
            XCTFail(failure.exists ? failure.label : "List profile did not finish")
            return
        }
        XCTAssertTrue(web.staticTexts["Record 4"].isHittable)
        let from = web.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.68))
        let to = web.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.32))
        from.press(forDuration: 0.1, thenDragTo: to)
        XCTAssertFalse(web.staticTexts["Record 4"].isHittable)
        show.tap()
        XCTAssertTrue(table.waitForExistence(timeout: 5))
        XCTAssertTrue(table.cells["record-3"].isHittable)
        table.swipeUp()
        XCTAssertFalse(table.cells["record-3"].isHittable)
        let visible = table.cells.allElementsBoundByIndex.first { $0.isHittable }
        let cell = try XCTUnwrap(visible)
        let index = try XCTUnwrap(Int(cell.identifier.dropFirst("record-".count)))
        cell.tap()
        XCTAssertTrue(web.staticTexts["Selected Record \(index + 1)"].waitForExistence(timeout: 5))
    }
}
