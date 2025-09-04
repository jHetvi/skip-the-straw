import { StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING } from '../../../../res';
export const styles = StyleSheet.create({
    priceContainer: {
        alignItems: 'center',
        borderBottomWidth: 1,
        borderColor: COLORS.border,
        borderTopWidth: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.xl,
        paddingVertical: SPACING.sm,
    },
    totalLabel: {
        color: COLORS.textDark,
        fontSize: TYPOGRAPHY.fontSize.lg,
        fontWeight: 'bold',
    },
    totalPrice: {
        color: COLORS.primary,
        fontSize: TYPOGRAPHY.fontSize.xl,
        fontWeight: 'bold',
    },
});
