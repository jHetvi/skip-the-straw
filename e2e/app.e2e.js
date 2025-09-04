import { device, element, by } from 'detox';
import TestHelpers from './helpers';

describe('Lemonade Stand App', () => {
    beforeAll(async () => {
        await device.launchApp();
    });

    beforeEach(async () => {
        await device.reloadReactNative();
    });

    it('should show home screen with beverages', async () => {
        await TestHelpers.waitForElementById('homeScreen', 10000);

        await expect(element(by.id('header'))).toBeVisible();

        await expect(element(by.id('beveragesList'))).toBeVisible();

        await expect(element(by.id('beverage-1'))).toBeVisible();
    });

    it('should navigate to beverage detail when a beverage is tapped', async () => {
        await TestHelpers.goToHomeScreen();

        await TestHelpers.tapById('beverage-1');

        await TestHelpers.waitForText('Add to Cart');

        await TestHelpers.tapById('backButton');

        await TestHelpers.waitForElementById('homeScreen');
    });

    it('should add a beverage to cart and navigate to cart screen', async () => {
        await TestHelpers.addBeverageToCart('1');

        await TestHelpers.goToCartScreen();

        await expect(element(by.id('cartItemsList'))).toBeVisible();
    });

    it('should allow filtering beverages on home screen', async () => {
        await TestHelpers.goToHomeScreen();

        await TestHelpers.tapByText('Popular');

        await expect(element(by.text('Popular'))).toBeVisible();

        await TestHelpers.tapByText('Popular');
    });

    it('should toggle between grid and list view', async () => {
        await TestHelpers.goToHomeScreen();

        await TestHelpers.takeScreenshot('before-toggle');

        await TestHelpers.tapById('viewToggleButton');

        await TestHelpers.takeScreenshot('after-toggle');

        await TestHelpers.tapById('viewToggleButton');
    });

    it('should handle checkout process', async () => {
        await TestHelpers.addBeverageToCart('1');

        await TestHelpers.goToCartScreen();

        await TestHelpers.tapById('checkoutButton');

        await TestHelpers.typeText('nameInput', 'Test User');
        await TestHelpers.typeText('emailInput', 'test@example.com');
        await TestHelpers.typeText('addressInput', '123 Test St');

        await TestHelpers.tapById('placeOrderButton');

        await TestHelpers.waitForText('Order Confirmed');
    });

    it('should update quantity in cart', async () => {
        await TestHelpers.addBeverageToCart('1');

        await TestHelpers.goToCartScreen();

        await TestHelpers.tapById('increaseQuantity-1');

        await TestHelpers.tapById('decreaseQuantity-1');
    });

    it('should remove item from cart', async () => {
        await TestHelpers.addBeverageToCart('1');

        await TestHelpers.goToCartScreen();

        await TestHelpers.tapById('removeItem-1');
    });

    it('should display empty cart view when cart is empty', async () => {
        await TestHelpers.goToCartScreen();

        await TestHelpers.waitForElementById('emptyCartView');

        await TestHelpers.waitForElementById('shopNowButton');

        await TestHelpers.tapById('shopNowButton');

        await TestHelpers.waitForElementById('homeScreen');
    });
});
