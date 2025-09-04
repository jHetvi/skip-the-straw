import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import EmptyCartView from '../../../../src/screens/CartScreen/components/EmptyCartView/component';

describe('EmptyCartView Component', () => {
    const mockNavigation = {
        navigate: jest.fn(),
        goBack: jest.fn(),
        // Add any other navigation methods needed
    };

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('renders correctly', () => {
        const { getByText, getByTestId } = render(
            <EmptyCartView
                // @ts-expect-error - Simplifying navigation prop for test
                navigation={mockNavigation}
                testID="emptyCartView"
            />
        );

        expect(getByText('Your cart is empty')).toBeDefined();
        expect(getByText('Shop Now')).toBeDefined();
        expect(getByTestId('emptyCartView')).toBeDefined();
        expect(getByTestId('shopNowButton')).toBeDefined();
    });

    it('navigates to Home screen when Shop Now is pressed', () => {
        const { getByTestId } = render(
            // @ts-expect-error - Simplifying navigation prop for test
            <EmptyCartView navigation={mockNavigation} />
        );

        fireEvent.press(getByTestId('shopNowButton'));

        expect(mockNavigation.navigate).toHaveBeenCalledWith('Home');
    });

    it('applies custom testID', () => {
        const { getByTestId } = render(
            <EmptyCartView
                // @ts-expect-error - Simplifying navigation prop for test
                navigation={mockNavigation}
                testID="customEmptyCartView"
            />
        );

        expect(getByTestId('customEmptyCartView')).toBeDefined();
    });
});
