import React from 'react';
import { render } from '@testing-library/react-native';
import CartScreen from '../../../src/screens/CartScreen/component';
import { CartScreenNavigationProp } from '../../../src/screens/CartScreen/types';

// Mock the hooks
jest.mock('../../../src/screens/CartScreen/hook', () => ({
    useCartScreen: () => ({
        cartItems: [
            {
                beverage: {
                    id: 'bev1',
                    name: 'Classic Lemonade',
                    price: 3.99,
                    image: 'classic-lemonade.png'
                },
                quantity: 2,
                sizeName: 'Medium'
            }
        ],
        handleUpdateQuantity: jest.fn(),
        handleRemoveItem: jest.fn(),
        handleContinueShopping: jest.fn(),
        handleGoToCheckout: jest.fn(),
        handleGoBack: jest.fn()
    }),
}));

// Mock the components
jest.mock('../../../src/screens/CartScreen/components', () => {
    return {
        CartItem: jest.fn().mockImplementation((props) => {
            const mockComponent = function(props) {
                return {
                    type: 'View',
                    props: {
                        testID: `cart-item-${props.item.beverage.id}`,
                        children: props.item.beverage.name
                    }
                };
            };
            return mockComponent(props);
        }),
        EmptyCartView: jest.fn().mockImplementation(() => {
            return {
                type: 'View',
                props: {
                    testID: 'empty-cart-view',
                    children: 'Cart is empty'
                }
            };
        }),
        ContinueShoppingButton: jest.fn().mockImplementation((props) => {
            return {
                type: 'View',
                props: {
                    testID: 'continue-shopping-button',
                    onPress: props.onPress,
                    children: 'Continue Shopping'
                }
            };
        }),
        CheckoutButton: jest.fn().mockImplementation((props) => {
            return {
                type: 'View',
                props: {
                    testID: 'checkout-button',
                    onPress: props.onPress,
                    children: 'Checkout'
                }
            };
        })
    };
});

jest.mock('../../../src/shared/components', () => {
    return {
        Header: jest.fn().mockImplementation(() => {
            return {
                type: 'View',
                props: {
                    testID: 'header',
                    children: 'Cart'
                }
            };
        }),
        SafeArea: jest.fn().mockImplementation((props) => {
            return {
                type: 'View',
                props: {
                    testID: 'safe-area',
                    children: props.children
                }
            };
        }),
        BackButton: jest.fn().mockImplementation(() => {
            return {
                type: 'View',
                props: {
                    testID: 'back-button',
                    children: 'Back'
                }
            };
        })
    };
});

describe('CartScreen Component', () => {
    const mockNavigation = {
        navigate: jest.fn(),
        goBack: jest.fn(),
    } as unknown as CartScreenNavigationProp;

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('renders correctly with items in cart', () => {
        const { getByTestId, queryByTestId } = render(<CartScreen navigation={mockNavigation} />);

        expect(getByTestId('safe-area')).toBeDefined();
        expect(getByTestId('header')).toBeDefined();
        expect(getByTestId('cart-item-bev1')).toBeDefined();
        expect(getByTestId('continue-shopping-button')).toBeDefined();
        expect(getByTestId('checkout-button')).toBeDefined();
        expect(queryByTestId('empty-cart-view')).toBeNull();
    });

    it('renders EmptyCartView when cart is empty', () => {
        // Override the mock for this test
        const useCartScreenMock = jest.requireMock('../../../src/screens/CartScreen/hook').useCartScreen;
        useCartScreenMock.mockReturnValueOnce({
            cartItems: [],
            handleUpdateQuantity: jest.fn(),
            handleRemoveItem: jest.fn(),
            handleContinueShopping: jest.fn(),
            handleGoToCheckout: jest.fn(),
            handleGoBack: jest.fn()
        });

        const { getByTestId, queryByTestId } = render(<CartScreen navigation={mockNavigation} />);

        expect(getByTestId('safe-area')).toBeDefined();
        expect(getByTestId('header')).toBeDefined();
        expect(queryByTestId('cart-item-bev1')).toBeNull();
        expect(queryByTestId('continue-shopping-button')).toBeNull();
        expect(queryByTestId('checkout-button')).toBeNull();
        expect(getByTestId('empty-cart-view')).toBeDefined();
    });
});
