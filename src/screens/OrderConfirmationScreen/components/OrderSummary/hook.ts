import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { CartItem, RootState } from './types';

export const useOrderSummary = () => {
    const cartItems = useSelector((state: RootState) => state.cart.items);

    const totalAmount = useMemo(() => {
        return cartItems.reduce((total: number, item: CartItem) => total + item.price * item.quantity, 0);
    }, [cartItems]);

    return {
        cartItems,
        totalAmount,
    };
};
