import { useCallback } from 'react';
import { CartItemProps } from './types';

export const useCartItem = (props: CartItemProps) => {
    const { id, quantity } = props.item;
    const { onUpdateQuantity, onRemove } = props;

    const handleIncrease = useCallback(() => {
        onUpdateQuantity(id, quantity + 1);
    }, [id, quantity, onUpdateQuantity]);

    const handleDecrease = useCallback(() => {
        if (quantity > 1) {
            onUpdateQuantity(id, quantity - 1);
        }
    }, [id, quantity, onUpdateQuantity]);

    const handleRemove = useCallback(() => {
        onRemove(id);
    }, [id, onRemove]);

    return {
        handleIncrease,
        handleDecrease,
        handleRemove,
    };
};
