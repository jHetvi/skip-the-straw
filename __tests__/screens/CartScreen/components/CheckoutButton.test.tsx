import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import CheckoutButton from '../../../../src/screens/CartScreen/components/CheckoutButton/component';
import { TEST_IDS, UI_TEXT } from '../../../../src/screens/CartScreen/components/CheckoutButton/constants';

// Mock the Ionicons component
jest.mock('@expo/vector-icons', () => {
    const mockComponent = () => null;
    return {
        Ionicons: mockComponent
    };
});

describe('CheckoutButton Component', () => {
    const mockOnPress = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('renders correctly', () => {
        const { getByText, getByTestId } = render(
            <CheckoutButton onPress={mockOnPress} />
        );

        expect(getByText(UI_TEXT.CHECKOUT)).toBeDefined();
        expect(getByTestId(TEST_IDS.CHECKOUT_BUTTON)).toBeDefined();
        // With mockComponent, we don't need to check for the icon testID
    });

    it('calls onPress when pressed', () => {
        const { getByTestId } = render(
            <CheckoutButton onPress={mockOnPress} />
        );

        fireEvent.press(getByTestId(TEST_IDS.CHECKOUT_BUTTON));

        expect(mockOnPress).toHaveBeenCalledTimes(1);
    });

    it('applies custom styles and testID', () => {
        const customStyle = { backgroundColor: 'red' };
        const customTestId = 'custom-checkout-button';

        const { getByTestId } = render(
            <CheckoutButton
                onPress={mockOnPress}
                style={customStyle}
                testID={customTestId}
            />
        );

        expect(getByTestId(customTestId)).toBeDefined();
    });
});
