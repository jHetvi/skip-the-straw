import { StyleSheet } from 'react-native';
import { COLORS, SPACING } from '../../res';

export const styles = StyleSheet.create({
    animationContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: SPACING.xl,
    },
    container: {
        alignItems: 'center',
        backgroundColor: COLORS.primary,
        flex: 1,
        justifyContent: 'center',
    },
});
