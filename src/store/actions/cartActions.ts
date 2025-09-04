import { Beverage } from '../cartTypes';
import { CART_ACTION_TYPES } from '../cartTypes';
import {
    addToCart as addToCartSlice,
    updateCartItem as updateCartItemSlice,
    removeFromCart as removeFromCartSlice,
    clearCart as clearCartSlice
} from '../slices/cartSlice';

export const addToCart = (beverage: Beverage, size: { name: string, price: number }, quantity: number) => ({
    type: CART_ACTION_TYPES.ADD_TO_CART,
    payload: { beverage, size, quantity },
});

export const updateCartItem = (id: string, quantity: number) => ({
    type: CART_ACTION_TYPES.UPDATE_CART_ITEM,
    payload: { id, quantity },
});

export const removeFromCart = (id: string) => ({
    type: CART_ACTION_TYPES.REMOVE_FROM_CART,
    payload: id,
});

export const clearCart = () => ({
    type: CART_ACTION_TYPES.CLEAR_CART,
});

export { addToCartSlice, updateCartItemSlice, removeFromCartSlice, clearCartSlice };
