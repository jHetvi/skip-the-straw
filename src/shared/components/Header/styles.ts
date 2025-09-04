import { StyleSheet } from 'react-native';
import { COLORS, NEUTRAL } from '../../../res';

export const styles = StyleSheet.create({

    badge: {
        alignItems: 'center',
        backgroundColor: COLORS.primary,
        borderRadius: 10,
        height: 20,
        justifyContent: 'center',
        position: 'absolute',
        right: 0,
        top: 0,
        width: 20,
    },

    badgeText: {
        color: COLORS.white,
        fontSize: 12,
        fontWeight: 'bold',
    },

    cartButton: {
        padding: 8,
        position: 'relative',
    },

    cartText: {
        color: COLORS.white,
        fontSize: 22,
    },

    header: {
        alignItems: 'center',
        backgroundColor: COLORS.primary,
        borderBottomColor: NEUTRAL.gray300,
        borderBottomWidth: 1,
        elevation: 2,
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        shadowColor: NEUTRAL.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },

    logo: {
        height: 28,
        marginRight: 8,
        width: 28,
    },

    title: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: '600',
    },

    titleContainer: {
        alignItems: 'center',
        flexDirection: 'row',
    },
});
