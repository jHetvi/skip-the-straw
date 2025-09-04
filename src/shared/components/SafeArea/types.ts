import { ReactNode } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { Edge } from 'react-native-safe-area-context';

export interface SafeAreaProps {
    children: ReactNode;
    style?: StyleProp<ViewStyle>;
    edges?: Edge[];
    testID?: string;
}
