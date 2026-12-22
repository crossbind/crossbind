import XCTest
import UIKit

final class Interactions: XCTestCase {
    func testReactAdapter() { checkAdapter("React") }
    func testVueAdapter() { checkAdapter("Vue") }
    func testSvelteAdapter() { checkAdapter("Svelte") }

    private func checkAdapter(_ name: String) {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        app.launch()
        let web = app.webViews.firstMatch
        XCTAssertTrue(web.staticTexts["Ready"].waitForExistence(timeout: 10))
        let open = web.buttons[name]
        open.tap()
        let toggle = app.switches["Share updates"]
        let send = app.buttons["Send update"]
        let done = app.buttons["Done"]
        XCTAssertTrue(toggle.wait(for: \.isHittable, toEqual: true, timeout: 5))
        XCTAssertTrue(app.staticTexts["Private"].exists)
        XCTAssertFalse(send.exists)
        toggle.tap()
        XCTAssertTrue(app.staticTexts["Sharing enabled"].waitForExistence(timeout: 4))
        XCTAssertTrue(app.staticTexts["Updates sent: 0"].exists)
        send.tap()
        XCTAssertTrue(app.staticTexts["Updates sent: 1"].waitForExistence(timeout: 4))
        send.tap()
        XCTAssertTrue(app.staticTexts["Updates sent: 2"].waitForExistence(timeout: 4))
        toggle.tap()
        XCTAssertTrue(send.waitForNonExistence(timeout: 4))
        toggle.tap()
        XCTAssertTrue(app.staticTexts["Updates sent: 0"].waitForExistence(timeout: 4))
        done.tap()
        XCTAssertTrue(web.staticTexts[name + " closed"].waitForExistence(timeout: 5))
        XCTAssertFalse(toggle.exists)
        open.tap()
        XCTAssertTrue(toggle.wait(for: \.isHittable, toEqual: true, timeout: 5))
        XCTAssertEqual(toggle.value as? String, "0")
        XCTAssertFalse(send.exists)
        done.tap()
        XCTAssertTrue(toggle.waitForNonExistence(timeout: 5))
    }

    private func checkPalette(_ colors: [Int], timeout: TimeInterval = 4) throws {
        let deadline = Date().addingTimeInterval(timeout)
        repeat {
            let shot = XCUIScreen.main.screenshot()
            let counts = try pixelCounts(shot, colors)
            if counts.allSatisfy({ $0 > 50 }) {
                for (color, count) in zip(colors, counts) { print("Color", String(color, radix: 16), count) }
                return
            }
            if Date() >= deadline {
                add(XCTAttachment(screenshot: shot))
                XCTFail("Missing native palette \(colors.map { String($0, radix: 16) }) with counts \(counts)")
                return
            }
            RunLoop.current.run(until: Date().addingTimeInterval(0.15))
        } while true
    }

    private func pixelCounts(_ shot: XCUIScreenshot, _ colors: [Int]) throws -> [Int] {
        let image = try XCTUnwrap(shot.image.cgImage)
        let context = try XCTUnwrap(CGContext(data: nil, width: image.width, height: image.height,
            bitsPerComponent: 8, bytesPerRow: image.width * 4, space: CGColorSpace(name: CGColorSpace.sRGB)!,
            bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue))
        context.draw(image, in: CGRect(x: 0, y: 0, width: image.width, height: image.height))
        let data = try XCTUnwrap(context.data).assumingMemoryBound(to: UInt8.self)
        return colors.map { rgb in
            let red = rgb >> 16, green = (rgb >> 8) & 255, blue = rgb & 255
            var count = 0
            for i in stride(from: 0, to: image.width * image.height * 4, by: 4) {
                if abs(Int(data[i]) - red) <= 3 && abs(Int(data[i+1]) - green) <= 3 && abs(Int(data[i+2]) - blue) <= 3 {
                    count += 1
                }
            }
            return count
        }
    }

    func testAccessibility() {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        app.launch()
        let web = app.webViews.firstMatch
        XCTAssertTrue(web.staticTexts["Ready"].waitForExistence(timeout: 10))
        web.buttons["Accessibility"].tap()
        let heading = app.staticTexts["Trail heading"]
        XCTAssertTrue(heading.waitForExistence(timeout: 5))
        print("Heading height", heading.frame.height)
        let map = app.buttons["Trail map"]
        XCTAssertTrue(map.isSelected)
        app.buttons["Run action"].tap()
        XCTAssertTrue(app.staticTexts["Action complete"].waitForExistence(timeout: 5))
        XCTAssertFalse(app.buttons["Map"].isSelected)
        XCTAssertFalse(map.exists)
        app.buttons["Restore actions"].tap()
        XCTAssertTrue(app.staticTexts["Restored"].waitForExistence(timeout: 5))
        XCTAssertTrue(map.isSelected)
        app.buttons["Run action"].tap()
        XCTAssertTrue(app.staticTexts["Action complete"].waitForExistence(timeout: 5))
        app.buttons["Map"].tap()
        XCTAssertTrue(app.staticTexts["Map opened"].waitForExistence(timeout: 5))
        app.buttons["Done"].tap()
        XCTAssertTrue(web.staticTexts["Accessibility closed"].waitForExistence(timeout: 5))
    }

