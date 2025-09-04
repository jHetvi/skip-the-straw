import { renderHook } from '@testing-library/react-native';
import { act } from 'react-test-renderer';
import { useSplashScreen } from '../../../src/screens/SplashScreen/hook';
import { SplashScreenNavigationProp } from '../../../src/screens/SplashScreen/types';

describe('useSplashScreen Hook', () => {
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

    jest.mock('react-native/Libraries/Animated/Animated', () => {
        const ActualAnimated = jest.requireActual('react-native/Libraries/Animated/Animated');

        return {
            ...ActualAnimated,
            timing: jest.fn(() => ({
                start: jest.fn(cb => cb && cb()),
            })),
            parallel: jest.fn((_animations: unknown[]) => ({
                start: jest.fn(cb => cb && cb()),
            })),
            Value: jest.fn(initial => ({
                current: initial,
                setValue: jest.fn(),
                interpolate: jest.fn(() => ({})),
                addListener: jest.fn(),
                removeListener: jest.fn(),
            })),
        };
    });

    beforeEach(() => {
        jest.useFakeTimers();
        replaceMock.mockClear();
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    it('returns animation values and functions', () => {
        const { result } = renderHook(() => useSplashScreen(mockNavigation));

        expect(result.current.opacity).toBeDefined();
        expect(result.current.scale).toBeDefined();
        expect(result.current.translateY).toBeDefined();
        expect(result.current.fadeIn).toBeInstanceOf(Function);
        expect(result.current.slide).toBeInstanceOf(Function);
        expect(result.current.animatedStyle).toEqual({
            opacity: result.current.opacity,
            transform: [
                { translateY: result.current.translateY },
                { scale: result.current.scale }
            ],
        });
    });

    it('navigates to Home screen after timeout', () => {
        renderHook(() => useSplashScreen(mockNavigation));

        act(() => {
            jest.advanceTimersByTime(3000);
        });

        expect(replaceMock).toHaveBeenCalledWith('Home');
    });

    it('creates fade and slide animations', () => {
        const { result } = renderHook(() => useSplashScreen(mockNavigation));

        const fadeAnim = result.current.fadeIn();
        const slideAnim = result.current.slide();

        expect(fadeAnim.animValue).toBeDefined();
        expect(fadeAnim.startAnimation).toBeInstanceOf(Function);
        expect(slideAnim.animValue).toBeDefined();
        expect(slideAnim.startAnimation).toBeInstanceOf(Function);

        act(() => {
            fadeAnim.startAnimation();
            slideAnim.startAnimation();
        });
    });
});
