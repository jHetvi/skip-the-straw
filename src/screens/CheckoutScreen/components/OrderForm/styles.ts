import { StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY, BORDER_RADIUS, SPACING, SHADOWS } from '../../../../res';

export const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.white,
        borderTopColor: COLORS.border,
        borderTopWidth: 1,
        padding: SPACING.md,
    },
    countryPickerButton: {
        alignItems: 'center',
        backgroundColor: COLORS.cardBackground,
        borderBottomLeftRadius: BORDER_RADIUS.sm,
        borderTopLeftRadius: BORDER_RADIUS.sm,
        justifyContent: 'center',
        paddingHorizontal: SPACING.sm,
    },
    dropdownButton: {
        alignItems: 'center',
        height: 24,
        justifyContent: 'center',
        width: 24,
    },
    dropdownIcon: {
        color: COLORS.textDark,
        fontSize: 10,
    },
    emailSuggestion: {
        color: COLORS.primary,
        padding: SPACING.sm,
    },
    errorInput: {
        borderColor: COLORS.error,
    },
    errorText: {
        color: COLORS.error,
        fontSize: TYPOGRAPHY.fontSize.sm,
        marginBottom: 0,
        marginTop: SPACING.xs,
    },
    fieldContainer: {
        marginBottom: SPACING.xl,
    },
    fieldLabel: {
        color: COLORS.textDark,
        fontSize: TYPOGRAPHY.fontSize.sm,
        fontWeight: '600',
        marginBottom: SPACING.xs,
    },

    input: {
        backgroundColor: COLORS.cardBackground,
        borderColor: COLORS.border,
        borderRadius: BORDER_RADIUS.sm,
        borderWidth: 1,
        fontSize: TYPOGRAPHY.fontSize.md,
        height: 50,
        marginBottom: 0,
        padding: SPACING.md,
        ...SHADOWS.small,
    },
    optionalText: {
        color: COLORS.textMedium,
        fontSize: TYPOGRAPHY.fontSize.sm,
        fontWeight: '400',
    },
    phoneInput: {
        backgroundColor: COLORS.cardBackground,
        borderColor: COLORS.border,
        borderRadius: BORDER_RADIUS.sm,
        borderWidth: 1,
        height: 50,
        overflow: 'hidden',
        width: '100%',
        ...SHADOWS.small,
    },
    phoneInputContainer: {
        marginBottom: 0,
        width: '100%',
    },
    phoneInputText: {
        color: COLORS.textDark,
        fontSize: TYPOGRAPHY.fontSize.md,
    },

    phoneTextContainer: {
        backgroundColor: COLORS.cardBackground,
        borderBottomRightRadius: BORDER_RADIUS.sm,
        borderRadius: 0,
        borderTopRightRadius: BORDER_RADIUS.sm,
        paddingVertical: 0,
    },
    placeOrderButton: {
        alignItems: 'center',
        backgroundColor: COLORS.primary,
        borderRadius: BORDER_RADIUS.sm,
        marginBottom: SPACING.sm,
        padding: SPACING.md,
        ...SHADOWS.medium,
    },
    placeOrderButtonDisabled: {
        backgroundColor: COLORS.textLight,
    },
    placeOrderButtonText: {
        color: COLORS.white,
        fontSize: TYPOGRAPHY.fontSize.md,
        fontWeight: '700',
    },
    sectionTitle: {
        color: COLORS.textDark,
        fontSize: TYPOGRAPHY.fontSize.md,
        fontWeight: '700',
        marginBottom: SPACING.md,
    },

    summaryContainer: {
        alignItems: 'center',
        borderTopColor: COLORS.border,
        borderTopWidth: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: SPACING.md,
        paddingTop: SPACING.md,
    },

    totalLabel: {
        color: COLORS.textDark,
        fontSize: TYPOGRAPHY.fontSize.md,
        fontWeight: '700',
    },
    totalPrice: {
        color: COLORS.primary,
        fontSize: TYPOGRAPHY.fontSize.lg,
        fontWeight: '700',
    },
    validationMessageContainer: {
        backgroundColor: COLORS.placeholder,
        borderColor: COLORS.error,
        borderRadius: BORDER_RADIUS.sm,
        borderWidth: 1,
        marginTop: SPACING.md,
        padding: SPACING.md,
        ...SHADOWS.small,
    },
    validationMessageText: {
        color: COLORS.error,
        fontSize: TYPOGRAPHY.fontSize.sm,
        fontWeight: '600',
        textAlign: 'center',
    },
    zeroOpacity: {
        opacity: 0,
    },
});
