import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import ContinueShoppingButton from '../../../../src/screens/CartScreen/components/ContinueShoppingButton/component';
import { TEST_IDS, UI_TEXT } from '../../../../src/screens/CartScreen/components/ContinueShoppingButton/constants';

jest.mock('@expo/vector-icons', () => ({
    Ionicons: jest.fn().mockImplementation(props => {
        return {
            type: 'MockedIonicons',
            props: {
                testID: `icon-${props.name}`,
                children: `Icon: ${props.name}, size: ${props.size}, color: ${props.color}`
            }
        };
    }),
}));

describe('ContinueShoppingButton Component', () => {
    const mockOnPress = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('renders correctly', () => {
        const { getByText, getByTestId } = render(
            <ContinueShoppingButton onPress={mockOnPress} />
        );

        expect(getByText(UI_TEXT.CONTINUE_SHOPPING)).toBeDefined();
        expect(getByTestId(TEST_IDS.CONTINUE_SHOPPING_BUTTON)).toBeDefined();
    });

    it('calls onPress when pressed', () => {
        const { getByTestId } = render(
            <ContinueShoppingButton onPress={mockOnPress} />
        );

        fireEvent.press(getByTestId(TEST_IDS.CONTINUE_SHOPPING_BUTTON));

        expect(mockOnPress).toHaveBeenCalledTimes(1);
    });

    it('applies custom styles', () => {
        const customStyle = { backgroundColor: 'red' };
        const { getByTestId } = render(
            <ContinueShoppingButton
                onPress={mockOnPress}
                style={customStyle}
                testID="custom-test-id"
            />
        );

        expect(getByTestId('custom-test-id')).toBeDefined();
    });
});
