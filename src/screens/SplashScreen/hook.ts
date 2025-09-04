import { useRef, useEffect } from 'react';
import { Animated, Easing } from 'react-native';
import { SplashScreenNavigationProp } from './types';
import { SPLASH_SCREEN_DURATION, ANIMATION_DURATION, NAVIGATION_HOOK } from './constants';

interface AnimationResult {
    animValue: Animated.Value;
    startAnimation: () => void;
}

export const useSplashScreen = (navigation: SplashScreenNavigationProp) => {
    const opacity = useRef(new Animated.Value(0.5)).current;
    const translateY = useRef(new Animated.Value(0)).current;
    const scale = useRef(new Animated.Value(0.7)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(opacity, {
                toValue: 1,
                duration: ANIMATION_DURATION,
                useNativeDriver: true,
            }),
            Animated.timing(translateY, {
                toValue: 0,
                duration: ANIMATION_DURATION,
                useNativeDriver: true,
            }),
            Animated.timing(scale, {
                toValue: 1,
                duration: ANIMATION_DURATION,
                useNativeDriver: true,
            }),
        ]).start();
    }, [opacity, translateY, scale]);

    const fadeIn = (
        initialValue = 0,
        finalValue = 1,
        customDuration = ANIMATION_DURATION
    ): AnimationResult => {
        const animValue = new Animated.Value(initialValue);
        const startAnimation = (): void => {
            Animated.timing(animValue, {
                toValue: finalValue,
                duration: customDuration,
                useNativeDriver: true,
                easing: Easing.ease,
            }).start();
        };
        return { animValue, startAnimation };
    };

    const slide = (
        initialValue = 100,
        finalValue = 0,
        customDuration = ANIMATION_DURATION
    ): AnimationResult => {
        const animValue = new Animated.Value(initialValue);
        const startAnimation = (): void => {
            Animated.timing(animValue, {
                toValue: finalValue,
                duration: customDuration,
                useNativeDriver: true,
                easing: Easing.out(Easing.back(1.5)),
            }).start();
        };
        return { animValue, startAnimation };
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            navigation.replace(NAVIGATION_HOOK);
        }, SPLASH_SCREEN_DURATION);

        return () => clearTimeout(timer);
    }, [navigation]);

    return {
        opacity,
        scale,
        translateY,
        fadeIn,
        slide,
        animatedStyle: {
            opacity,
            transform: [{ translateY }, { scale }],
        },
    };
};
