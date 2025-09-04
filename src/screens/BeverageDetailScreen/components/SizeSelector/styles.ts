import { StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY, BORDER_RADIUS, SPACING } from '../../../../res';

export const styles = StyleSheet.create({
    selectedSizeButton: {
        backgroundColor: COLORS.primaryLight,
        borderColor: COLORS.primary,
    },
    selectedSizeButtonText: {
        color: COLORS.primary,
        fontWeight: 'bold',
    },
    sizeButton: {
        alignItems: 'center',
        backgroundColor: COLORS.cardBackground,
        borderColor: COLORS.border,
        borderRadius: BORDER_RADIUS.sm,
        borderWidth: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.sm,
        padding: SPACING.sm,
    },
    sizeButtonText: {
        color: COLORS.textDark,
        fontSize: TYPOGRAPHY.fontSize.md,
    },
    sizeContainer: {
        marginBottom: SPACING.xl,
    },
    sizePrice: {
        color: COLORS.textDark,
        fontSize: TYPOGRAPHY.fontSize.md,
        fontWeight: 'bold',
    },
});
