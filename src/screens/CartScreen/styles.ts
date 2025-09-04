import { StyleSheet } from 'react-native';
import { COLORS, SPACING } from '../../res';

export const styles = StyleSheet.create({
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
  },
  container: {
    backgroundColor: COLORS.background,
    flex: 1,
  },
  content: {
    flex: 1,
  },
  list: {
    flex: 1,
  },
  navigationButton: {
    flex: 0.48,
    height: 48,
    marginHorizontal: SPACING.xs,
  },
});
