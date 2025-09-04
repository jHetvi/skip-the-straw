import { OrderConfirmation } from '../shared/types/types';
import { ExtendedBeverage } from '../api';

export type RootStackParamList = {
  Splash: undefined;
  Home: undefined;

  BeverageDetail: {
    beverage: ExtendedBeverage
  };

  Cart: undefined;
  Checkout: undefined;
  OrderConfirmation: {
    order?: OrderConfirmation
  };

  APITest: undefined;
};

export type OrderConfirmationItem = OrderConfirmation;

export type NavigateToDetailParams = {
  beverage: ExtendedBeverage;
};

export type NavigateToOrderConfirmationParams = {
  order?: OrderConfirmation;
};

export type SplashScreenNavigationProp = {
  navigate: (screen: keyof RootStackParamList) => void;
};

export type HomeScreenNavigationProp = {
  navigate: (
    screen: keyof RootStackParamList,
    params?: { beverage?: ExtendedBeverage }
  ) => void;
};

export type BeverageDetailScreenNavigationProp = {
  navigate: (
    screen: keyof RootStackParamList,
    params?: RootStackParamList[keyof RootStackParamList]
  ) => void;
  goBack: () => void;
};

export type CartScreenNavigationProp = {
  navigate: (screen: keyof RootStackParamList) => void;
  goBack: () => void;
};

export type CheckoutScreenNavigationProp = {
  navigate: (
    screen: keyof RootStackParamList,
    params?: { order?: OrderConfirmation }
  ) => void;
  goBack: () => void;
};

export type OrderConfirmationScreenNavigationProp = {
  navigate: (screen: keyof RootStackParamList) => void;
  goBack: () => void;
  reset: (params: { index: number; routes: { name: string }[] }) => void;
};

export type APITestScreenNavigationProp = {
  navigate: (screen: keyof RootStackParamList) => void;
  goBack: () => void;
};
