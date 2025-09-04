import { StackNavigationProp } from '@react-navigation/stack';

type RootStackParamList = Record<string, object | undefined>;

export interface EmptyCartViewProps {
    navigation: StackNavigationProp<RootStackParamList, keyof RootStackParamList>;
    testID?: string;
}
