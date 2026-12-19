import XCTest

final class JobMotion: XCTestCase {
    func testInputDuringNativeJobs() throws {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        app.launch()
        let web = app.webViews.firstMatch
        let updates = web.buttons.matching(NSPredicate(format: "label BEGINSWITH 'Update ' OR label == 'Test touch'"))
        try XCTSkipUnless(updates.firstMatch.waitForExistence(timeout: 4), "Requires VITE_PROFILE_JOBS=motion")
        let tap = web.buttons["Test touch"]
        XCTAssertTrue(tap.waitForExistence(timeout: 18))
        XCTAssertTrue(tap.isHittable)
        tap.tap()
        XCTAssertTrue(web.buttons["Tap verified"].waitForExistence(timeout: 5))
        let row = web.staticTexts["Record 1"].firstMatch
        XCTAssertTrue(row.isHittable)
        let from = web.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.75))
        let to = web.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.33))
        from.press(forDuration: 0.1, thenDragTo: to)
        XCTAssertTrue(web.buttons["Scroll verified"].waitForExistence(timeout: 5))
        XCTAssertFalse(row.isHittable)
    }
}
