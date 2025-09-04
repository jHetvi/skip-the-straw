import { useEffect, useMemo } from 'react';
import { ImageSourcePropType } from 'react-native';
import { useFadeAnimation } from '../../../../../../animations/animations';
import { Beverage } from './types';

export const useAnimatedBeverageCard = (
    beverage: Beverage,
    delay: number = 0
) => {
    const { fadeAnim, fadeIn } = useFadeAnimation();

    useEffect(() => {
        const timer = setTimeout(() => {
            fadeIn(500);
        }, delay);

        return () => clearTimeout(timer);
    }, [fadeIn, delay]);

    const price = beverage.price || 0;

    const isEcoFriendly = beverage.ecoFriendly;

    const imageSource = useMemo(() => {
        return typeof beverage.image === 'string'
            ? { uri: beverage.image }
            : beverage.image as ImageSourcePropType;
    }, [beverage.image]);

    const animationStyle = useMemo(() => ({
        opacity: fadeAnim,
        transform: [{
            translateY: fadeAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [30, 0]
            })
        }]
    }), [fadeAnim]);

    return {
        fadeAnim,
        animationStyle,
        price,
        isEcoFriendly,
        imageSource
    };
};
