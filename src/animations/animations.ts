import { Animated, Easing } from 'react-native';

export const AnimationPresets = {
    fadeIn: (value: Animated.Value, duration = 300): Animated.CompositeAnimation => {
        return Animated.timing(value, {
            toValue: 1,
            duration,
            easing: Easing.ease,
            useNativeDriver: true,
        });
    },

    fadeOut: (value: Animated.Value, duration = 300): Animated.CompositeAnimation => {
        return Animated.timing(value, {
            toValue: 0,
            duration,
            easing: Easing.ease,
            useNativeDriver: true,
        });
    },

    slideInBottom: (value: Animated.Value, duration = 300): Animated.CompositeAnimation => {
        return Animated.timing(value, {
            toValue: 0,
            duration,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
        });
    },

    slideOutBottom: (value: Animated.Value, duration = 300, toValue = 100): Animated.CompositeAnimation => {
        return Animated.timing(value, {
            toValue,
            duration,
            easing: Easing.in(Easing.cubic),
            useNativeDriver: true,
        });
    },

    pulse: (value: Animated.Value, duration = 1000): Animated.CompositeAnimation => {
        return Animated.sequence([
            Animated.timing(value, {
                toValue: 1.1,
                duration: duration / 2,
                easing: Easing.ease,
                useNativeDriver: true,
            }),
            Animated.timing(value, {
                toValue: 1,
                duration: duration / 2,
                easing: Easing.ease,
                useNativeDriver: true,
            }),
        ]);
    },

    shake: (value: Animated.Value, duration = 500): Animated.CompositeAnimation => {
        return Animated.sequence([
            Animated.timing(value, {
                toValue: -10,
                duration: duration / 5,
                useNativeDriver: true,
            }),
            Animated.timing(value, {
                toValue: 10,
                duration: duration / 5,
                useNativeDriver: true,
            }),
            Animated.timing(value, {
                toValue: -10,
                duration: duration / 5,
                useNativeDriver: true,
            }),
            Animated.timing(value, {
                toValue: 10,
                duration: duration / 5,
                useNativeDriver: true,
            }),
            Animated.timing(value, {
                toValue: 0,
                duration: duration / 5,
                useNativeDriver: true,
            }),
        ]);
    },
};

export const createAnimationHook = (initialValue = 0) => {
    return (): {
        value: Animated.Value;
        style: {
            opacity: Animated.Value;
            transform: { scale: Animated.Value }[];
        };
        fadeIn: (duration?: number) => void;
        fadeOut: (duration?: number) => void;
        pulse: (duration?: number) => void;
    } => {
        const animValue = new Animated.Value(initialValue);

        return {
            value: animValue,
            style: {
                opacity: animValue,
                transform: [{ scale: animValue }],
            },
            fadeIn: (duration = 300) => AnimationPresets.fadeIn(animValue, duration).start(),
            fadeOut: (duration = 300) => AnimationPresets.fadeOut(animValue, duration).start(),
            pulse: (duration = 1000) => AnimationPresets.pulse(animValue, duration).start(),
        };
    };
};

export const useFadeAnimation = (): {
    fadeAnim: Animated.Value;
    fadeIn: (duration?: number) => void;
    fadeOut: (duration?: number) => void;
    opacity: Animated.Value;
} => {
    const fadeAnim = new Animated.Value(0);

    const fadeIn = (duration = 300): void => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration,
            easing: Easing.ease,
            useNativeDriver: true,
        }).start();
    };

    const fadeOut = (duration = 300): void => {
        Animated.timing(fadeAnim, {
            toValue: 0,
            duration,
            easing: Easing.ease,
            useNativeDriver: true,
        }).start();
    };

    return {
        fadeAnim,
        fadeIn,
        fadeOut,
        opacity: fadeAnim,
    };
};

export const useSlideAnimation = (initialPosition = 100): {
    slideAnim: Animated.Value;
    slideIn: (duration?: number) => void;
    slideOut: (duration?: number) => void;
    translateY: Animated.Value;
} => {
    const slideAnim = new Animated.Value(initialPosition);

    const slideIn = (duration = 300): void => {
        Animated.timing(slideAnim, {
            toValue: 0,
            duration,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
        }).start();
    };

    const slideOut = (duration = 300): void => {
        Animated.timing(slideAnim, {
            toValue: initialPosition,
            duration,
            easing: Easing.in(Easing.cubic),
            useNativeDriver: true,
        }).start();
    };

    return {
        slideAnim,
        slideIn,
        slideOut,
        translateY: slideAnim,
    };
};

export default {
    AnimationPresets,
    createAnimationHook,
    useFadeAnimation,
    useSlideAnimation,
};
