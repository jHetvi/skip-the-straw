import { StyleSheet } from 'react-native';
import { SPACING, BORDER_RADIUS, COLORS, TYPOGRAPHY } from '../../../../res';

export const styles = StyleSheet.create({
    addToCartButton: {
        alignItems: 'center',
        backgroundColor: COLORS.primary,
        borderRadius: BORDER_RADIUS.sm,
        marginBottom: SPACING.xxl,
        padding: SPACING.md,
    },
    addToCartButtonText: {
        color: COLORS.white,
        fontSize: TYPOGRAPHY.fontSize.lg,
        fontWeight: 'bold',
    },
});
