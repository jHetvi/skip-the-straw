import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './styles';
import { OrderSummaryProps, CartItem } from './types';
import { TEST_IDS, UI_TEXT } from './constants';
import { useOrderSummary } from './hook';

const OrderSummary: React.FC<OrderSummaryProps> = ({ style }) => {
    const { cartItems, totalAmount } = useOrderSummary();

    return (
        <View
            style={[styles.container, style]}
            accessibilityLabel="Order summary"
            testID={TEST_IDS.ORDER_SUMMARY}
        >
            <Text
                style={styles.title}
                accessibilityRole="header"
            >
                {UI_TEXT.TITLE}
            </Text>

            {cartItems.map((item: CartItem) => (
                <Text
                    key={item.id}
                    style={styles.item}
                    accessibilityLabel={`${item.name}, ${item.quantity} items, $${(item.price * item.quantity).toFixed(2)}`}
                >
                    {item.name} × {item.quantity} - ${(item.price * item.quantity).toFixed(2)}
                </Text>
            ))}

            <Text
                style={styles.total}
                accessibilityLabel={`Total: $${totalAmount.toFixed(2)}`}
                testID={TEST_IDS.ORDER_TOTAL}
            >
                {UI_TEXT.TOTAL}: ${totalAmount.toFixed(2)}
            </Text>
        </View>
    );
};

export default OrderSummary;
