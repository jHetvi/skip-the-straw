import { StyleSheet } from 'react-native';
import { COLORS, BORDER_RADIUS, SPACING } from '../../res';

export const styles = StyleSheet.create({
    apiTestButton: {
        backgroundColor: COLORS.cardBackground,
        borderRadius: BORDER_RADIUS.sm,
        marginLeft: SPACING.sm,
        padding: SPACING.sm,
    },
    container: {
        backgroundColor: COLORS.background,
        flex: 1,
        paddingBottom: SPACING.md,
    },

    listHeaderContainer: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'flex-end',
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
    },

    viewToggleButton: {
        backgroundColor: COLORS.cardBackground,
        borderRadius: BORDER_RADIUS.sm,
        padding: SPACING.sm,
    },

});
