import { BeverageListProps } from './types';

export const arePropsEqual = (prevProps: BeverageListProps, nextProps: BeverageListProps): boolean => {
    if (
        prevProps.isGridView !== nextProps.isGridView ||
        prevProps.loading !== nextProps.loading ||
        prevProps.error !== nextProps.error ||
        prevProps.style !== nextProps.style
    ) {
        return false;
    }

    if (prevProps.beverages.length !== nextProps.beverages.length) {
        return false;
    }

    const itemsToCheck = Math.min(prevProps.beverages.length, 20);
    for (let i = 0; i < itemsToCheck; i++) {
        if (prevProps.beverages[i] !== nextProps.beverages[i]) {
            return false;
        }
    }

    if (prevProps.beverages.length > 20 && prevProps.beverages !== nextProps.beverages) {
        return false;
    }

    return true;
};