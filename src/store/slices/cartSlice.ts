import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Beverage, CartItem, CartState } from '../cartTypes';

const initialState: CartState = {
    items: [],
    total: 0,
};

const calculateTotal = (items: CartItem[]): number => {
    return items.reduce((sum: number, item: CartItem) => sum + (item.beverage.price * item.quantity), 0);
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<{
            beverage: Beverage,
            size: { name: string, price: number },
            quantity: number,
        }>) => {
            const { beverage, size, quantity } = action.payload;
            const cartItemId = `${beverage.id}-${size.name}`;
            const existingItemIndex = state.items.findIndex(item => item.beverage.id === cartItemId);

            if (existingItemIndex >= 0) {
                state.items[existingItemIndex].quantity += quantity;
            } else {
                state.items.push({
                    beverage: beverage,
                    quantity: quantity,
                    sizeName: size.name,
                });
            }
            state.total = calculateTotal(state.items);
        },

        updateCartItem: (state, action: PayloadAction<{ id: string, quantity: number }>) => {
            const { id, quantity } = action.payload;
            const itemIndex = state.items.findIndex(item => item.beverage.id === id);

            if (itemIndex >= 0) {
                if (quantity <= 0) {
                    state.items.splice(itemIndex, 1);
                } else {
                    state.items[itemIndex].quantity = quantity;
                }
            }
            state.total = calculateTotal(state.items);
        },

        removeFromCart: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter(item => item.beverage.id !== action.payload);
            state.total = calculateTotal(state.items);
        },

        clearCart: (state) => {
            state.items = [];
            state.total = 0;
        },
    },
});

export const { addToCart, updateCartItem, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
