import { renderHook } from '@testing-library/react-native';
import { useOrderSummary } from '../../../../../src/screens/OrderConfirmationScreen/components/OrderSummary/hook';

jest.mock('react-redux', () => ({
    ...jest.requireActual('react-redux'),
    useSelector: jest.fn((selector) => {
        const mockState = {
            cart: {
                items: [
                    { id: '1', name: 'Classic Lemonade', price: 3.99, quantity: 2 },
                    { id: '2', name: 'Strawberry Mint Cooler', price: 4.99, quantity: 1 }
                ]
            }
        };
        return selector(mockState);
    })
}));

describe('useOrderSummary Hook', () => {
    it('returns the correct cart items and total amount', () => {
        const { result } = renderHook(() => useOrderSummary());

        expect(result.current.cartItems).toHaveLength(2);
        expect(result.current.cartItems[0].name).toBe('Classic Lemonade');
        expect(result.current.cartItems[0].quantity).toBe(2);
        expect(result.current.cartItems[1].name).toBe('Strawberry Mint Cooler');
        expect(result.current.totalAmount).toBe(12.97);
    });
});
