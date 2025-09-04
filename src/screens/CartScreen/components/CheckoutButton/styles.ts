import { StyleSheet } from 'react-native';
import { COLORS, SPACING, FONT_SIZE, BORDER_RADIUS } from '../../../../res';
import { FEEDBACK } from '../../../../res/colors/palette';

export const styles = StyleSheet.create({
    button: {
        alignItems: 'center',
        backgroundColor: FEEDBACK.success,
        borderRadius: BORDER_RADIUS.md,
        flexDirection: 'row',
        height: 48,
        justifyContent: 'center',
        paddingHorizontal: SPACING.md,
        width: '100%',
    },
    buttonText: {
        color: COLORS.white,
        fontSize: FONT_SIZE.md,
        fontWeight: '600',
        marginLeft: SPACING.xs,
        textAlign: 'center',
    },
    container: {
        marginHorizontal: SPACING.xs,
        width: '100%',
    },
});
