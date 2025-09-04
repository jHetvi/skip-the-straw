import { useState, useCallback } from 'react';
import { Alert } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { CartScreenNavigationProp, Beverage, Order, CartItem as UICartItem } from './types';
import { ERROR_MESSAGES } from './constants';
import { selectCartItems, selectCartTotal, selectCartItemCount } from '../../store/selectors/cartSelectors';
import {
    addToCart as addToCartAction,
    updateCartItem,
    removeFromCart as removeFromCartAction,
    clearCart as clearCartAction
} from '../../store/slices/cartSlice';
import { CartItem as GlobalCartItem, OrderConfirmation, OrderData } from '../../shared/types/types';
import { submitOrder } from '../../api';

const mapStoreItemsToUIItems = (storeItems: UICartItem[]): UICartItem[] => {
    return storeItems.map(item => ({
        beverage: item.beverage,
        quantity: item.quantity,
        sizeName: item.sizeName
    }));
};

interface CartSize {
    name: string;
    price: number;
}

const useCartLogic = () => {
    const dispatch = useDispatch();
    const storeCartItems = useSelector(selectCartItems);
    const cartTotal = useSelector(selectCartTotal);
    const itemCount = useSelector(selectCartItemCount);

    const cartItems = mapStoreItemsToUIItems(storeCartItems);

    const addToCart = useCallback((beverage: Beverage, size: CartSize, quantity: number = 1): void => {
        dispatch(addToCartAction({
            beverage: {
                ...beverage,
                sizes: []
            },
            size: {
                name: size.name,
                price: size.price
            },
            quantity,
        }));
    }, [dispatch]);

    const removeFromCart = useCallback((itemId: string): void => {
        dispatch(removeFromCartAction(itemId));
    }, [dispatch]);

    const updateQuantity = useCallback((itemId: string, quantity: number): void => {
        dispatch(updateCartItem({ id: itemId, quantity }));
    }, [dispatch]);

    const clearCart = useCallback((): void => {
        dispatch(clearCartAction());
    }, [dispatch]);

    return {
        cartItems,
        cartTotal,
        itemCount,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart
    };
};

const useOrderLogic = () => {
    const [orders] = useState<Order[]>([]);
    const [currentOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const placeOrder = useCallback(async (orderData: OrderData): Promise<OrderConfirmation | null> => {
        setLoading(true);
        setError(null);
        try {
            const result = await submitOrder(orderData);
            return result;
        } catch (err) {
            setError('Failed to place order. Please try again later.');
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        orders,
        currentOrder,
        loading,
        error,
        placeOrder
    };
};

const useCartFormLogic = (
    cartItems: UICartItem[],
    cartTotal: number,
    clearCart: () => void,
    placeOrder: (data: OrderData) => Promise<OrderConfirmation | null>,
    navigation: CartScreenNavigationProp
) => {
    const [customerName, setCustomerName] = useState('');
    const [contactInfo, setContactInfo] = useState({ email: '', phoneNumber: '', countryCode: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const validateInputs = (): boolean => {
        if (!customerName.trim()) {
            Alert.alert('Error', ERROR_MESSAGES.EMPTY_NAME);
            return false;
        }
        if (!contactInfo.email?.trim() && !contactInfo.phoneNumber?.trim()) {
            Alert.alert('Error', ERROR_MESSAGES.EMPTY_CONTACT);
            return false;
        }
        if (cartItems.length === 0) {
            Alert.alert('Error', ERROR_MESSAGES.EMPTY_CART);
            return false;
        }
        return true;
    };

    const handlePlaceOrder = async (): Promise<void> => {
        if (!validateInputs()) return;

        setIsSubmitting(true);
        try {
            const orderItems: GlobalCartItem[] = cartItems.map(item => ({
                beverage: {
                    id: item.beverage.id,
                    name: item.beverage.name,
                    price: item.beverage.price,
                    image: item.beverage.image,
                    description: item.beverage.description,
                    quantity: item.quantity,
                    ingredients: item.beverage.ingredients,
                    nutritionalInfo: item.beverage.nutritionalInfo,
                    available: item.beverage.available,
                    popular: item.beverage.popular,
                    ecoFriendly: item.beverage.ecoFriendly,
                    category: item.beverage.category
                },
                quantity: item.quantity,
                sizeName: item.sizeName
            }));

            const orderData: OrderData = {
                customerName,
                contactInfo,
                items: orderItems,
                totalAmount: cartTotal,
            };

            const response = await placeOrder(orderData);

            if (!response) {
                throw new Error('Failed to place order');
            }

            clearCart();

            navigation.navigate('OrderConfirmation', {
                order: response
            });
        } catch (error) {
            Alert.alert('Error', ERROR_MESSAGES.ORDER_FAILED);
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        customerName,
        contactInfo,
        isSubmitting,
        setCustomerName,
        setContactInfo,
        handlePlaceOrder
    };
};

export const useCartScreen = (navigation: CartScreenNavigationProp) => {
    const cartLogic = useCartLogic();
    const orderLogic = useOrderLogic();
    const cartFormLogic = useCartFormLogic(
        cartLogic.cartItems,
        cartLogic.cartTotal,
        cartLogic.clearCart,
        orderLogic.placeOrder,
        navigation
    );

    const handleUpdateQuantity = (itemId: string, newQuantity: number): void => {
        cartLogic.updateQuantity(itemId, newQuantity);
    };

    const handleRemoveItem = (itemId: string): void => {
       
        cartLogic.removeFromCart(itemId);
    };

    const handleContinueShopping = useCallback(() => {
        navigation.navigate('Home');
    }, [navigation]);

    const handleGoToCheckout = useCallback(() => {
        navigation.navigate('Checkout');
    }, [navigation]);

    const handleGoBack = useCallback(() => {
        navigation.goBack();
    }, [navigation]);

    return {
        ...cartLogic,
        handleUpdateQuantity,
        handleRemoveItem,
        handleContinueShopping,
        handleGoToCheckout,
        handleGoBack,
        ...cartFormLogic,
        ...orderLogic
    };
};
