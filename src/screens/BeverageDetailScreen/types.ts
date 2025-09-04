import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/types';
import { ExtendedBeverage } from '../../api';

export interface BeverageSize {
    name: string;
    price: number;
}

export type BeverageDetailNavigationProp = StackNavigationProp<
    RootStackParamList,
    'BeverageDetail'
>;

export type BeverageDetailRouteProp = RouteProp<
    RootStackParamList,
    'BeverageDetail'
>;

export interface BeverageDetailScreenProps {
    navigation: BeverageDetailNavigationProp;
    route: BeverageDetailRouteProp;
}

export type { ExtendedBeverage as Beverage };

