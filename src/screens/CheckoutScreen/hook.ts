import { useState, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { CheckoutScreenNavigationProp, ContactInfo, RootState } from './types';
import { submitOrder } from '../../api';
import { CartItem as GlobalCartItem, OrderConfirmation } from '../../shared/types/types';
import { clearCart } from '../../store/actions/cartActions';

export const useCheckoutScreen = (navigation: CheckoutScreenNavigationProp) => {
    const cartItems = useSelector((state: RootState) => state.cart.items);
    const cartTotal = useSelector((state: RootState) => state.cart.total);
    const itemCount = useSelector((state: RootState) => state.cart.itemCount);
    const dispatch = useDispatch();

    const [customerName, setCustomerName] = useState('');
    const [contactInfo, setContactInfo] = useState<ContactInfo>({
        phoneNumber: '',
        email: '',
        countryCode: 'CA',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handlePlaceOrder = useCallback(async () => {
        setIsSubmitting(true);
        try {
            const apiCartItems: GlobalCartItem[] = cartItems.map(item => ({
                beverage: {
                    id: item.beverage.id,
                    name: item.beverage.name,
                    price: item.beverage.price,
                    image: item.beverage.image,
                    description: item.beverage.description,
                    ingredients: item.beverage.ingredients,
                    nutritionalInfo: item.beverage.nutritionalInfo,
                    available: item.beverage.available,
                    popular: item.beverage.popular,
                    ecoFriendly: item.beverage.ecoFriendly,
                    category: item.beverage.category,
                    quantity: item.quantity,
                },
                quantity: item.quantity,
                sizeName: item.sizeName,
            }));

            const apiOrderConfirmation = await submitOrder({
                items: apiCartItems,
                customerName,
                contactInfo: {
                    phoneNumber: contactInfo.phoneNumber,
                    email: contactInfo.email,
                    countryCode: contactInfo.countryCode
                },
                totalAmount: cartTotal,
            });

            if (apiOrderConfirmation) {
                const orderConfirmation: OrderConfirmation = {
                    orderId: apiOrderConfirmation.orderId,
                    orderNumber: apiOrderConfirmation.orderNumber,
                    customerName: apiOrderConfirmation.customerName,
                    contactInfo: apiOrderConfirmation.contactInfo,
                    beverages: apiOrderConfirmation.beverages,
                    total: apiOrderConfirmation.total,
                    timestamp: apiOrderConfirmation.timestamp
                };

                navigation.navigate('OrderConfirmation', { order: orderConfirmation });

                dispatch(clearCart());
            }
        } catch (error) {
            console.error('Failed to place order:', error);
        } finally {
            setIsSubmitting(false);
        }
    }, [cartItems, customerName, contactInfo, cartTotal, navigation, dispatch]);

    const handleContactInfoChange = useCallback((info: Partial<ContactInfo>) => {
        setContactInfo((prev: ContactInfo) => ({ ...prev, ...info }));
    }, []);

    const handleGoBack = useCallback(() => {
        navigation.goBack();
    }, [navigation]);

    return {
        cartItems,
        cartTotal,
        itemCount,
        customerName,
        contactInfo,
        isSubmitting,
        setCustomerName,
        handleContactInfoChange,
        handlePlaceOrder,
        handleGoBack,
    };
};
