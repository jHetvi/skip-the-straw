import React from 'react';
import { render } from '@testing-library/react-native';
import OrderInfo from '../../../../../src/screens/OrderConfirmationScreen/components/OrderInfo/component';
import { UI_TEXT, TEST_IDS } from '../../../../../src/screens/OrderConfirmationScreen/constants';

describe('OrderInfo Component', () => {
    const mockOrder = {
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
    };

    it('renders correctly with order information', () => {
        const { getByTestId, getByText } = render(
            <OrderInfo order={mockOrder} />
        );

        expect(getByTestId(TEST_IDS.ORDER_INFO)).toBeTruthy();
        expect(getByText(UI_TEXT.ORDER_NUMBER_LABEL)).toBeTruthy();
        expect(getByText(mockOrder.orderNumber)).toBeTruthy();
        expect(getByText(UI_TEXT.CUSTOMER_NAME_LABEL)).toBeTruthy();
        expect(getByText(mockOrder.customerName)).toBeTruthy();
        expect(getByText(UI_TEXT.PHONE_LABEL)).toBeTruthy();
        expect(getByText(mockOrder.contactInfo.phoneNumber)).toBeTruthy();
        expect(getByText(UI_TEXT.EMAIL_LABEL)).toBeTruthy();
        expect(getByText(mockOrder.contactInfo.email)).toBeTruthy();
    });

    it('renders without customer name when not provided', () => {
        const orderWithoutName = {
            ...mockOrder,
            customerName: ''
        };

        const { queryByText } = render(
            <OrderInfo order={orderWithoutName} />
        );

        expect(queryByText(UI_TEXT.CUSTOMER_NAME_LABEL)).toBeNull();
    });

    it('renders without email when not provided', () => {
        const orderWithoutEmail = {
            ...mockOrder,
            contactInfo: {
                ...mockOrder.contactInfo,
                email: ''
            }
        };

        const { queryByText } = render(
            <OrderInfo order={orderWithoutEmail} />
        );

        expect(queryByText(UI_TEXT.EMAIL_LABEL)).toBeNull();
    });

    it('renders with custom testID when provided', () => {
        const customTestId = 'custom-order-info';
        const { getByTestId } = render(
            <OrderInfo order={mockOrder} testID={customTestId} />
        );

        expect(getByTestId(customTestId)).toBeTruthy();
    });
});
