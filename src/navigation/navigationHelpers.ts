import { NavigationContainerRef } from '@react-navigation/native';
import { RootStackParamList, NavigateToDetailParams, NavigateToOrderConfirmationParams } from './types';

let navigationRef: NavigationContainerRef<RootStackParamList>;

export const setNavigationRef = (ref: NavigationContainerRef<RootStackParamList>) => {
    navigationRef = ref;
};

export const navigate = <RouteName extends keyof RootStackParamList>(
    name: RouteName,
    params?: RootStackParamList[RouteName]
) => {
    if (navigationRef) {
        if (params) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            navigationRef.navigate(name as any, params as any);
        } else {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            navigationRef.navigate(name as any);
        }
    }
};

export const navigateToHome = () => navigate('Home');
export const navigateToCart = () => navigate('Cart');
export const navigateToSplash = () => navigate('Splash');

export const navigateToBeverageDetail = (params: NavigateToDetailParams) =>
    navigate('BeverageDetail', params);

export const navigateToOrderConfirmation = (params: NavigateToOrderConfirmationParams) =>
    navigate('OrderConfirmation', params);

export const goBack = () => {
    if (navigationRef && navigationRef.canGoBack()) {
        navigationRef.goBack();
    }
};

export const resetNavigation = (routeName: keyof RootStackParamList) => {
    if (navigationRef) {
        navigationRef.reset({
            index: 0,
            routes: [{ name: routeName }],
        });
    }
};
