import { renderHook, act } from '@testing-library/react-native';
import { useOrderConfirmation } from '../../../src/screens/OrderConfirmationScreen/hook';
import { OrderConfirmationScreenNavigationProp } from '../../../src/screens/OrderConfirmationScreen/types';

describe('useOrderConfirmation Hook', () => {
    const mockNavigation: Partial<OrderConfirmationScreenNavigationProp> = {
        navigate: jest.fn(),
        goBack: jest.fn(),
        dispatch: jest.fn(),
        reset: jest.fn(),
        isFocused: jest.fn(() => true),
        canGoBack: jest.fn(() => true),
        setParams: jest.fn(),
        setOptions: jest.fn(),
        addListener: jest.fn(() => jest.fn()),
        removeListener: jest.fn(),
    };

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should return the correct functions', () => {
        const { result } = renderHook(() =>
            useOrderConfirmation(mockNavigation as OrderConfirmationScreenNavigationProp)
        );

        expect(result.current.handleContinueShopping).toBeDefined();
        expect(typeof result.current.handleContinueShopping).toBe('function');
        expect(result.current.handleGoBack).toBeDefined();
        expect(typeof result.current.handleGoBack).toBe('function');
    });

    it('should navigate to Home when handleContinueShopping is called', () => {
        const { result } = renderHook(() =>
            useOrderConfirmation(mockNavigation as OrderConfirmationScreenNavigationProp)
        );

        act(() => {
            result.current.handleContinueShopping();
        });

        expect(mockNavigation.navigate).toHaveBeenCalledWith('Home');
    });

    it('should call goBack when handleGoBack is called', () => {
        const { result } = renderHook(() =>
            useOrderConfirmation(mockNavigation as OrderConfirmationScreenNavigationProp)
        );

        act(() => {
            result.current.handleGoBack();
        });

        expect(mockNavigation.goBack).toHaveBeenCalled();
    });
});
