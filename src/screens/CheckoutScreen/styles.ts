import { StyleSheet } from 'react-native';
import { COLORS, SPACING } from '../../res';

export const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.background,
        flex: 1,
    },
    content: {
        flex: 1,
        padding: SPACING.md,
    },
    list: {
        flex: 1,
        marginBottom: SPACING.md,
    },
    orderSummary: {
        backgroundColor: COLORS.white,
        borderRadius: 8,
        elevation: 2,
        marginBottom: SPACING.md,
        padding: SPACING.md,
        shadowColor: COLORS.textDark,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    orderSummaryItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.xs,
    },
    orderSummaryText: {
        color: COLORS.textDark,
        fontSize: 16,
    },
    orderSummaryTitle: {
        color: COLORS.textDark,
        fontSize: 18,
        fontWeight: '700',
        marginBottom: SPACING.sm,
    },
    orderSummaryTotal: {
        borderTopColor: COLORS.border,
        borderTopWidth: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: SPACING.sm,
        paddingTop: SPACING.sm,
    },
    orderSummaryTotalText: {
        color: COLORS.primary,
        fontSize: 18,
        fontWeight: '700',
    },
});
