import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import { SplashScreenProps } from './types';
import { useSplashScreen } from './hook';
import AnimatedLogo from './components/AnimatedLogo';
import { ACCESSIBILITY_LABEL, SPLASH_SCREEN_TEST_ID, SPLASH_LOGO_TEST_ID, ICONS } from './constants';

const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {
    const { opacity, scale } = useSplashScreen(navigation);
    
    return (
        <View
            style={styles.container}
            accessibilityLabel={ACCESSIBILITY_LABEL}
            testID={SPLASH_SCREEN_TEST_ID}
        >
            <AnimatedLogo
                opacity={opacity}
                scale={scale}
                imagePath={ICONS.LOGO}
                testID={SPLASH_LOGO_TEST_ID}
            />
        </View>
    );
};

export default SplashScreen;
