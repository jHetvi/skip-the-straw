import React, { FC } from 'react';
import { NavigationContainer, NavigationContainerRef } from '@react-navigation/native';
import { setNavigationRef } from './navigationHelpers';
import { RootStackParamList } from './types';
import AppNavigator from './AppNavigator';

interface NavigationProviderProps {
  children?: React.ReactNode;
}

const NavigationProvider: FC<NavigationProviderProps> = () => {
  const navigationRef = React.useRef<NavigationContainerRef<RootStackParamList>>(null);

  React.useEffect(() => {
    if (navigationRef.current) {
      setNavigationRef(navigationRef.current);
    }
  }, []);

  return (
    <NavigationContainer
      ref={navigationRef as React.RefObject<NavigationContainerRef<RootStackParamList>>}
    >
      <AppNavigator />
    </NavigationContainer>
  );
};

export default NavigationProvider;
