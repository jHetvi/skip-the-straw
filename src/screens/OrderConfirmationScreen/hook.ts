import { useCallback } from 'react';
import { OrderConfirmationScreenNavigationProp } from './types';

export const useOrderConfirmation = (navigation: OrderConfirmationScreenNavigationProp) => {

    const handleContinueShopping = useCallback(() => {
        navigation.navigate('Home');
    }, [navigation]);

    const handleGoBack = useCallback(() => {
        navigation.goBack();
    }, [navigation]);

    return {
        handleContinueShopping,
        handleGoBack,
    };
};
