
const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");

const DynamicControlsPage = require("../pages/DynamicControlsPage");

describe("Dynamic Controls Automation Tests", function () {

    this.timeout(30000);

    let driver;
    let dynamicPage;

    // Open a fresh browser and page before EACH test
    beforeEach(async function () {
        driver = await new Builder()
            .forBrowser("chrome")
            .build();

        await driver.get(
            "https://the-internet.herokuapp.com/dynamic_controls"
        );

        dynamicPage = new DynamicControlsPage(driver);
    });

    // Close browser after EACH test
    afterEach(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    // TEST 1: Remove the checkbox
    it("should remove the checkbox successfully", async function () {

        await dynamicPage.clickRemove();

        // Verify success message
        const message = await dynamicPage.getMessage();

        assert.strictEqual(message, "It's gone!");

        // Verify checkbox is no longer present
        const checkboxPresent = await dynamicPage.isCheckboxPresent();

        assert.strictEqual(checkboxPresent, false);

        console.log("Test 1 Passed: Checkbox removed successfully!");
    });

    // TEST 2: Enable the text field
    it("should enable the text field and enter a name", async function () {

        // Verify text field is initially disabled
        const initiallyEnabled = await dynamicPage.isTextFieldEnabled();

        assert.strictEqual(initiallyEnabled, false);

        // Click Enable and wait
        await dynamicPage.clickEnable();

        // Verify text field is enabled
        const enabled = await dynamicPage.isTextFieldEnabled();

        assert.strictEqual(enabled, true);

        // Enter your name
        const name = "Md. Abdullah Hamim";

        await dynamicPage.enterName(name);

        // Verify entered name
        const enteredName = await dynamicPage.getEnteredName();

        assert.strictEqual(enteredName, name);

        // Verify success message
        const message = await dynamicPage.getMessage();

        assert.strictEqual(message, "It's enabled!");

        console.log("Test 2 Passed: Text field enabled successfully!");
    });

});
