import { renderHook } from '@testing-library/react-native';
import { useCartScreen } from '../../../src/screens/CartScreen/hook';
import { CartScreenNavigationProp } from '../../../src/screens/CartScreen/types';
import { updateCartItem, removeFromCart } from '../../../src/store/slices/cartSlice';

jest.mock('react-redux', () => ({
    useSelector: jest.fn(selector => {
        const state = {
            cart: {
                items: [
                    {
                        beverage: {
                            id: 'bev1',
                            name: 'Classic Lemonade',
                            price: 3.99,
                            image: 'classic-lemonade.png'
                        },
                        quantity: 2,
                        sizeName: 'Medium'
                    }
                ]
            }
        };
        return selector(state);
    }),
    useDispatch: jest.fn(() => jest.fn()),
}));

jest.mock('../../../src/store/slices/cartSlice', () => ({
    updateCartItem: jest.fn(() => ({ type: 'cart/updateItem' })),
    removeFromCart: jest.fn(() => ({ type: 'cart/removeItem' })),
    clearCart: jest.fn(() => ({ type: 'cart/clearCart' })),
}));

jest.mock('../../../src/store/selectors/cartSelectors', () => ({
    selectCartItems: jest.fn(state => state.cart.items),
    selectCartTotal: jest.fn(() => 7.98),
    selectCartItemCount: jest.fn(() => 2),
}));

describe('useCartScreen Hook', () => {
    const mockNavigation = {
        navigate: jest.fn(),
        goBack: jest.fn(),
        dispatch: jest.fn(),
        reset: jest.fn(),
        isFocused: jest.fn(() => true),
        canGoBack: jest.fn(() => true),
        setParams: jest.fn(),
        getState: jest.fn(() => ({})),
        getParent: jest.fn(),
        setOptions: jest.fn(),
    } as unknown as CartScreenNavigationProp;

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('returns cart items and handlers', () => {
        const { result } = renderHook(() => useCartScreen(mockNavigation));

        expect(result.current.cartItems).toHaveLength(1);
        expect(result.current.cartItems[0].beverage.name).toBe('Classic Lemonade');
        expect(typeof result.current.handleUpdateQuantity).toBe('function');
        expect(typeof result.current.handleRemoveItem).toBe('function');
        expect(typeof result.current.handleContinueShopping).toBe('function');
        expect(typeof result.current.handleGoToCheckout).toBe('function');
        expect(typeof result.current.handleGoBack).toBe('function');
    });

    it('calls navigation.navigate with Home when handleContinueShopping is called', () => {
        const { result } = renderHook(() => useCartScreen(mockNavigation));

        result.current.handleContinueShopping();

        expect(mockNavigation.navigate).toHaveBeenCalledWith('Home');
    });

    it('calls navigation.navigate with Checkout when handleGoToCheckout is called', () => {
        const { result } = renderHook(() => useCartScreen(mockNavigation));

        result.current.handleGoToCheckout();

        expect(mockNavigation.navigate).toHaveBeenCalledWith('Checkout');
    });

    it('calls navigation.goBack when handleGoBack is called', () => {
        const { result } = renderHook(() => useCartScreen(mockNavigation));

        result.current.handleGoBack();

        expect(mockNavigation.goBack).toHaveBeenCalled();
    });

    it('calls updateCartItem when handleUpdateQuantity is called', () => {
        const { result } = renderHook(() => useCartScreen(mockNavigation));

        result.current.handleUpdateQuantity('bev1', 3);

        expect(updateCartItem).toHaveBeenCalledWith({ id: 'bev1', quantity: 3 });
    });

    it('calls removeFromCart when handleRemoveItem is called', () => {
        const { result } = renderHook(() => useCartScreen(mockNavigation));

        result.current.handleRemoveItem('bev1');

        expect(removeFromCart).toHaveBeenCalledWith('bev1');
    });
});
