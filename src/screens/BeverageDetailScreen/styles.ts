import { StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY } from '../../res';
import { SPACING } from '../../res';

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
        backgroundColor: COLORS.info,
    },
    container: {
        backgroundColor: COLORS.background,
        flex: 1,
    },
    content: {
        padding: SPACING.md,
    },
    description: {
        color: COLORS.textMedium,
        fontSize: TYPOGRAPHY.fontSize.md,
        lineHeight: TYPOGRAPHY.lineHeight.md,
        marginBottom: SPACING.lg,
    },
    ecoFriendlyBadge: {
        backgroundColor: COLORS.success,
    },
    errorContainer: {
        alignItems: 'center',
        flex: 1,
        justifyContent: 'center',
        padding: SPACING.lg,
    },
    errorText: {
        color: COLORS.error,
        fontSize: TYPOGRAPHY.fontSize.lg,
        marginBottom: SPACING.md,
        textAlign: 'center',
    },
    featuresSection: {
        marginBottom: SPACING.lg,
    },
    image: {
        backgroundColor: COLORS.placeholder,
        height: 250,
        width: '100%',
    },
    ingredientItem: {
        color: COLORS.textMedium,
        fontSize: TYPOGRAPHY.fontSize.md,
        marginBottom: SPACING.xs,
    },
    ingredientsList: {
        marginBottom: SPACING.sm,
    },
    ingredientsSection: {
        marginBottom: SPACING.lg,
    },
    loadingContainer: {
        alignItems: 'center',
        flex: 1,
        justifyContent: 'center',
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
    nutritionalSection: {
        marginBottom: SPACING.lg,
    },
    nutritionalValue: {
        color: COLORS.textDark,
        fontSize: TYPOGRAPHY.fontSize.md,
        fontWeight: '600',
    },
    popularBadge: {
        backgroundColor: COLORS.warning,
    },
    scrollView: {
        flex: 1,
    },
    sectionTitle: {
        color: COLORS.textDark,
        fontSize: TYPOGRAPHY.fontSize.lg,
        fontWeight: 'bold',
        marginBottom: SPACING.sm,
    },
});
