import { StackNavigationProp } from '@react-navigation/stack';

export type RootStackParamList = {
    Splash: undefined;
    Home: undefined;
};

export type SplashScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Splash'>;

export type SplashScreenProps = {
    navigation: SplashScreenNavigationProp;
};
