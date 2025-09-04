import { StyleSheet } from 'react-native';
import { COLORS } from '../../../../../../res';

export const styles = StyleSheet.create({
    activeBadge: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    activeBadgeText: {
        color: COLORS.white,
        fontWeight: '600',
    },
    badge: {
        backgroundColor: COLORS.white,
        borderColor: COLORS.border,
        borderRadius: 20,
        borderWidth: 1,
        marginRight: 8,
        paddingHorizontal: 16,
        paddingVertical: 8,
    },
    badgeContent: {
        alignItems: 'center',
        flexDirection: 'row',
    },
    badgeText: {
        color: COLORS.textDark,
        fontSize: 14,
        fontWeight: '500',
    },
    priceBadge: {
        minWidth: 80,
    },
    removeButton: {
        marginLeft: 8,
        padding: 2,
    },
});
