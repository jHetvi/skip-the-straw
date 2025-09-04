import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import CartItemComponent from '../../../../src/screens/CartScreen/components/CartItem/component';
import { CartItemProps } from '../../../../src/screens/CartScreen/components/CartItem/types';

jest.mock('../../../../src/screens/CartScreen/components/CartItem/hook', () => ({
    useCartItem: (props: CartItemProps) => ({
        handleIncrease: jest.fn().mockImplementation(() => props.onUpdateQuantity(props.item.id, props.item.quantity + 1)),
        handleDecrease: jest.fn().mockImplementation(() => {
            if (props.item.quantity > 1) {
                props.onUpdateQuantity(props.item.id, props.item.quantity - 1);
            }
        }),
        handleRemove: jest.fn().mockImplementation(() => props.onRemove(props.item.id)),
    }),
}));

describe('CartItem Component', () => {
    const mockItem = {
        id: 'item1',
        name: 'Classic Lemonade',
        price: 3.99,
        quantity: 2,
        sizeName: 'Medium',
    };

    const mockProps = {
        item: mockItem,
        onUpdateQuantity: jest.fn(),
        onRemove: jest.fn(),
    };

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('renders correctly', () => {
        const { getByText } = render(<CartItemComponent {...mockProps} />);

        expect(getByText('Classic Lemonade')).toBeDefined();
        expect(getByText('Medium')).toBeDefined();
        expect(getByText('$3.99')).toBeDefined();
        expect(getByText('2')).toBeDefined();
        expect(getByText('$7.98')).toBeDefined(); // Total price (3.99 * 2)
    });

    it('calls onUpdateQuantity when increase button is pressed', () => {
        const { getByTestId } = render(<CartItemComponent {...mockProps} />);

        fireEvent.press(getByTestId(`increaseButton-item1`));

        expect(mockProps.onUpdateQuantity).toHaveBeenCalledWith('item1', 3);
    });

    it('calls onUpdateQuantity when decrease button is pressed', () => {
        const { getByTestId } = render(<CartItemComponent {...mockProps} />);

        fireEvent.press(getByTestId(`decreaseButton-item1`));

        expect(mockProps.onUpdateQuantity).toHaveBeenCalledWith('item1', 1);
    });

    it('does not decrease quantity below 1', () => {
        const itemWithQuantityOne = {
            ...mockItem,
            quantity: 1,
        };

        const props = {
            ...mockProps,
            item: itemWithQuantityOne,
        };

        const { getByTestId } = render(<CartItemComponent {...props} />);

        fireEvent.press(getByTestId(`decreaseButton-item1`));

        expect(props.onUpdateQuantity).not.toHaveBeenCalled();
    });

    it('calls onRemove when remove button is pressed', () => {
        const { getByTestId } = render(<CartItemComponent {...mockProps} />);

        fireEvent.press(getByTestId(`removeButton-item1`));

        expect(mockProps.onRemove).toHaveBeenCalledWith('item1');
    });
});
