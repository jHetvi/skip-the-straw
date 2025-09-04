import { element, by, waitFor, device } from 'detox';

class TestHelpers {
    static async waitForElementById(id, timeout = 5000) {
        await waitFor(element(by.id(id)))
            .toBeVisible()
            .withTimeout(timeout);
    }

    static async waitForText(text, timeout = 5000) {
        await waitFor(element(by.text(text)))
            .toBeVisible()
            .withTimeout(timeout);
    }

    static async tapById(id) {
        await element(by.id(id)).tap();
    }

    static async tapByText(text) {
        await element(by.text(text)).tap();
    }

    static async typeText(id, text) {
        await element(by.id(id)).typeText(text);
    }

    static async clearText(id) {
        await element(by.id(id)).clearText();
    }

    static async scrollTo(id, direction = 'down') {
        await element(by.id(id)).scrollTo(direction);
    }

    static async takeScreenshot(name) {
        await device.takeScreenshot(name);
    }

    static async goToHomeScreen() {
        await device.reloadReactNative();
        await this.waitForElementById('homeScreen', 10000);
    }

    static async goToCartScreen() {
        await this.goToHomeScreen();
        await this.tapById('cartButton');
        await this.waitForElementById('cartScreen', 5000);
    }

    static async addBeverageToCart(beverageId) {
        await this.goToHomeScreen();
        await this.tapById(`beverage-${beverageId}`);
        await this.waitForText('Add to Cart', 5000);
        await this.tapByText('Add to Cart');
    }
}

export default TestHelpers;
