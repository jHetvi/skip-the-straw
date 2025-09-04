import { Animated, ImageSourcePropType } from 'react-native';

export interface AnimatedLogoProps {
  opacity: Animated.Value;
  scale: Animated.Value;
  imagePath: ImageSourcePropType;
  testID?: string;
}
