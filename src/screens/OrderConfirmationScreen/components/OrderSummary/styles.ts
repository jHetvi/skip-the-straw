import { StyleSheet } from 'react-native';
import { COLORS, NEUTRAL } from '../../../../res';

export const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.white,
        borderColor: NEUTRAL.gray300,
        borderRadius: 8,
        borderWidth: 1,
        marginBottom: 16,
        marginHorizontal: 16,
        padding: 16,
    },
    item: {
        color: COLORS.textDark,
        fontSize: 14,
        marginBottom: 4,
    },
    title: {
        color: COLORS.primary,
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 12,
    },
    total: {
        borderTopColor: NEUTRAL.gray300,
        borderTopWidth: 1,
        color: COLORS.primary,
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 8,
        paddingTop: 8,
    },
});
