import React from 'react';
import { render } from '@testing-library/react-native';
import { Animated } from 'react-native';
import AnimatedLogo from '../../../../../src/screens/SplashScreen/components/AnimatedLogo/component';
import { TEST_IDS } from '../../../../../src/screens/SplashScreen/components/AnimatedLogo/constants';

describe('AnimatedLogo Component', () => {
    const mockProps = {
        opacity: new Animated.Value(1),
        scale: new Animated.Value(1),
        imagePath: require('../../../../../assets/classic-lemonade.png'),
    };

    it('renders correctly with default props', () => {
        const { getByTestId } = render(<AnimatedLogo {...mockProps} />);
        expect(getByTestId(TEST_IDS.LOGO)).toBeTruthy();
    });

    it('renders correctly with custom testID', () => {
        const customTestId = 'custom-logo-test';
        const { getByTestId } = render(
            <AnimatedLogo {...mockProps} testID={customTestId} />
        );
        expect(getByTestId(customTestId)).toBeTruthy();
    });
});
