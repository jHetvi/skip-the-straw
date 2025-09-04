import { useState, useCallback, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
    addToCart as addToCartAction,
    updateCartItem,
    removeFromCart as removeFromCartAction,
    clearCart as clearCartAction
} from '../../store/slices/cartSlice';

import { BeverageSize, BeverageDetailNavigationProp } from './types';
import { DEFAULT_QUANTITY, MIN_QUANTITY } from './constants';
import { selectCartItems, selectCartTotal, selectCartItemCount } from '../../store/selectors/cartSelectors';
import { fetchBeverageById } from '../../api';
import { ImageSourcePropType } from 'react-native';

interface ExtendedBeverage {
    category: string;
    popular: boolean;
    ecoFriendly: boolean;
    ingredients: string[];
    nutritionalInfo: {
        calories: number;
        sugar: string;
        carbs: string;
    };
    id: string;
    name: string;
    description: string;
    image: ImageSourcePropType;
    price: number;
    available: boolean;
    sizes: BeverageSize[];
}

export const useBeverageDetail = (
    initialBeverage: ExtendedBeverage,
    navigation: BeverageDetailNavigationProp
) => {
    const dispatch = useDispatch();
    const cartItems = useSelector(selectCartItems);
    const cartTotal = useSelector(selectCartTotal);
    const itemCount = useSelector(selectCartItemCount);

    const [beverage, setBeverage] = useState<ExtendedBeverage>(initialBeverage);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadBeverageDetails = async () => {
            if (!initialBeverage || !initialBeverage.id) {
                setError('Invalid beverage data.');
                return;
            }

            setLoading(true);
            setError(null);

            try {
                const beverageData = await fetchBeverageById(initialBeverage.id);
                setBeverage({
                    ...beverageData,
                });
            } catch (err) {
                setError('Failed to load beverage details.');
                setBeverage(initialBeverage);
            } finally {
                setLoading(false);
            }
        };

        loadBeverageDetails();
    }, [initialBeverage]);

    const addToCart = useCallback((bev: ExtendedBeverage, size: BeverageSize, quantity = DEFAULT_QUANTITY): void => {
        dispatch(addToCartAction({
            beverage: {
                ...bev,
                available: bev.available ?? true,
                ingredients: [],
                nutritionalInfo: {
                    calories: 0,
                    sugar: '',
                    carbs: ''
                },
                popular: false,
                ecoFriendly: false,
                category: ''
            },
            size: {
                name: size.name,
                price: size.price
            },
            quantity: quantity as number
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

    const defaultSize = (beverage.sizes && beverage.sizes.length > 0)
        ? beverage.sizes[0]
        : { id: '0', name: 'Regular', oz: 16, price: beverage.price || 0 };

    const [selectedSize, setSelectedSize] = useState(defaultSize);
    const [quantity, setQuantity] = useState(DEFAULT_QUANTITY);

    const handleAddToCart = () => {
        if (!beverage || !selectedSize) {
            return;
        }

        const cartBeverage = {
            id: beverage.id,
            name: beverage.name,
            description: beverage.description,
            image: beverage.image,
            price: selectedSize.price,
            available: beverage.available,
            category: beverage.category,
            popular: beverage.popular,
            ecoFriendly: beverage.ecoFriendly,
            ingredients: beverage.ingredients,
            nutritionalInfo: beverage.nutritionalInfo,
            sizes: beverage.sizes,
        };

        addToCart(cartBeverage, selectedSize, quantity);
        navigation.navigate('Cart');
    };

    const increaseQuantity = () => {
        setQuantity(prevQuantity => prevQuantity + 1);
    };

    const decreaseQuantity = () => {
        setQuantity(prevQuantity =>
            prevQuantity > MIN_QUANTITY ? prevQuantity - 1 : MIN_QUANTITY
        );
    };

    const handleSelectSize = (size: BeverageSize) => {
        setSelectedSize(size);
    };

    const calculateTotalPrice = (): number => {
        return selectedSize.price * quantity;
    };

    const navigateToCart = () => {
        navigation.navigate('Cart');
    };

    const handleGoBack = () => {
        navigation.goBack();
    };

    return {
        selectedSize,
        quantity,
        handleSelectSize,
        increaseQuantity,
        decreaseQuantity,
        handleAddToCart,
        calculateTotalPrice,
        navigateToCart,
        beverage,
        loading,
        error,
        handleGoBack,
        cartItems,
        cartTotal,
        itemCount,
        removeFromCart,
        updateQuantity,
        clearCart
    };
};
