import { StyleProp, ViewStyle } from 'react-native';

export interface CheckoutButtonProps {
    onPress: () => void;
    style?: StyleProp<ViewStyle>;
    testID?: string;
}
