import { StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY, BORDER_RADIUS, SPACING, SHADOWS, NEUTRAL } from '../../../../../../res';

export const beverageCardStyles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.cardBackground,
        borderRadius: BORDER_RADIUS.md,
        marginHorizontal: SPACING.md,
        marginVertical: SPACING.sm,
        overflow: 'hidden',
        position: 'relative',
        ...SHADOWS.small,
    },
    categoryBadge: {
        alignSelf: 'flex-start',
        backgroundColor: COLORS.primaryLight,
        borderRadius: BORDER_RADIUS.sm,
        marginBottom: SPACING.xs,
        marginTop: SPACING.xs,
        paddingHorizontal: SPACING.sm,
        paddingVertical: SPACING.xs,
    },
    categoryContainer: {
        left: SPACING.sm,
        position: 'absolute',
        top: SPACING.sm,
        zIndex: 1,
    },
    categoryText: {
        backgroundColor: COLORS.secondaryBackground,
        borderRadius: BORDER_RADIUS.sm,
        color: COLORS.primary,
        fontSize: TYPOGRAPHY.fontSize.xs,
        fontWeight: '600',
        paddingHorizontal: SPACING.sm,
        paddingVertical: SPACING.xs,
    },
    contentContainer: {
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        padding: SPACING.md,
    },
    description: {
        color: COLORS.textLight,
        fontSize: TYPOGRAPHY.fontSize.md,
        marginBottom: SPACING.sm,
    },
    ecoFriendlyContainer: {
        backgroundColor: COLORS.success,
        borderRadius: BORDER_RADIUS.sm,
        paddingHorizontal: SPACING.sm,
        paddingVertical: SPACING.xs,
        position: 'absolute',
        right: SPACING.sm,
        top: SPACING.sm,
        zIndex: 1,
    },
    ecoFriendlyText: {
        color: COLORS.white,
        fontSize: TYPOGRAPHY.fontSize.xs,
        fontWeight: 'bold',
    },
    gridCard: {
        flex: 1,
        height: 300,
        marginHorizontal: SPACING.xs,
        maxWidth: '48%', 
    },
    gridDescription: {
        fontSize: TYPOGRAPHY.fontSize.sm,
    },
    gridImage: {
        height: 120,
    },
    gridTitle: {
        fontSize: TYPOGRAPHY.fontSize.md,
    },
    image: {
        backgroundColor: COLORS.placeholder,
        height: 150,
        width: '100%',
    },
    price: {
        color: COLORS.primary,
        fontSize: TYPOGRAPHY.fontSize.md,
        fontWeight: '600',
    },
    priceContainer: {
        marginTop: 'auto',
        paddingTop: SPACING.sm,
    },
    title: {
        fontSize: TYPOGRAPHY.fontSize.lg,
        fontWeight: 'bold',
        marginBottom: SPACING.xs,
    },
    touchableContainer: {
        flex: 1,
    },
    unavailableCard: {
        opacity: 0.7,
    },
    unavailableImage: {
        opacity: 0.5,
    },
    unavailableLabel: {
        alignSelf: 'flex-start',
        backgroundColor: NEUTRAL.gray400,
        borderRadius: 4,
        color: NEUTRAL.white,
        fontSize: 10,
        fontWeight: 'bold',
        marginBottom: 4,
        marginTop: 4,
        padding: 2,
        paddingHorizontal: 6,
        textAlign: 'center',
    },
    unavailableText: {
        color: NEUTRAL.gray500,
    },
});