    func testGestures() {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        app.launch()
        let web = app.webViews.firstMatch
        XCTAssertTrue(web.staticTexts["Ready"].waitForExistence(timeout: 10))
        web.buttons["Gestures"].tap()
        let button = app.buttons["Hold or swipe"]
        XCTAssertTrue(button.waitForExistence(timeout: 5))
        button.tap()
        XCTAssertTrue(app.staticTexts["1 Tapped"].waitForExistence(timeout: 4))
        button.press(forDuration: 0.9)
        XCTAssertTrue(app.staticTexts["2 Held"].waitForExistence(timeout: 4))
        let center = button.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5))
        center.press(forDuration: 0.05, thenDragTo: center.withOffset(CGVector(dx: 26, dy: 0)),
                     withVelocity: .slow, thenHoldForDuration: 0.1)
        XCTAssertTrue(app.staticTexts["2 Held"].exists)
        button.swipeLeft()
        XCTAssertTrue(app.staticTexts["3 Swiped left"].waitForExistence(timeout: 4))
        button.swipeRight()
        XCTAssertTrue(app.staticTexts["4 Swiped right"].waitForExistence(timeout: 4))
        let source = app.buttons["Trail map"], target = app.buttons["Saved trips"]
        source.press(forDuration: 1.1, thenDragTo: target, withVelocity: .slow, thenHoldForDuration: 0.4)
        XCTAssertTrue(app.staticTexts["5 Dropped Map"].waitForExistence(timeout: 4))
        source.tap()
        XCTAssertTrue(app.staticTexts["6 Selected map"].waitForExistence(timeout: 4))
        target.tap()
        XCTAssertTrue(app.staticTexts["7 Saved map"].waitForExistence(timeout: 4))
        app.buttons["Done"].tap()
        XCTAssertTrue(web.staticTexts["Gestures closed"].waitForExistence(timeout: 5))
    }

    func testStyles() throws {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        app.launchEnvironment["CROSSBIND_TEST_APPEARANCE"] = "1"
        app.launch()
        let web = app.webViews.firstMatch
        XCTAssertTrue(web.staticTexts["Ready"].waitForExistence(timeout: 10))
        web.buttons["Styles"].tap()
        let title = app.staticTexts["Cedar Ridge"]
        XCTAssertTrue(title.waitForExistence(timeout: 5))
        let initial = title.frame
        try checkPalette([0xe9f3ed, 0x9dc7b5, 0x102f2a, 0x146047])
        app.buttons["Theme"].tap()
        XCTAssertTrue(app.buttons["Remove styles"].waitForExistence(timeout: 5))
        try checkPalette([0x0c211c, 0x1a3730, 0x427665, 0xf4fff9, 0x98e7c5])
        app.buttons["Remove styles"].tap()
        XCTAssertTrue(app.buttons["Restore styles"].waitForExistence(timeout: 4))
        XCTAssertLessThan(title.frame.height, initial.height)
        XCTAssertEqual(initial.minX - title.frame.minX, 12, accuracy: 1)
        app.buttons["Restore styles"].tap()
        XCTAssertTrue(app.buttons["Remove styles"].waitForExistence(timeout: 4))
        XCTAssertEqual(title.frame.height, initial.height, accuracy: 1)
        XCTAssertEqual(title.frame.minX, initial.minX, accuracy: 1)
        try checkPalette([0x1a3730, 0x427665])
        app.buttons["Theme"].tap()
        try checkPalette([0xe9f3ed, 0x9dc7b5, 0x102f2a, 0x146047])
        app.buttons["Done"].tap()
        XCTAssertTrue(web.staticTexts["Styles closed"].waitForExistence(timeout: 5))
    }

    func testLayout() {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        app.launch()
        let web = app.webViews.firstMatch
        XCTAssertTrue(web.staticTexts["Ready"].waitForExistence(timeout: 10))
        web.buttons["Layout"].tap()
        XCTAssertTrue(app.buttons["First"].waitForExistence(timeout: 5))
        let first = app.buttons["First"].frame, second = app.buttons["Second"].frame
        let left = app.buttons["Left"].frame, right = app.buttons["Right"].frame
        XCTAssertEqual(first.width * 2, second.width, accuracy: 2)
        XCTAssertEqual(left.width, 88, accuracy: 1)
        XCTAssertEqual(left.height, 48, accuracy: 1)
        XCTAssertEqual(right.minX - left.maxX, 8, accuracy: 1)
        app.buttons["Change layout"].tap()
        XCTAssertTrue(app.buttons["Restore layout"].waitForExistence(timeout: 4))
        let large = app.buttons["First"].frame, small = app.buttons["Second"].frame
        let moved = app.buttons["Right"].frame, done = app.buttons["Done"].frame
        print("Layout frames", first, second, left, right, large, small, moved, done)
        XCTAssertEqual(large.width, small.width * 2, accuracy: 2)
        XCTAssertEqual(moved.minY - right.minY, 44, accuracy: 1)
        XCTAssertEqual(moved.maxX, small.maxX, accuracy: 1)
        XCTAssertEqual(done.maxX, small.maxX, accuracy: 1)
        XCTAssertEqual(done.minY - first.minY, 300, accuracy: 1)
        app.buttons["Restore layout"].tap()
        XCTAssertTrue(app.buttons["Change layout"].waitForExistence(timeout: 4))
        XCTAssertEqual(app.buttons["Right"].frame.minX, right.minX, accuracy: 1)
        app.buttons["Done"].tap()
        XCTAssertTrue(web.staticTexts["Layout closed"].waitForExistence(timeout: 5))
    }

    func testCancelTaskWithKeyboard() {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        app.launch()
        let web = app.webViews.firstMatch
        XCTAssertTrue(web.staticTexts["Ready"].waitForExistence(timeout: 10))
        web.buttons["Tasks"].tap()
        let table = app.tables["Task list"]
        XCTAssertTrue(table.waitForExistence(timeout: 6))
        let bottom = table.frame.maxY
        let input = app.textFields["Task title"]
        let keyboard = app.keyboards.firstMatch
        app.navigationBars["Tasks"].buttons["+ New task"].tap()
        XCTAssertTrue(input.wait(for: \.isHittable, toEqual: true, timeout: 5))
        input.tap()
        XCTAssertTrue(keyboard.waitForExistence(timeout: 4))
        app.navigationBars["New task"].buttons["Cancel"].tap()
        XCTAssertTrue(keyboard.waitForNonExistence(timeout: 5))
        XCTAssertTrue(table.waitForExistence(timeout: 5))
        XCTAssertEqual(table.frame.maxY, bottom, accuracy: 1)
        XCTAssertTrue(app.tabBars.buttons["Done"].isHittable)
    }

    func testTasks() {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        let web = app.webViews.firstMatch
        let title = "Sprint" + String(Int(Date().timeIntervalSince1970) % 1000000)
        let table = app.tables["Task list"]
        let task = table.cells.matching(NSPredicate(format: "label BEGINSWITH %@", title)).firstMatch
        func launchTasks() {
            app.launch()
            XCTAssertTrue(web.staticTexts["Ready"].waitForExistence(timeout: 10))
            web.buttons["Tasks"].tap()
            XCTAssertTrue(table.waitForExistence(timeout: 6))
        }
        launchTasks()
        XCTAssertFalse(web.buttons["+ New task"].exists)
        app.navigationBars["Tasks"].buttons["+ New task"].tap()
        let input = app.textFields["Task title"]
        XCTAssertTrue(input.waitForExistence(timeout: 6))
        XCTAssertFalse(app.buttons["Save task"].isEnabled)
        input.tap()
        input.typeText(title + "\n")
        app.segmentedControls.firstMatch.buttons["High"].tap()
        app.buttons["Save task"].tap()
        XCTAssertTrue(task.waitForExistence(timeout: 6))
        app.terminate()
        launchTasks()
        XCTAssertTrue(task.label.contains("High"))
        let identifier = task.identifier
        task.tap()
        app.segmentedControls.firstMatch.buttons["Low"].tap()
        app.buttons["Save task"].tap()
        XCTAssertTrue(task.waitForExistence(timeout: 5))
        XCTAssertEqual(task.identifier, identifier)
        XCTAssertTrue(task.label.contains("Low"))
        app.buttons["Sort"].tap()
        app.buttons["Priority"].tap()
        XCTAssertTrue(app.staticTexts["Sort by priority"].waitForExistence(timeout: 4))
        task.swipeLeft()
        app.buttons["Toggle done"].firstMatch.tap()
        app.tabBars.buttons["Done"].tap()
        task.tap()
        let completed = app.switches["Completed"]
        XCTAssertTrue(completed.waitForExistence(timeout: 5))
        XCTAssertEqual(completed.value as? String, "1")
        completed.tap()
        app.buttons["Cancel"].tap()
        XCTAssertTrue(task.waitForExistence(timeout: 5))
        XCTAssertTrue(app.tabBars.buttons["Done"].isSelected)
        task.tap()
        XCTAssertTrue(completed.waitForExistence(timeout: 5))
        XCTAssertEqual(completed.value as? String, "1")
        app.buttons["Delete task"].tap()
        app.buttons["Confirm deletion"].tap()
        XCTAssertTrue(table.waitForExistence(timeout: 5))
        XCTAssertFalse(task.exists)
        let search = app.searchFields.firstMatch
        search.tap()
        search.typeText(title + "\n")
        XCTAssertTrue(app.staticTexts["No matching tasks"].waitForExistence(timeout: 5))
        app.buttons["Close tasks"].tap()
        XCTAssertTrue(web.buttons["Open detail"].waitForExistence(timeout: 5))
    }

    func testWidgets() {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        app.launch()
        let web = app.webViews.firstMatch
        XCTAssertTrue(web.staticTexts["Ready"].waitForExistence(timeout: 10))
        web.buttons["Widgets"].tap()
        let spinner = app.activityIndicators["Loading routes"]
        XCTAssertTrue(spinner.waitForExistence(timeout: 5))
        app.buttons["Stop"].tap()
        XCTAssertTrue(spinner.waitForNonExistence(timeout: 4))
        app.buttons["Start"].tap()
        XCTAssertTrue(spinner.waitForExistence(timeout: 4))
        app.segmentedControls.firstMatch.buttons["Saved"].tap()
        XCTAssertTrue(app.staticTexts["Filter Saved"].waitForExistence(timeout: 4))
        let counter = app.steppers.firstMatch
        let minus = counter.buttons["Decrement"], plus = counter.buttons["Increment"]
        XCTAssertFalse(minus.isEnabled)
        plus.tap()
        XCTAssertTrue(app.staticTexts["People 4"].waitForExistence(timeout: 4))
        plus.tap()
        XCTAssertTrue(app.staticTexts["People 6"].waitForExistence(timeout: 4))
        XCTAssertFalse(plus.isEnabled)
        minus.tap()
        XCTAssertTrue(app.staticTexts["People 4"].waitForExistence(timeout: 4))
        app.buttons["Sort"].tap()
        app.buttons["Shortest"].tap()
        XCTAssertTrue(app.staticTexts["Sort Shortest"].waitForExistence(timeout: 4))
        app.buttons["Trail"].tap()
        XCTAssertTrue(app.staticTexts["Opened trail"].waitForExistence(timeout: 4))
        app.buttons["Trail"].press(forDuration: 1)
        app.buttons["Bookmark"].tap()
        XCTAssertTrue(app.staticTexts["Action Bookmark"].waitForExistence(timeout: 4))
        let search = app.searchFields.firstMatch
        search.tap()
        search.typeText("Pine")
        XCTAssertTrue(app.staticTexts["Query Pine"].waitForExistence(timeout: 4))
        search.typeText("\n")
        XCTAssertTrue(app.staticTexts["Submitted Pine"].waitForExistence(timeout: 4))
        app.buttons["Done"].tap()
        XCTAssertTrue(web.staticTexts["Widgets closed"].waitForExistence(timeout: 5))
    }

    func testScrollFromButton() {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        app.launch()
        let web = app.webViews.firstMatch
        XCTAssertTrue(web.staticTexts["Ready"].waitForExistence(timeout: 10))
        web.buttons["Form controls"].tap()
        let scroll = app.scrollViews.containing(.button, identifier: "Save task").firstMatch
        XCTAssertTrue(scroll.waitForExistence(timeout: 5))
        scroll.swipeUp()
        let complete = app.buttons["Complete task"]
        XCTAssertTrue(complete.wait(for: \.isHittable, toEqual: true, timeout: 2), app.debugDescription)
        let y = complete.frame.midY
        let start = complete.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5))
        start.press(forDuration: 0.2, thenDragTo: start.withOffset(CGVector(dx: 0, dy: 80)),
                    withVelocity: .slow, thenHoldForDuration: 0.2)
        XCTAssertGreaterThan(complete.frame.midY, y + 30)
        XCTAssertTrue(app.staticTexts["Completed 25%"].exists)
        complete.tap()
        XCTAssertTrue(app.staticTexts["Completed 100%"].waitForExistence(timeout: 4))
    }

    func testTurn() {
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        app.launch()
        let web = app.webViews.firstMatch
        XCTAssertTrue(web.staticTexts["Ready"].waitForExistence(timeout: 10))
        let upright = web.frame.width
        XCUIDevice.shared.orientation = .landscapeLeft
        defer { XCUIDevice.shared.orientation = .portrait }
        let turned = expectation(for: NSPredicate { _, _ in app.frame.width > upright && web.frame.width == app.frame.width }, evaluatedWith: nil)
        wait(for: [turned], timeout: 5)
        XCTAssertTrue(app.tabBars.buttons["Saved"].isHittable)
    }

    func testControls() {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        app.launch()
        let web = app.webViews.firstMatch
        XCTAssertTrue(web.staticTexts["Ready"].waitForExistence(timeout: 10))
        web.buttons["Form controls"].tap()
        let title = app.textFields["Task title"]
        XCTAssertTrue(title.waitForExistence(timeout: 5))
        title.tap()
        title.typeText("Notes\n")
        XCTAssertTrue(app.staticTexts["Task: Notes"].waitForExistence(timeout: 5))
        app.sliders["Completion"].adjust(toNormalizedSliderPosition: 0.75)
        XCTAssertTrue(app.staticTexts["Completed 25%"].waitForNonExistence(timeout: 4))
        XCTAssertTrue(app.progressIndicators["Task progress"].exists)
        app.buttons["Priority"].tap()
        app.buttons["High"].tap()
        XCTAssertTrue(app.staticTexts["Priority: High"].waitForExistence(timeout: 4))
        let date = app.datePickers["Due date"]
        date.coordinate(withNormalizedOffset: CGVector(dx: 0.8, dy: 0.5)).tap()
        let leapDay = app.buttons.matching(NSPredicate(format: "label CONTAINS '29'")).firstMatch
        XCTAssertTrue(leapDay.waitForExistence(timeout: 3), app.debugDescription)
        leapDay.tap()
        let scroll = app.scrollViews.containing(.button, identifier: "Save task").firstMatch
        scroll.swipeUp()
        XCTAssertTrue(app.staticTexts["Due: 2028-02-29"].waitForExistence(timeout: 4))
        app.buttons["Complete task"].tap()
        app.buttons["Save task"].tap()
        XCTAssertTrue(web.staticTexts["Saved Notes High 100% 2028-02-29"].waitForExistence(timeout: 5))
    }

    func testRenderer() {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        app.launch()
        let web = app.webViews.firstMatch
        XCTAssertTrue(web.staticTexts["Ready"].waitForExistence(timeout: 10))
        let open = web.buttons["Renderer"]
        open.tap()
        let toggle = app.switches["Share updates"]
        let done = app.buttons["Done"]
        let detail = app.staticTexts["Everyone in the workspace can read updates."]
        XCTAssertTrue(toggle.wait(for: \.isHittable, toEqual: true, timeout: 5))
        XCTAssertTrue(app.staticTexts["Private"].exists)
        XCTAssertFalse(detail.exists)
        toggle.tap()
        XCTAssertTrue(detail.waitForExistence(timeout: 4))
        XCTAssertTrue(app.staticTexts["Sharing enabled"].exists)
        let reverse = app.buttons["Reverse order"]
        XCTAssertLessThan(reverse.frame.minY, done.frame.minY)
        reverse.tap()
        let restore = app.buttons["Restore order"]
        XCTAssertTrue(restore.waitForExistence(timeout: 4))
        XCTAssertGreaterThan(restore.frame.minY, done.frame.minY)
        XCTAssertEqual(toggle.value as? String, "1")
        toggle.tap()
        XCTAssertTrue(detail.waitForNonExistence(timeout: 4))
        done.tap()
        XCTAssertTrue(toggle.waitForNonExistence(timeout: 4))
        open.tap()
        XCTAssertTrue(reverse.waitForExistence(timeout: 5))
        toggle.tap()
        XCTAssertTrue(detail.waitForExistence(timeout: 4))
        done.tap()
        XCTAssertTrue(web.staticTexts["Shared"].waitForExistence(timeout: 5))
        XCTAssertFalse(toggle.exists)
    }

    func testReactiveSheet() {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        app.launch()
        let web = app.webViews.firstMatch
        XCTAssertTrue(web.staticTexts["Ready"].waitForExistence(timeout: 10))
        web.buttons["Rules"].tap()
        let name = app.textFields["Folder name"]
        let alias = app.textFields["Shared name"]
        let share = app.switches["Share folder"].firstMatch
        let save = app.buttons["save"]
        XCTAssertTrue(name.wait(for: \.isHittable, toEqual: true, timeout: 5))
        XCTAssertTrue(alias.waitForNonExistence(timeout: 4))
        name.tap()
        name.typeText("Taken")
        XCTAssertTrue(save.wait(for: \.isEnabled, toEqual: true, timeout: 5))
        share.tap()
        XCTAssertTrue(alias.waitForExistence(timeout: 4))
        XCTAssertEqual(alias.value as? String, "Taken")
        save.tap()
        XCTAssertTrue(app.staticTexts["Name already taken"].waitForExistence(timeout: 5))
        XCTAssertEqual(name.value as? String, "Taken")
        name.tap()
        name.typeText("2")
        XCTAssertTrue(save.wait(for: \.isEnabled, toEqual: true, timeout: 5))
        save.tap()
        XCTAssertTrue(web.staticTexts["Saved Taken2 Taken"].waitForExistence(timeout: 6))
    }

    func testContentSheet() {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        app.launch()
        let web = app.webViews.firstMatch
        XCTAssertTrue(web.staticTexts["Ready"].waitForExistence(timeout: 10))
        let open = web.buttons["New folder"]
        open.tap()
        let input = app.textFields["Folder name"]
        let submit = app.buttons["create"]
        let pin = app.switches["Pin to favorites"].firstMatch
        XCTAssertTrue(input.wait(for: \.isHittable, toEqual: true, timeout: 5))
        let summary = app.tables.descendants(matching: .any)
            .matching(NSPredicate(format: "label == %@", "Workspace, Selected documents, 3")).firstMatch
        XCTAssertTrue(summary.exists, app.tables.firstMatch.debugDescription)
        XCTAssertTrue(submit.exists)
        XCTAssertFalse(submit.isEnabled)
        input.tap()
        input.typeText("Notes")
        XCTAssertTrue(submit.wait(for: \.isEnabled, toEqual: true, timeout: 5))
        pin.tap()
        submit.tap()
        XCTAssertTrue(web.staticTexts["create Notes true"].waitForExistence(timeout: 5))
        open.tap()
        XCTAssertTrue(input.wait(for: \.isHittable, toEqual: true, timeout: 5))
        XCTAssertFalse(submit.isEnabled)
        XCTAssertEqual(pin.value as? String, "0")
        input.tap()
        input.typeText("   ")
        XCTAssertFalse(submit.isEnabled)
        input.typeText("Draft")
        XCTAssertTrue(submit.wait(for: \.isEnabled, toEqual: true, timeout: 5))
        app.navigationBars["New folder"].buttons["Cancel"].tap()
        XCTAssertTrue(web.staticTexts["Cancelled"].waitForExistence(timeout: 5))
        open.tap()
        XCTAssertTrue(input.wait(for: \.isHittable, toEqual: true, timeout: 5))
        XCTAssertFalse(submit.isEnabled)
        app.navigationBars["New folder"].buttons["Cancel"].tap()
        XCTAssertTrue(input.waitForNonExistence(timeout: 5))
    }

    func testSheet() {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        app.launch()
        let web = app.webViews.firstMatch
        XCTAssertTrue(web.staticTexts["Ready"].waitForExistence(timeout: 10))
        let open = web.buttons["Search folders"]
        open.tap()
        let bar = app.navigationBars["Folders"]
        XCTAssertTrue(bar.waitForExistence(timeout: 5))
        let table = app.tables.firstMatch
        XCTAssertTrue(table.cells.staticTexts["Folder 1"].wait(for: \.isHittable, toEqual: true, timeout: 5))
        let mediumY = bar.frame.minY
        XCTAssertGreaterThan(mediumY, app.frame.height * 0.3)
        // End both drags at rest. A fling during expansion can leave XCTest
        // waiting for animation completion after the sheet reopens for search.
        let expand = table.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.75))
        expand.press(forDuration: 0.05, thenDragTo: expand.withOffset(CGVector(dx: 0, dy: -mediumY * 0.8)),
                     withVelocity: .slow, thenHoldForDuration: 0.2)
        XCTAssertLessThan(bar.frame.minY, mediumY * 0.6)
        let from = table.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.72))
        let to = table.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.35))
        from.press(forDuration: 0.05, thenDragTo: to, withVelocity: .slow, thenHoldForDuration: 0.2)
        XCTAssertFalse(table.cells.staticTexts["Folder 1"].isHittable)
        XCTAssertLessThan(bar.frame.minY, mediumY * 0.6)
        bar.buttons["Cancel"].tap()
        XCTAssertTrue(web.staticTexts["Cancelled"].waitForExistence(timeout: 5))
        open.tap()
        let field = app.searchFields.firstMatch
        XCTAssertTrue(field.wait(for: \.isHittable, toEqual: true, timeout: 5))
        field.tap()
        field.typeText("72")
        let match = table.cells.staticTexts["Folder 72"]
        XCTAssertTrue(match.wait(for: \.isHittable, toEqual: true, timeout: 5))
        if app.keyboards.firstMatch.exists {
            XCTAssertLessThan(bar.frame.minY, mediumY * 0.6)
            XCTAssertLessThan(match.frame.maxY, app.keyboards.firstMatch.frame.minY)
        }
        XCTAssertFalse(table.cells.staticTexts["Folder 1"].exists)
        match.tap()
        XCTAssertTrue(web.staticTexts["folder-72"].waitForExistence(timeout: 5))
        open.tap()
        XCTAssertTrue(bar.waitForExistence(timeout: 5))
        let start = bar.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.3))
        let end = app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.94))
        start.press(forDuration: 0.05, thenDragTo: end, withVelocity: .fast, thenHoldForDuration: 0.1)
        XCTAssertTrue(web.staticTexts["Cancelled"].waitForExistence(timeout: 5))
    }

    func testStackScrollPosition() {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        app.launch()
        let web = app.webViews.firstMatch
        XCTAssertTrue(web.staticTexts["Ready"].waitForExistence(timeout: 10))
        web.buttons["Open detail"].tap()
        XCTAssertTrue(web.buttons["Save draft"].waitForExistence(timeout: 4))
        web.buttons["Save draft"].tap()
        let bottom = web.buttons["Review from bottom"]
        web.swipeUp()
        XCTAssertTrue(bottom.wait(for: \.isHittable, toEqual: true, timeout: 5))
        let before = bottom.frame.minY
        bottom.tap()
        XCTAssertTrue(web.staticTexts["Draft 42"].waitForExistence(timeout: 5))
        web.buttons["Return to draft"].tap()
        XCTAssertTrue(bottom.wait(for: \.isHittable, toEqual: true, timeout: 5))
        XCTAssertEqual(bottom.frame.minY, before, accuracy: 2)
    }

    func testNavigationStack() {
        checkNavigationStack(startX: 0.03)
    }

    func testTaskEdgeWithKeyboard() {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        app.launch()
        let web = app.webViews.firstMatch
        XCTAssertTrue(web.staticTexts["Ready"].waitForExistence(timeout: 10))
        web.buttons["Tasks"].tap()
        let table = app.tables["Task list"]
        XCTAssertTrue(table.waitForExistence(timeout: 6))
        let bottom = table.frame.maxY
        let input = app.textFields["Task title"]
        let keyboard = app.keyboards.firstMatch
        func drag(_ x: CGFloat) {
            let start = app.coordinate(withNormalizedOffset: CGVector(dx: 0.02, dy: 0.40))
            let end = app.coordinate(withNormalizedOffset: CGVector(dx: x, dy: 0.40))
            start.press(forDuration: 0.04, thenDragTo: end, withVelocity: .slow, thenHoldForDuration: 0.25)
        }
        app.navigationBars["Tasks"].buttons["+ New task"].tap()
        XCTAssertTrue(input.wait(for: \.isHittable, toEqual: true, timeout: 5))
        input.tap()
        XCTAssertTrue(keyboard.waitForExistence(timeout: 5))
        input.typeText("12")
        drag(0.20)
        XCTAssertTrue(keyboard.exists)
        // No second tap. The cancelled gesture must keep the same first responder.
        input.typeText("3")
        XCTAssertEqual(input.value as? String, "123")
        drag(0.76)
        XCTAssertTrue(keyboard.waitForNonExistence(timeout: 5))
        XCTAssertTrue(table.waitForExistence(timeout: 5))
        XCTAssertEqual(table.frame.maxY, bottom, accuracy: 1)
        XCTAssertTrue(app.tabBars.buttons["Done"].isHittable)
    }

    func testTaskEdgeNavigation() {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        app.launch()
        let web = app.webViews.firstMatch
        XCTAssertTrue(web.staticTexts["Ready"].waitForExistence(timeout: 10))
        web.buttons["Tasks"].tap()
        let table = app.tables["Task list"]
        XCTAssertTrue(table.waitForExistence(timeout: 6))
        app.navigationBars["Tasks"].buttons["+ New task"].tap()
        let input = app.textFields["Task title"]
        XCTAssertTrue(input.wait(for: \.isHittable, toEqual: true, timeout: 5))
        let start = app.coordinate(withNormalizedOffset: CGVector(dx: 0.02, dy: 0.55))
        func drag(to x: CGFloat, y: CGFloat = 0.55) {
            let end = app.coordinate(withNormalizedOffset: CGVector(dx: x, dy: y))
            start.press(forDuration: 0.04, thenDragTo: end, withVelocity: .slow, thenHoldForDuration: 0.35)
        }
        // A mostly vertical drag must not take over scrolling.
        drag(to: 0.45, y: 0.16)
        XCTAssertTrue(input.isHittable)
        // Travel 41% then 43% of the width. The 42% threshold counts from
        // touch-down, including the first few points before pan recognition.
        drag(to: 0.43)
        XCTAssertTrue(input.isHittable)
        drag(to: 0.45)
        XCTAssertTrue(table.waitForExistence(timeout: 5))
        XCTAssertTrue(app.tabBars.buttons["Done"].isHittable)
        let far = app.coordinate(withNormalizedOffset: CGVector(dx: 0.9, dy: 0.55))
        start.press(forDuration: 0.04, thenDragTo: far, withVelocity: .fast, thenHoldForDuration: 0)
        XCTAssertTrue(web.buttons["Tasks"].wait(for: \.isHittable, toEqual: true, timeout: 5))
    }

    func testNavigationStackAtEdge() {
        checkNavigationStack(startX: 0.003)
    }

    private func checkNavigationStack(startX: CGFloat) {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        app.launch()
        let web = app.webViews.firstMatch
        XCTAssertTrue(web.staticTexts["Ready"].waitForExistence(timeout: 10))
        web.buttons["Open detail"].tap()
        XCTAssertTrue(web.buttons["Save draft"].waitForExistence(timeout: 4))
        web.buttons["Save draft"].tap()
        XCTAssertEqual(web.textFields["Draft"].value as? String, "Draft 42")
        web.buttons["Review note"].tap()
        XCTAssertTrue(web.staticTexts["Draft 42"].waitForExistence(timeout: 5))
        func swipe(_ distance: CGFloat) {
            let start = app.coordinate(withNormalizedOffset: CGVector(dx: startX, dy: 0.55))
            let end = app.coordinate(withNormalizedOffset: CGVector(dx: distance, dy: 0.55))
            start.press(forDuration: 0.04, thenDragTo: end, withVelocity: .slow, thenHoldForDuration: 0.35)
        }
        swipe(0.18)
        XCTAssertTrue(web.buttons["Return to draft"].isHittable)
        swipe(0.8)
        XCTAssertTrue(web.buttons["Review note"].waitForExistence(timeout: 5))
        XCTAssertEqual(web.textFields["Draft"].value as? String, "Draft 42")
        swipe(0.8)
        XCTAssertTrue(web.buttons["Open detail"].waitForExistence(timeout: 5))
    }

    func testRowActions() {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        app.launch()
        let web = app.webViews.firstMatch
        XCTAssertTrue(web.staticTexts["Ready"].waitForExistence(timeout: 10))
        web.buttons["Directory"].tap()
        web.buttons["Inbox"].tap()
        let table = app.tables["Conversations"]
        let first = table.cells["chat-0"]
        XCTAssertTrue(first.waitForExistence(timeout: 5))
        first.swipeLeft()
        let archive = app.buttons["Archive"].firstMatch
        XCTAssertTrue(archive.waitForExistence(timeout: 4))
        archive.tap()
        XCTAssertTrue(first.waitForNonExistence(timeout: 5))
        XCTAssertTrue(table.cells["chat-1"].isHittable)
        web.buttons["Undo"].tap()
        XCTAssertTrue(first.waitForExistence(timeout: 5))
        first.press(forDuration: 1)
        let insert = app.buttons["New above"].firstMatch
        XCTAssertTrue(insert.waitForExistence(timeout: 4))
        insert.tap()
        XCTAssertTrue(table.cells["chat-10000"].waitForExistence(timeout: 5))
        first.tap()
        XCTAssertTrue(web.staticTexts["Selected chat-0 at 1"].waitForExistence(timeout: 5))
    }

    func testCustomRows() {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        app.launch()
        let web = app.webViews.firstMatch
        XCTAssertTrue(web.staticTexts["Ready"].waitForExistence(timeout: 10))
        web.buttons["Directory"].tap()
        web.buttons["Inbox"].tap()
        let table = app.tables["Conversations"]
        XCTAssertTrue(table.waitForExistence(timeout: 5))
        XCTAssertEqual(table.cells["chat-0"].label, "Conversation 1, See you tomorrow, 7")
        XCTAssertEqual(table.cells["chat-1"].label, "Conversation 2, Photo received")
        table.swipeUp()
        web.buttons["Go to 5001"].tap()
        let target = table.cells["chat-5000"]
        XCTAssertTrue(target.waitForExistence(timeout: 5))
        XCTAssertEqual(target.label, "Conversation 5001, Thanks for the update")
        target.tap()
        XCTAssertTrue(web.staticTexts["Selected chat-5000 at 5000"].waitForExistence(timeout: 5))
        web.buttons["Directory"].tap()
        web.buttons["Inbox"].tap()
        XCTAssertTrue(table.waitForExistence(timeout: 5))
        web.buttons["Favorites"].tap()
        XCTAssertEqual(table.cells["favorite"].label, "Starred record, Pinned")
        table.cells["favorite"].tap()
        XCTAssertTrue(web.staticTexts["Selected favorite at 0"].waitForExistence(timeout: 5))
    }

    func testRowUpdate() {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        app.launch()
        let web = app.webViews.firstMatch
        XCTAssertTrue(web.staticTexts["Ready"].waitForExistence(timeout: 10))
        web.buttons["Directory"].tap()
        web.buttons["Go to 5001"].tap()
        let cell = app.tables["Directory entries"].cells["5000"]
        XCTAssertTrue(cell.waitForExistence(timeout: 5))
        XCTAssertTrue(cell.isHittable)
        let before = cell.frame
        web.buttons["Rename"].tap()
        XCTAssertTrue(cell.staticTexts["Renamed"].waitForExistence(timeout: 5))
        XCTAssertEqual(cell.frame.minY, before.minY, accuracy: 0.5)
        XCTAssertTrue(cell.isHittable)
    }

    func testDirectory() throws {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        app.launch()
        let web = app.webViews.firstMatch
        XCTAssertTrue(web.staticTexts["Ready"].waitForExistence(timeout: 10))
        let table = app.tables["Directory entries"]
        web.buttons["Directory"].tap()
        XCTAssertTrue(table.waitForExistence(timeout: 5))
        XCTAssertTrue(table.cells["0"].isHittable)
        web.buttons["Go to 5001"].tap()
        XCTAssertTrue(table.cells["5000"].waitForExistence(timeout: 5))
        // The jump loads [4925, 5075). Cross both ends by touch alone.
        let upper = table.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.1))
        let lower = table.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.9))
        let speed = XCUIGestureVelocity(rawValue: 3600)
        for older in [true, false] {
            var crossed = false
            for _ in 0..<14 where !crossed {
                let start = older ? upper : lower
                start.press(forDuration: 0.05, thenDragTo: older ? lower : upper, withVelocity: speed, thenHoldForDuration: 0)
                let snapshot = try table.snapshot()
                let visible = snapshot.children.compactMap { cell -> Int? in
                    guard cell.frame.intersects(snapshot.frame) else { return nil }
                    return Int(cell.identifier)
                }.sorted()
                let low = try XCTUnwrap(visible.first)
                let high = try XCTUnwrap(visible.last)
                XCTAssertEqual(visible, Array(low...high))
                print("Directory range", low, high)
                crossed = older ? low < 4925 : high >= 5075
            }
            XCTAssertTrue(crossed)
            web.buttons["Go to 5001"].tap()
            XCTAssertTrue(table.cells["5000"].isHittable)
        }
        table.cells["5000"].tap()
        XCTAssertTrue(web.staticTexts["Selected 5000 at 5000"].waitForExistence(timeout: 5))
        XCTAssertFalse(table.exists)
        web.buttons["Directory"].tap()
        web.buttons["Favorites"].tap()
        table.cells["favorite"].tap()
        XCTAssertTrue(web.staticTexts["Selected favorite at 0"].waitForExistence(timeout: 5))
        web.buttons["Directory"].tap()
        web.buttons["Close"].tap()
        XCTAssertFalse(table.exists)
    }

    func testNativeUI() {
        continueAfterFailure = false
        let app = XCUIApplication(bundleIdentifier: "dev.crossbind.crossbind-e2e-native-ui")
        app.launch()
        let web = app.webViews.firstMatch
        func status(_ message: String) {
            XCTAssertTrue(web.staticTexts[message].waitForExistence(timeout: 5), message)
        }
        status("Ready")
        app.navigationBars.buttons["Edit"].tap()
        status("action edit")
        app.tabBars.buttons["Saved"].tap()
        status("tab saved")

        web.buttons["Open detail"].tap()
        XCTAssertTrue(web.buttons["Go back"].waitForExistence(timeout: 3))
        web.buttons["Go back"].tap()
        XCTAssertTrue(web.buttons["Open detail"].waitForExistence(timeout: 3))
        web.buttons["Choose an action"].tap()
        app.sheets.buttons["Inbox"].tap()
        status("inbox")
        web.buttons["Open sheet"].tap()
        app.tables.cells.staticTexts["Saved"].tap()
        status("saved")
        web.buttons["Browse 10,000 native rows"].tap()
        app.tables.cells.staticTexts["Record 2"].tap()
        status("1")
        web.buttons["Open sheet"].tap()
        app.navigationBars.buttons["Cancel"].tap()
        status("Cancelled")
        web.buttons["Browse 10,000 web rows"].tap()
        XCTAssertTrue(web.staticTexts["Record 1"].waitForExistence(timeout: 3))
        web.buttons["Close web list"].tap()
        web.buttons["Play selection feedback"].tap()
        web.buttons["Pick date"].tap()
        app.navigationBars["Date"].buttons["Done"].tap()
        XCTAssertTrue(web.staticTexts.matching(NSPredicate(format: "label MATCHES %@", "[0-9]{4}-[0-9]{2}-[0-9]{2}"))
            .firstMatch.waitForExistence(timeout: 4))
    }
}
