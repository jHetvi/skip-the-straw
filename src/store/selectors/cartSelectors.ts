import { RootState } from '../index';
import { CartItem } from '../cartTypes';

export const selectCartItems = (state: RootState): CartItem[] => state.cart.items;

export const selectCartTotal = (state: RootState): number => state.cart.total;

export const selectCartItemCount = (state: RootState): number =>
    state.cart.items.reduce((count, item) => count + item.quantity, 0);

export const selectCartItemById = (state: RootState, itemId: string): CartItem | undefined =>
    state.cart.items.find(item => item.beverage.id === itemId);

export const selectCartItemsByBeverageId = (state: RootState, beverageId: string): CartItem[] =>
    state.cart.items.filter(item => item.beverage.id === beverageId);

export const selectIsCartEmpty = (state: RootState): boolean => state.cart.items.length === 0;
