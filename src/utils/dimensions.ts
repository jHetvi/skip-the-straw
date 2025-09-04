import { Dimensions, PixelRatio, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');

export const isIOS = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';

const scale = width / 375;
const verticalScale = height / 812;

export const scaleSize = (size: number): number => Math.round(size * scale);
export const verticalScaleSize = (size: number): number => Math.round(size * verticalScale);

export const fontScale = (size: number): number => {
    const newSize = size * scale;
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

export const hitSlopSize = (size = 10): { top: number; right: number; bottom: number; left: number } => ({
    top: size,
    right: size,
    bottom: size,
    left: size,
});

export const isSmallDevice = width < 375;
