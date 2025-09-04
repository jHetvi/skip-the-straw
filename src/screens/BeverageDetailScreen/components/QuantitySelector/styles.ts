import { StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY, BORDER_RADIUS, SPACING } from '../../../../res';

export const styles = StyleSheet.create({
    quantityButton: {
        alignItems: 'center',
        backgroundColor: COLORS.primary,
        borderRadius: BORDER_RADIUS.round,
        height: 40,
        justifyContent: 'center',
        width: 40,
    },
    quantityButtonText: {
        color: COLORS.white,
        fontSize: TYPOGRAPHY.fontSize.lg,
        fontWeight: 'bold',
    },
    quantityContainer: {
        alignItems: 'center',
        flexDirection: 'row',
        marginBottom: SPACING.xl,
    },
    quantityText: {
        fontSize: TYPOGRAPHY.fontSize.lg,
        fontWeight: 'bold',
        marginHorizontal: SPACING.lg,
        minWidth: 30,
        textAlign: 'center',
    },
});
