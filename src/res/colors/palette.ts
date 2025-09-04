

export const PRIMARY = {
    default: '#2E8B57', 
    light: 'rgba(46, 139, 87, 0.1)',
    dark: '#1c6e44',
    contrastText: '#FFFFFF',
};

export const SECONDARY = {
    default: '#F5F5DC',
    light: '#FFFFF0',
    dark: '#E6E6C8',
    background: 'rgba(255, 255, 255, 0.8)',
    contrastText: '#333333',
};

export const NEUTRAL = {
    white: '#FFFFFF',
    background: '#F8F8F8',
    cardBackground: '#FFFFFF',
    black: '#000000',
    gray100: '#F7F7F7',
    gray200: '#EEEEEE',
    gray300: '#DDDDDD',
    gray400: '#CCCCCC',
    gray500: '#999999',
    gray600: '#666666',
    gray700: '#444444',
    gray800: '#333333',
    gray900: '#222222',
};

export const TEXT = {
    primary: '#333333',
    secondary: '#444444',
    tertiary: '#666666',
    inverse: '#FFFFFF',
};

export const FEEDBACK = {
    success: '#4CAF50',
    error: '#F44336',
    warning: '#FFC107',
    info: '#2196F3',
};

export const TRANSPARENT = {
    default: 'transparent',
    white10: 'rgba(255, 255, 255, 0.1)',
    white20: 'rgba(255, 255, 255, 0.2)',
    white50: 'rgba(255, 255, 255, 0.5)',
    white70: 'rgba(255, 255, 255, 0.7)',
    black10: 'rgba(0, 0, 0, 0.1)',
    black20: 'rgba(0, 0, 0, 0.2)',
    black50: 'rgba(0, 0, 0, 0.5)',
    black70: 'rgba(0, 0, 0, 0.7)',
};

export const COLORS = {
    primary: PRIMARY.default,
    primaryLight: PRIMARY.light,
    primaryDark: PRIMARY.dark,

    secondary: SECONDARY.default,
    secondaryBackground: SECONDARY.background,

    white: NEUTRAL.white,
    background: NEUTRAL.background,
    cardBackground: NEUTRAL.cardBackground,

    textDark: TEXT.primary,
    textMedium: TEXT.secondary,
    textLight: TEXT.tertiary,

    border: NEUTRAL.gray300,
    placeholder: NEUTRAL.gray200,
    success: FEEDBACK.success,
    error: FEEDBACK.error,
    warning: FEEDBACK.warning,
    info: FEEDBACK.info
};
