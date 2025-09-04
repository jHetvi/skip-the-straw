import { StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY, BORDER_RADIUS, SPACING } from '../../../../res';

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
    primaryButton: {
        backgroundColor: COLORS.primary,
    },
    primaryButtonText: {
        color: COLORS.white,
        fontSize: TYPOGRAPHY.fontSize.md,
        fontWeight: 'bold',
    },
});
