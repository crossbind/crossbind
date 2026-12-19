import XCTest

final class Chat: XCTestCase {
    private func sentMessage(_ app: XCUIApplication, _ text: String) -> XCUIElement {
        if ProcessInfo.processInfo.environment["CHAT_TABLE"] == "1" {
            let spoken = NSPredicate(format: "label CONTAINS %@", "Moi, " + text + ", ")
            return app.tables["Conversation"].staticTexts.matching(spoken).firstMatch
        }
        return app.staticTexts[text]
    }

    private func composer(_ app: XCUIApplication) -> XCUIElement {
        if ProcessInfo.processInfo.environment["CHAT_INPUT"] == "1" {
            return app.textFields["Message"]
        }
        return app.webViews.firstMatch.textFields.firstMatch
    }

    func testHistoryWindow() throws {
        try XCTSkipUnless(ProcessInfo.processInfo.environment["CHAT_TABLE"] == "1")
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-native-chat")
        app.launch()
        let list = app.tables["Conversation"]
        XCTAssertTrue(composer(app).waitForExistence(timeout: 10))
        func visible() throws -> [Int] {
            let table = try list.snapshot()
            let indices = table.children.compactMap { row -> Int? in
                guard row.frame.intersects(table.frame), row.identifier.hasPrefix("message-") else { return nil }
                return Int(row.identifier.dropFirst(8))
            }.sorted()
            let low = try XCTUnwrap(indices.first)
            let high = try XCTUnwrap(indices.last)
            XCTAssertEqual(indices, Array(low...high))
            return indices
        }
        let upper = list.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.10))
        let lower = list.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.90))
        let speed = XCUIGestureVelocity(rawValue: 3600)
        let start = try XCTUnwrap(visible().last)
        var oldest = start
        for _ in 0..<40 where start - oldest < 530 {
            upper.press(forDuration: 0.05, thenDragTo: lower, withVelocity: speed, thenHoldForDuration: 0)
            oldest = try XCTUnwrap(visible().first)
            print("Older message", oldest)
        }
        XCTAssertGreaterThan(start - oldest, 450)
        let before = try visible()
        Thread.sleep(forTimeInterval: 2.1)
        XCTAssertEqual(try visible(), before)
        var restored = oldest
        for _ in 0..<40 where restored - oldest <= 450 {
            lower.press(forDuration: 0.05, thenDragTo: upper, withVelocity: speed, thenHoldForDuration: 0)
            restored = try XCTUnwrap(visible().last)
            print("Newer message", restored)
        }
        XCTAssertGreaterThan(restored - oldest, 450)
        print("Transcript positions", start, oldest, restored)
    }

    func testKeyboardLayout() throws {
        try XCTSkipUnless(ProcessInfo.processInfo.environment["CHAT_TABLE"] == "1")
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-native-chat")
        app.launch()
        let list = app.tables["Conversation"]
        XCTAssertTrue(list.waitForExistence(timeout: 10))
        let received = NSPredicate(format: "label CONTAINS %@", "Camille, ")
        XCTAssertTrue(list.staticTexts.matching(received).firstMatch.waitForExistence(timeout: 5))
        let original = list.frame
        let field = composer(app)
        field.tap()
        XCTAssertTrue(app.keyboards.firstMatch.waitForExistence(timeout: 8))
        let reduced = list.frame
        XCTAssertEqual(reduced.minY, original.minY, accuracy: 2)
        XCTAssertGreaterThan(reduced.height, 100)
        XCTAssertLessThan(reduced.height, original.height)
        XCTAssertLessThanOrEqual(reduced.maxY, field.frame.minY + 1)
        XCTAssertLessThanOrEqual(field.frame.maxY, app.keyboards.firstMatch.frame.minY + 1)
    }

    func testConversation() {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-native-chat")
        app.launch()
        let web = app.webViews.firstMatch
        let back = web.buttons["Retour"]
        XCTAssertTrue(back.waitForExistence(timeout: 8))
        if ProcessInfo.processInfo.environment["CHAT_TABLE"] == "1" {
            let messages = app.tables["Conversation"]
            XCTAssertTrue(messages.waitForExistence(timeout: 5))
            messages.swipeDown()
        }
        back.tap()
        XCTAssertTrue(web.staticTexts["Discussions"].waitForExistence(timeout: 4))
        web.buttons.firstMatch.tap()
        XCTAssertTrue(back.waitForExistence(timeout: 4))
        web.buttons["Options"].tap()
        app.sheets.buttons["Dernier message"].tap()
        web.buttons["Ajouter"].tap()
        app.tables.cells.staticTexts["Date"].tap()
        // The sheet dismisses before the calendar slides into place.
        let calendar = app.navigationBars["Date"]
        let done = calendar.buttons["Done"]
        XCTAssertTrue(done.wait(for: \.isHittable, toEqual: true, timeout: 5))
        done.tap()
        XCTAssertTrue(calendar.waitForNonExistence(timeout: 5))
        let field = composer(app)
        XCTAssertTrue(field.waitForExistence(timeout: 4))
        let date = field.value as? String ?? ""
        XCTAssertNotNil(date.range(of: #"^\d{4}-\d{2}-\d{2}$"#, options: .regularExpression))
        field.coordinate(withNormalizedOffset: CGVector(dx: 0.92, dy: 0.5)).tap()
        field.typeText(" test")
        let message = field.value as? String ?? ""
        XCTAssertTrue(message.lowercased().contains("test") && message.contains(date), message)
        let send = web.buttons["Envoyer"]
        XCTAssertTrue(send.isHittable)
        send.tap()
        XCTAssertTrue(sentMessage(app, message).waitForExistence(timeout: 12))
        if ProcessInfo.processInfo.environment["CHAT_INPUT"] == "1" {
            XCTAssertEqual(field.value as? String, "")
            field.tap()
            field.typeText("Native42\n")
            XCTAssertTrue(sentMessage(app, "Native42").waitForExistence(timeout: 8))
            XCTAssertEqual(field.value as? String, "")
        }
    }
}
