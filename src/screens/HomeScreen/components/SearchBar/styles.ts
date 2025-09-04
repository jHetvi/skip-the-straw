import { StyleSheet } from 'react-native';
import { COLORS, TRANSPARENT } from '../../../../res';

export const styles = StyleSheet.create({
    backdrop: {
        backgroundColor: TRANSPARENT.black50,
        bottom: 0,
        left: 0,
        position: 'absolute',
        right: 0,
        top: 0,
        zIndex: 999,
    },
    clearButton: {
        padding: 4,
    },
    closeButton: {
        marginLeft: 8,
        padding: 4,
    },
    container: {
        backgroundColor: COLORS.background,
        paddingHorizontal: 16,
        paddingVertical: 8,
        position: 'relative',
        zIndex: 1000,
    },
    lastSuggestionItem: {
        borderBottomWidth: 0,
    },
    searchContainer: {
        backgroundColor: COLORS.white,
        borderRadius: 20,
        elevation: 3,
        height: 40,
        overflow: 'hidden',
        shadowColor: COLORS.textDark,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
    },
    searchIconButton: {
        alignItems: 'center',
        backgroundColor: COLORS.white,
        borderRadius: 20,
        height: 40,
        justifyContent: 'center',
        width: 40,
    },
    searchInput: {
        color: COLORS.textDark,
        flex: 1,
        fontSize: 16,
        height: '100%',
        paddingRight: 8,
    },
    searchInputContainer: {
        alignItems: 'center',
        flexDirection: 'row',
        height: '100%',
        paddingHorizontal: 16,
    },
    searchRow: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    suggestionContent: {
        alignItems: 'center',
        flexDirection: 'row',
    },
    suggestionIcon: {
        marginRight: 12,
    },
    suggestionItem: {
        borderBottomColor: COLORS.border,
        borderBottomWidth: 1,
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    suggestionText: {
        color: COLORS.textDark,
        flex: 1,
        fontSize: 16,
    },
    suggestionsContainer: {
        backgroundColor: COLORS.white,
        borderRadius: 12,
        elevation: 10,
        left: 16,
        maxHeight: 200,
        position: 'absolute',
        right: 72,
        shadowColor: COLORS.textDark,
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        top: 56,
        zIndex: 1001,
    },
    suggestionsList: {
        maxHeight: 200,
    },
    viewToggleButton: {
        alignItems: 'center',
        backgroundColor: COLORS.white,
        borderRadius: 20,
        elevation: 3,
        height: 40,
        justifyContent: 'center',
        shadowColor: COLORS.textDark,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        width: 40,
    },
});
