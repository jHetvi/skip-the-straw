import { StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING } from '../../../../res';

export const styles = StyleSheet.create({
    badge: {
        backgroundColor: COLORS.primary,
        borderRadius: 12,
        marginBottom: SPACING.xs,
        marginRight: SPACING.xs,
        paddingHorizontal: SPACING.sm,
        paddingVertical: SPACING.xs,
    },
    badgeText: {
        color: COLORS.white,
        fontSize: TYPOGRAPHY.fontSize.sm,
        fontWeight: '600',
    },
    badgesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: SPACING.sm,
    },
    categoryBadge: {
        backgroundColor: COLORS.secondary,
    },
    container: {
        marginBottom: SPACING.lg,
    },
    description: {
        color: COLORS.textMedium,
        fontSize: TYPOGRAPHY.fontSize.md,
        lineHeight: TYPOGRAPHY.lineHeight.md,
        marginBottom: SPACING.sm,
    },
    ecoFriendlyBadge: {
        backgroundColor: COLORS.success,
    },
    ingredientItem: {
        color: COLORS.textMedium,
        fontSize: TYPOGRAPHY.fontSize.md,
        marginBottom: SPACING.xs,
    },
    ingredientsList: {
        marginBottom: SPACING.sm,
    },
    nutritionalContainer: {
        backgroundColor: COLORS.cardBackground,
        borderRadius: 8,
        padding: SPACING.md,
    },
    nutritionalLabel: {
        color: COLORS.textMedium,
        fontSize: TYPOGRAPHY.fontSize.md,
    },
    nutritionalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.xs,
    },
    nutritionalValue: {
        color: COLORS.textDark,
        fontSize: TYPOGRAPHY.fontSize.md,
        fontWeight: '600',
    },
    popularBadge: {
        backgroundColor: COLORS.warning,
    },
    sectionContainer: {
        marginBottom: SPACING.md,
    },
    sectionTitle: {
        color: COLORS.textDark,
        fontSize: TYPOGRAPHY.fontSize.lg,
        fontWeight: 'bold',
        marginBottom: SPACING.sm,
    },
    subsectionTitle: {
        color: COLORS.textDark,
        fontSize: TYPOGRAPHY.fontSize.md,
        fontWeight: '600',
        marginBottom: SPACING.xs,
    },
});
