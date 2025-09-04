import { ImageStyle, StyleProp, TextStyle, ViewStyle } from 'react-native';

export interface A11yProps {
    accessible?: boolean;
    accessibilityLabel?: string;
    accessibilityHint?: string;
    accessibilityRole?: string;
    accessibilityState?: {
        disabled?: boolean;
        selected?: boolean;
        checked?: boolean | 'mixed';
        busy?: boolean;
        expanded?: boolean;
    };
    accessibilityValue?: {
        min?: number;
        max?: number;
        now?: number;
        text?: string;
    };
    importantForAccessibility?: 'auto' | 'yes' | 'no' | 'no-hide-descendants';
}

export const mergeA11yProps = (baseProps: A11yProps, overrideProps: A11yProps): A11yProps => ({
    ...baseProps,
    ...overrideProps,
    accessibilityState: {
        ...baseProps.accessibilityState,
        ...overrideProps.accessibilityState,
    },
    accessibilityValue: {
        ...baseProps.accessibilityValue,
        ...overrideProps.accessibilityValue,
    },
});

export const getButtonA11yProps = (
    label: string,
    isDisabled?: boolean,
    hint?: string
): A11yProps => ({
    accessible: true,
    accessibilityRole: 'button',
    accessibilityLabel: label,
    accessibilityHint: hint,
    accessibilityState: {
        disabled: !!isDisabled,
    },
});

export const getFocusableA11yProps = (
    shouldFocus: boolean,
    accessibilityLabel?: string
): A11yProps => ({
    accessible: true,
    accessibilityLabel,
    importantForAccessibility: shouldFocus ? 'yes' : 'no-hide-descendants',
});

export const getHiddenA11yProps = (): A11yProps => ({
    accessible: false,
    importantForAccessibility: 'no-hide-descendants',
});

export type StyleWithA11y<T extends StyleProp<ViewStyle | TextStyle | ImageStyle>> = T & A11yProps;

export type ViewStyleWithA11y = StyleWithA11y<StyleProp<ViewStyle>>;
export type TextStyleWithA11y = StyleWithA11y<StyleProp<TextStyle>>;
export type ImageStyleWithA11y = StyleWithA11y<StyleProp<ImageStyle>>;
