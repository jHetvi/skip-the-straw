import { StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING } from '../../../../res';

export const styles = StyleSheet.create({
    beverageDetails: {
        color: COLORS.textLight,
        fontSize: TYPOGRAPHY.fontSize.sm,
        marginBottom: SPACING.xs / 2,
    },
    beverageItem: {
        marginBottom: SPACING.xs,
        paddingLeft: SPACING.sm,
    },
    beverageName: {
        color: COLORS.textDark,
        fontSize: TYPOGRAPHY.fontSize.md,
        fontWeight: 'bold',
        marginBottom: SPACING.xs / 2,
    },
    beveragesContainer: {
        alignItems: 'flex-start',
        borderBottomColor: COLORS.border,
        borderBottomWidth: 1,
        flexDirection: 'column',
        marginBottom: SPACING.sm,
        paddingBottom: SPACING.sm,
    },
    label: {
        color: COLORS.textLight,
        fontSize: TYPOGRAPHY.fontSize.md,
        fontWeight: '600',
    },
    orderInfoContainer: {
        borderBottomColor: COLORS.border,
        borderBottomWidth: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.sm,
        paddingBottom: SPACING.sm,
    },
    statusValue: {
        color: COLORS.primary,
        fontSize: TYPOGRAPHY.fontSize.md,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    totalValue: {
        color: COLORS.primary,
        fontSize: TYPOGRAPHY.fontSize.lg,
        fontWeight: 'bold',
    },
    value: {
        color: COLORS.textDark,
        fontSize: TYPOGRAPHY.fontSize.md,
        fontWeight: 'bold',
    },
});
