import { StyleSheet } from 'react-native';
import { COLORS, NEUTRAL } from '../../../../res';

export const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.white,
        borderBottomColor: NEUTRAL.gray200,
        borderBottomWidth: 1,
        marginBottom: 8,
        padding: 16,
    },
    controls: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 8,
    },
    details: {
        marginBottom: 8,
    },
    name: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    price: {
        color: COLORS.textMedium,
        fontSize: 14,
        marginTop: 4,
    },
    quantity: {
        fontSize: 16,
        fontWeight: '500',
        marginHorizontal: 12,
        minWidth: 20,
        textAlign: 'center',
    },
    quantityButton: {
        alignItems: 'center',
        backgroundColor: NEUTRAL.gray200,
        borderRadius: 4,
        height: 28,
        justifyContent: 'center',
        width: 28,
    },
    quantityButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    quantityControls: {
        alignItems: 'center',
        flexDirection: 'row',
    },
    removeButton: {
        borderColor: COLORS.error,
        borderRadius: 4,
        borderWidth: 1,
        marginLeft: 16,
        paddingHorizontal: 8,
        paddingVertical: 4,
    },
    removeButtonText: {
        color: COLORS.error,
        fontSize: 12,
    },
    size: {
        color: COLORS.textLight,
        fontSize: 14,
        marginTop: 2,
    },
    totalPrice: {
        color: COLORS.primary,
        fontSize: 16,
        fontWeight: '600',
        marginTop: 8,
        textAlign: 'right',
    },
});
