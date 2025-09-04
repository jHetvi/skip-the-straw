import { StyleProp, ViewStyle } from 'react-native';

export interface ContinueShoppingButtonProps {
    onPress: () => void;
    style?: StyleProp<ViewStyle>;
    testID?: string;
}
