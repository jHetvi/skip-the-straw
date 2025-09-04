import React from 'react';
import { View, Text } from 'react-native';
import { UI_TEXT } from '../../constants';
import { TEST_IDS } from '../../constants';
import { styles } from './styles';
import { OrderInfoProps } from './types';

const OrderInfo = ({ order, testID = TEST_IDS.ORDER_INFO }: OrderInfoProps) => {
    return (
        <View testID={testID}>
            <View style={styles.orderInfoContainer}>
                <Text style={styles.label}>{UI_TEXT.ORDER_NUMBER_LABEL}</Text>
                <Text style={styles.value}>{order.orderNumber}</Text>
            </View>

            {order.customerName && (
                <View style={styles.orderInfoContainer}>
                    <Text style={styles.label}>{UI_TEXT.CUSTOMER_NAME_LABEL}</Text>
                    <Text style={styles.value}>{order.customerName}</Text>
                </View>
            )}

            <View style={styles.orderInfoContainer}>
                <Text style={styles.label}>{UI_TEXT.PHONE_LABEL}</Text>
                <Text style={styles.value}>
                    {order.contactInfo.phoneNumber}
                </Text>
            </View>

            {order.contactInfo.email && (
                <View style={styles.orderInfoContainer}>
                    <Text style={styles.label}>{UI_TEXT.EMAIL_LABEL}</Text>
                    <Text style={styles.value}>{order.contactInfo.email}</Text>
                </View>
            )}

            <View style={styles.orderInfoContainer}>
                <Text style={styles.label}>{UI_TEXT.DATE_LABEL}</Text>
                <Text style={styles.value}>
                    {new Date(order.timestamp).toLocaleDateString()} at {new Date(order.timestamp).toLocaleTimeString()}
                </Text>
            </View>

            <View style={styles.beveragesContainer}>
                <Text style={styles.label}>Ordered items:</Text>
                {order.beverages.map((beverage, index) => (
                    <View key={index} style={styles.beverageItem}>
                        <Text style={styles.beverageName}>
                            {beverage.beverageName}
                        </Text>
                        <Text style={styles.beverageDetails}>
                            Size: {beverage.size.charAt(0).toUpperCase() + beverage.size.slice(1)} ({beverage.oz} oz)
                        </Text>
                        <Text style={styles.beverageDetails}>
                            Quantity: {beverage.quantity}
                        </Text>
                    </View>
                ))}
            </View>

            <View style={styles.orderInfoContainer}>
                <Text style={styles.label}>Total</Text>
                <Text style={styles.totalValue}>${order.total.toFixed(2)}</Text>
            </View>
        </View>
    );
};

export default OrderInfo;
