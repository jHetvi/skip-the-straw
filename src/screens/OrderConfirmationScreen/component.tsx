import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { OrderInfo, ActionButtons } from './components';
import { styles } from './styles';
import { OrderConfirmationScreenProps } from './types';
import { useOrderConfirmation } from './hook';
import { UI_TEXT, TEST_IDS } from './constants';
import { Header, SafeArea, BackButton } from '../../shared/components';

const OrderConfirmationScreen: React.FC<OrderConfirmationScreenProps> = ({ route, navigation }) => {
    const { order } = route.params;
    const { handleContinueShopping, handleGoBack } = useOrderConfirmation(navigation);

    return (
        <SafeArea style={styles.container} testID={TEST_IDS.ORDER_CONFIRMATION_SCREEN}>
            <Header
                title={UI_TEXT.HEADER_TITLE}
                LeftComponent={() => <BackButton onPress={handleGoBack} />}
            />

            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.confirmationBox}>
                    <Text style={styles.thankYouText} testID={TEST_IDS.THANK_YOU_TEXT}>
                        {UI_TEXT.THANK_YOU}
                    </Text>

                    <OrderInfo order={order!} />

                    <Text style={styles.message}>
                        {UI_TEXT.CONFIRMATION_MESSAGE}
                    </Text>
                </View>

                <ActionButtons
                    onContinueShopping={handleContinueShopping}
                />
            </ScrollView>
        </SafeArea>
    );
};

export default OrderConfirmationScreen;
