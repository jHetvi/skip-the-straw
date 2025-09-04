import { useNavigation as useReactNavigation, useRoute as useReactRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList, NavigateToDetailParams, NavigateToOrderConfirmationParams } from './types';

export function useNavigation<RouteName extends keyof RootStackParamList = 'Home'>() {
  const navigation = useReactNavigation<StackNavigationProp<RootStackParamList, RouteName>>();

  const navigateToHome = () => navigation.navigate('Home');
  const navigateToCart = () => navigation.navigate('Cart');

  const navigateToBeverageDetail = (params: NavigateToDetailParams) =>
    navigation.navigate('BeverageDetail', params);

  const navigateToOrderConfirmation = (params: NavigateToOrderConfirmationParams) =>
    navigation.navigate('OrderConfirmation', params);

  const goBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Home');
    }
  };

  return {
    navigation,
    navigateToHome,
    navigateToCart,
    navigateToBeverageDetail,
    navigateToOrderConfirmation,
    goBack
  };
}

export function useRoute<RouteName extends keyof RootStackParamList>() {
  return useReactRoute<RouteProp<RootStackParamList, RouteName>>();
}

export function useBeverageDetailRoute() {
  const route = useRoute<'BeverageDetail'>();
  return {
    beverage: route.params.beverage
  };
}

export function useOrderConfirmationRoute() {
  const route = useRoute<'OrderConfirmation'>();
  return {
    order: route.params.order
  };
}
