export * from './a11yHelpers';

type AccessibilityProps = {
    accessible: boolean;
    accessibilityLabel?: string;
    accessibilityHint?: string;
};

export const getAccessibilityProps = (
    label?: string,
    hint?: string
): AccessibilityProps => ({
    accessible: Boolean(label),
    ...(label && { accessibilityLabel: label }),
    ...(hint && { accessibilityHint: hint })
});

export default {
    getAccessibilityProps,
};
