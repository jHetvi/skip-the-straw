import React from 'react';
import { render } from '@testing-library/react-native';
import OrderSummary from '../../../../../src/screens/OrderConfirmationScreen/components/OrderSummary/component';
import { TEST_IDS, UI_TEXT } from '../../../../../src/screens/OrderConfirmationScreen/components/OrderSummary/constants';

jest.mock('../../../../../src/screens/OrderConfirmationScreen/components/OrderSummary/hook', () => ({
    useOrderSummary: () => ({
        cartItems: [
            { id: '1', name: 'Classic Lemonade', price: 3.99, quantity: 2 },
            { id: '2', name: 'Strawberry Mint Cooler', price: 4.99, quantity: 1 }
        ],
        totalAmount: 12.97
    })
}));

describe('OrderSummary Component', () => {
    it('renders correctly with cart items and total', () => {
        const { getByTestId, getByText } = render(<OrderSummary />);

        expect(getByTestId(TEST_IDS.ORDER_SUMMARY)).toBeTruthy();
        expect(getByText(UI_TEXT.TITLE)).toBeTruthy();

        expect(getByText('Classic Lemonade × 2 - $7.98')).toBeTruthy();
        expect(getByText('Strawberry Mint Cooler × 1 - $4.99')).toBeTruthy();

        expect(getByTestId(TEST_IDS.ORDER_TOTAL)).toBeTruthy();
        expect(getByText(`${UI_TEXT.TOTAL}: $12.97`)).toBeTruthy();
    });

    it('applies custom styles when provided', () => {
        const customStyle = { marginTop: 20 };
        const { getByTestId } = render(<OrderSummary style={customStyle} />);

        const summaryComponent = getByTestId(TEST_IDS.ORDER_SUMMARY);
        expect(summaryComponent).toBeTruthy();
    });
});
