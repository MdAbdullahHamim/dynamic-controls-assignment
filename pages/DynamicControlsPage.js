
const { By, until } = require("selenium-webdriver");

class DynamicControlsPage {
    constructor(driver) {
        this.driver = driver;

        // XPath locators
        this.checkbox = By.xpath("//input[@type='checkbox']");
        this.removeButton = By.xpath("//button[normalize-space()='Remove']");
        this.enableButton = By.xpath("//button[normalize-space()='Enable']");
        this.textField = By.xpath("//input[@type='text']");
        this.message = By.xpath("//p[@id='message']");
    }

    async clickRemove() {
        const checkbox = await this.driver.findElement(this.checkbox);

        await this.driver.findElement(this.removeButton).click();

        // Wait until checkbox is removed
        await this.driver.wait(
            until.stalenessOf(checkbox),
            10000
        );
    }

    async getMessage() {
        const messageElement = await this.driver.wait(
            until.elementLocated(this.message),
            10000
        );

        return await messageElement.getText();
    }

    async isCheckboxPresent() {
        const elements = await this.driver.findElements(this.checkbox);
        return elements.length > 0;
    }

    async isTextFieldEnabled() {
        const field = await this.driver.findElement(this.textField);
        return await field.isEnabled();
    }

    async clickEnable() {
        await this.driver.findElement(this.enableButton).click();

        const field = await this.driver.findElement(this.textField);

        // Wait until text field becomes enabled
        await this.driver.wait(
            until.elementIsEnabled(field),
            10000
        );
    }

    async enterName(name) {
        const field = await this.driver.findElement(this.textField);
        await field.sendKeys(name);
    }

    async getEnteredName() {
        const field = await this.driver.findElement(this.textField);
        return await field.getAttribute("value");
    }
}

module.exports = DynamicControlsPage;
