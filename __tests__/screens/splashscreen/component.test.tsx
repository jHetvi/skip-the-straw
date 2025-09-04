import React from 'react';
import { render } from '@testing-library/react-native';
import SplashScreen from '../../../src/screens/SplashScreen/component';
import { SPLASH_SCREEN_TEST_ID, SPLASH_LOGO_TEST_ID } from '../../../src/screens/SplashScreen/constants';
import { SplashScreenNavigationProp } from '../../../src/screens/SplashScreen/types';

jest.mock('../../../src/screens/SplashScreen/hook', () => ({
    useSplashScreen: () => ({
        opacity: { current: 1 },
        scale: { current: 1 },
        translateY: { current: 0 },
        fadeIn: jest.fn(),
        slide: jest.fn(),
        animatedStyle: {
            opacity: { current: 1 },
            transform: [
                { translateY: { current: 0 } },
                { scale: { current: 1 } }
            ]
        }
    }),
}));

describe('SplashScreen Component', () => {
    const replaceMock = jest.fn();

    const mockNavigation = {
        replace: replaceMock,
        dispatch: jest.fn(),
        navigate: jest.fn(),
        reset: jest.fn(),
        goBack: jest.fn(),
        isFocused: jest.fn(() => true),
        canGoBack: jest.fn(),
        setParams: jest.fn(),
        setOptions: jest.fn(),
        addListener: jest.fn(() => jest.fn()),
        removeListener: jest.fn(),
        push: jest.fn(),
        pop: jest.fn(),
        popToTop: jest.fn(),
        getId: jest.fn(),
        getState: jest.fn(),
        getParent: jest.fn(),
    } as unknown as SplashScreenNavigationProp;

    beforeEach(() => {
        jest.useFakeTimers();
        replaceMock.mockClear();
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    it('renders correctly', () => {
        const { getByTestId } = render(<SplashScreen navigation={mockNavigation} />);

        expect(getByTestId(SPLASH_SCREEN_TEST_ID)).toBeTruthy();
        expect(getByTestId(SPLASH_LOGO_TEST_ID)).toBeTruthy();
    });
});
