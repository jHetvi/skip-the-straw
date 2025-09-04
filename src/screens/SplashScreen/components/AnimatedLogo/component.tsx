import React from 'react';
import { Animated, Image } from 'react-native';
import { styles } from './styles';
import { AnimatedLogoProps } from './types';
import { TEST_IDS, ACCESSIBILITY } from './constants';

const AnimatedLogo: React.FC<AnimatedLogoProps> = ({
    opacity,
    scale,
    imagePath,
    testID = TEST_IDS.LOGO
}) => {
    return (
        <Animated.View
            style={[
                styles.logoContainer,
                {
                    opacity,
                    transform: [{ scale }],
                },
            ]}
            accessibilityLabel={ACCESSIBILITY.CONTAINER}
        >
            <Image
                source={imagePath}
                style={styles.logo}
                resizeMode="contain"
                accessibilityLabel={ACCESSIBILITY.IMAGE}
                testID={testID}
            />
        </Animated.View>
    );
};

export default AnimatedLogo;
