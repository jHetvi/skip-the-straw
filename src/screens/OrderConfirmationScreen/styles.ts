import { StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY, BORDER_RADIUS, SPACING, SHADOWS } from '../../res';

export const styles = StyleSheet.create({
    button: {
        alignItems: 'center',
        backgroundColor: COLORS.background,
        borderRadius: BORDER_RADIUS.sm,
        flex: 1,
        marginHorizontal: SPACING.sm,
        padding: SPACING.md,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: SPACING.xl,
        width: '100%',
    },
    buttonText: {
        color: COLORS.textDark,
        fontSize: TYPOGRAPHY.fontSize.md,
        fontWeight: '600',
    },
    confirmationBox: {
        backgroundColor: COLORS.cardBackground,
        borderRadius: BORDER_RADIUS.lg,
        marginTop: SPACING.md,
        padding: SPACING.lg,
        width: '100%',
        ...SHADOWS.small,
    },
    container: {
        backgroundColor: COLORS.background,
        flex: 1,
    },
    content: {
        alignItems: 'center',
        padding: SPACING.md,
    },
    label: {
        color: COLORS.textLight,
        fontSize: TYPOGRAPHY.fontSize.md,
        fontWeight: '600',
    },
    message: {
        color: COLORS.textMedium,
        fontSize: TYPOGRAPHY.fontSize.md,
        lineHeight: 24,
        marginTop: SPACING.md,
        textAlign: 'center',
    },
    orderInfoContainer: {
        borderBottomColor: COLORS.border,
        borderBottomWidth: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.sm,
        paddingBottom: SPACING.sm,
    },
    primaryButton: {
        backgroundColor: COLORS.primary,
    },
    primaryButtonText: {
        color: COLORS.white,
        fontSize: TYPOGRAPHY.fontSize.md,
        fontWeight: 'bold',
    },
    statusValue: {
        color: COLORS.primary,
        fontSize: TYPOGRAPHY.fontSize.md,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    thankYouText: {
        color: COLORS.primary,
        fontSize: TYPOGRAPHY.fontSize.lg,
        fontWeight: 'bold',
        marginBottom: SPACING.md,
        textAlign: 'center',
    },
    value: {
        color: COLORS.textDark,
        fontSize: TYPOGRAPHY.fontSize.md,
        fontWeight: 'bold',
    },
});
