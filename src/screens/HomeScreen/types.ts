import { StackNavigationProp } from '@react-navigation/stack';
import { ExtendedBeverage } from '../../api';

export type RootStackParamList = {
    Home: undefined;
    Cart: undefined;
    BeverageDetail: { beverage: ExtendedBeverage };
};

export type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

export interface HomeScreenProps {
    navigation: HomeScreenNavigationProp;
}

export type { ExtendedBeverage as Beverage };

