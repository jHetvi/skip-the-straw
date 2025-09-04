import { StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY, BORDER_RADIUS, SPACING, SHADOWS } from '../../../../res';

export const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        flex: 1,
        justifyContent: 'center',
        padding: SPACING.lg,
    },
    emptyText: {
        color: COLORS.textMedium,
        fontSize: TYPOGRAPHY.fontSize.md,
        marginBottom: SPACING.lg,
        textAlign: 'center',
    },
    shopButton: {
        alignItems: 'center',
        backgroundColor: COLORS.primary,
        borderRadius: BORDER_RADIUS.sm,
        padding: SPACING.md,
        paddingHorizontal: SPACING.xl,
        ...SHADOWS.small,
    },
    shopButtonText: {
        color: COLORS.white,
        fontSize: TYPOGRAPHY.fontSize.md,
        fontWeight: '700',
    },
});
