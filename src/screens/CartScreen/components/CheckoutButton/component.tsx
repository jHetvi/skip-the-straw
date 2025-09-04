import React from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './styles';
import { CheckoutButtonProps } from './types';
import { TEST_IDS, UI_TEXT } from './constants';

const CheckoutButton: React.FC<CheckoutButtonProps> = ({
  onPress,
  style,
  testID = TEST_IDS.CHECKOUT_BUTTON,
}) => {
  return (
    <View style={[styles.container, style]}>
      <TouchableOpacity
        style={styles.button}
        onPress={onPress}
        testID={testID}
        accessibilityLabel={UI_TEXT.CHECKOUT}
        accessibilityHint="Navigate to checkout screen to complete your order"
      >
        <Ionicons name="cart-outline" size={18} color="white" />
        <Text style={styles.buttonText}>{UI_TEXT.CHECKOUT}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default CheckoutButton;
