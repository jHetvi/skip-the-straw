import { StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY, BORDER_RADIUS, SPACING, SHADOWS } from '../../../../res';

export const beverageListStyles = StyleSheet.create({
    actionButton: {
        backgroundColor: COLORS.primaryLight,
        borderRadius: BORDER_RADIUS.sm,
        marginTop: SPACING.sm,
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
        ...SHADOWS.small,
    },

    centered: {
        alignItems: 'center',
        flex: 1,
        justifyContent: 'center',
        padding: SPACING.lg,
    },

    container: {
        flex: 1,
    },

    emptyGridItem: {
        flex: 1,
        marginHorizontal: SPACING.sm,
    },

    emptyText: {
        color: COLORS.textLight,
        fontSize: TYPOGRAPHY.fontSize.lg,
        fontWeight: '500',
        textAlign: 'center',
    },

    errorText: {
        color: COLORS.error,
        fontSize: TYPOGRAPHY.fontSize.lg,
        fontWeight: '700',
        marginBottom: SPACING.md,
        textAlign: 'center',
    },

    gridContainer: {
        paddingHorizontal: 0,
    },

    listContainer: {
        flexGrow: 1,
        paddingBottom: SPACING.xl,
        paddingTop: SPACING.sm,
    },

    loadingContainer: {
        alignItems: 'center',
        padding: SPACING.lg,
    },

    subText: {
        color: COLORS.primary,
        fontSize: TYPOGRAPHY.fontSize.md,
        fontWeight: '500',
        padding: SPACING.sm,
        textAlign: 'center',
    },
});
