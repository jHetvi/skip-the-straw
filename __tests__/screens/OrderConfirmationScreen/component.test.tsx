import React from 'react';
import { render } from '@testing-library/react-native';
import OrderConfirmationScreen from '../../../src/screens/OrderConfirmationScreen/component';
import {
    OrderConfirmationScreenNavigationProp,
    OrderConfirmationScreenRouteProp
} from '../../../src/screens/OrderConfirmationScreen/types';

jest.mock('@react-navigation/stack', () => ({
    ...jest.requireActual('@react-navigation/stack'),
}));

jest.mock('../../../src/screens/OrderConfirmationScreen/hook', () => ({
    useOrderConfirmation: () => ({
        handleContinueShopping: jest.fn(),
        handleGoBack: jest.fn(),
    }),
}));

jest.mock('../../../src/screens/OrderConfirmationScreen/components/OrderInfo');
jest.mock('../../../src/screens/OrderConfirmationScreen/components/ActionButtons');
jest.mock('../../../src/shared/components/Header');
jest.mock('../../../src/shared/components/SafeArea', () => {
    return jest.fn(({ children, testID, ...props }) => {
        return (
            <div data-testid={testID} {...props}>{children}</div>
        );
    });
});
jest.mock('../../../src/shared/components/BackButton');

describe('OrderConfirmationScreen Component', () => {
    const mockNavigation = {
        navigate: jest.fn(),
        goBack: jest.fn(),
        dispatch: jest.fn(),
        reset: jest.fn(),
        isFocused: jest.fn(() => true),
        canGoBack: jest.fn(() => true),
        setParams: jest.fn(),
        setOptions: jest.fn(),
        addListener: jest.fn(() => jest.fn()),
        removeListener: jest.fn(),
    } as unknown as OrderConfirmationScreenNavigationProp;

    const mockRoute = {
        params: {
            order: {
                orderId: '12345',
                orderNumber: 'ORD-12345',
                customerName: 'John Doe',
                timestamp: new Date().toISOString(),
                contactInfo: {
                    email: 'john@example.com',
                    phoneNumber: '555-123-4567',
                },
                beverages: [],
                total: 15.97
            }
        },
        key: 'OrderConfirmation-1',
        name: 'OrderConfirmation',
    } as unknown as OrderConfirmationScreenRouteProp;

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('renders correctly with order information', () => {
        const { getByText } = render(
            <OrderConfirmationScreen navigation={mockNavigation} route={mockRoute} />
        );

        expect(getByText('Thank You for Your Order!')).toBeTruthy();
    });
});
