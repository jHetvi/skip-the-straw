import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import ActionButtons from '../../../../../src/screens/OrderConfirmationScreen/components/ActionButtons/component';
import { UI_TEXT, TEST_IDS } from '../../../../../src/screens/OrderConfirmationScreen/constants';

describe('ActionButtons Component', () => {
    it('renders correctly with continue shopping button', () => {
        const mockOnContinueShopping = jest.fn();
        const { getByTestId, getByText } = render(
            <ActionButtons onContinueShopping={mockOnContinueShopping} />
        );

        expect(getByTestId(TEST_IDS.BUTTONS_CONTAINER)).toBeTruthy();
        expect(getByText(UI_TEXT.CONTINUE_SHOPPING)).toBeTruthy();
    });

    it('calls onContinueShopping when button is pressed', () => {
        const mockOnContinueShopping = jest.fn();
        const { getByText } = render(
            <ActionButtons onContinueShopping={mockOnContinueShopping} />
        );

        const continueButton = getByText(UI_TEXT.CONTINUE_SHOPPING);
        fireEvent.press(continueButton);

        expect(mockOnContinueShopping).toHaveBeenCalledTimes(1);
    });

    it('renders with custom testID when provided', () => {
        const customTestId = 'custom-action-buttons';
        const mockOnContinueShopping = jest.fn();
        const { getByTestId } = render(
            <ActionButtons
                onContinueShopping={mockOnContinueShopping}
                testID={customTestId}
            />
        );

        expect(getByTestId(customTestId)).toBeTruthy();
    });
});
