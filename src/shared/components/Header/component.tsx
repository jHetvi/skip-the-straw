import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { useSelector } from 'react-redux';
import { HeaderProps, RootState } from './types';
import { ICONS, TEST_IDS, UI_TEXT } from './constants';
import { styles } from './styles';

const Header: React.FC<HeaderProps> = ({
    title,
    showCartButton,
    onCartPress,
    LeftComponent,
    RightComponent,
    style
}) => {
    const cartItems = useSelector((state: RootState) => state.cart.items);

    const itemCount = cartItems.reduce((sum: number, item) => sum + item.quantity, 0);

    return (
        <View style={[styles.header, style]}>
            <View style={styles.titleContainer}>
                {LeftComponent ? (
                    <LeftComponent />
                ) : (
                    <Image
                        source={ICONS.LOGO}
                        style={styles.logo}
                        testID={TEST_IDS.LOGO}
                        accessibilityLabel="Lemonade Stand logo"
                    />
                )}
                <Text
                    style={styles.title}
                    accessibilityRole="header"
                >
                    {title || UI_TEXT.DEFAULT_TITLE}
                </Text>
            </View>

            {RightComponent ? (
                <RightComponent />
            ) : (
                showCartButton && (
                    <TouchableOpacity
                        style={styles.cartButton}
                        onPress={onCartPress}
                        testID={TEST_IDS.CART_BUTTON}
                        accessibilityLabel={`Shopping cart with ${itemCount} items`}
                        accessibilityRole="button"
                        accessibilityHint="Opens the shopping cart"
                    >
                        <Text style={styles.cartText}>{UI_TEXT.CART_ICON}</Text>
                        {itemCount > 0 && (
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>{itemCount}</Text>
                            </View>
                        )}
                    </TouchableOpacity>
                )
            )}
        </View>
    );
};

export default Header;
