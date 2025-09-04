import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { styles } from './styles';
import { CheckoutScreenProps } from './types';
import { useCheckoutScreen } from './hook';
import { ACCESSIBILITY_LABELS, HEADER_TITLES, TEST_IDS } from './constants';
import { Header, SafeArea, BackButton } from '../../shared/components';
import { OrderForm } from './components/index';

const CheckoutScreen: React.FC<CheckoutScreenProps> = ({ navigation }) => {
    const {
        cartItems,
        cartTotal,
        customerName,
        contactInfo,
        isSubmitting,
        setCustomerName,
        handleContactInfoChange,
        handlePlaceOrder,
        handleGoBack,
    } = useCheckoutScreen(navigation);

    const CheckoutBackButton = () => (
        <BackButton onPress={handleGoBack} />
    );

    return (
        <SafeArea
            style={styles.container}
            testID={TEST_IDS.CHECKOUT_SCREEN}
        >
            <Header
                title={HEADER_TITLES.CHECKOUT}
                LeftComponent={CheckoutBackButton}
                showCartButton={false}
            />
            <ScrollView style={styles.content}>
                <View
                    style={styles.orderSummary}
                    testID={TEST_IDS.ORDER_SUMMARY}
                    accessibilityLabel={ACCESSIBILITY_LABELS.ORDER_SUMMARY}
                >
                    <Text style={styles.orderSummaryTitle}>Order Summary</Text>
                    {cartItems.map((item) => (
                        <View key={item.beverage.id} style={styles.orderSummaryItem}>
                            <Text style={styles.orderSummaryText}>
                                {item.quantity} x {item.beverage.name}
                                {item.sizeName ? ` (${item.sizeName})` : ''}
                            </Text>
                            <Text style={styles.orderSummaryText}>
                                ${(item.beverage.price * item.quantity).toFixed(2)}
                            </Text>
                        </View>
                    ))}
                    <View style={styles.orderSummaryTotal}>
                        <Text style={styles.orderSummaryTotalText}>Total</Text>
                        <Text style={styles.orderSummaryTotalText}>${cartTotal.toFixed(2)}</Text>
                    </View>
                </View>
                <OrderForm
                    customerName={customerName}
                    contactInfo={contactInfo}
                    totalAmount={cartTotal}
                    isSubmitting={isSubmitting}
                    onCustomerNameChange={setCustomerName}
                    onContactInfoChange={handleContactInfoChange}
                    onSubmit={handlePlaceOrder}
                />
            </ScrollView>
        </SafeArea>
    );
};

export default CheckoutScreen;
