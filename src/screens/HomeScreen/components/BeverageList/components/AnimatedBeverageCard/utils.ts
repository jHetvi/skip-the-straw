import { AnimatedBeverageCardProps } from './types';

export const arePropsEqual = (
    prevProps: AnimatedBeverageCardProps,
    nextProps: AnimatedBeverageCardProps
): boolean => {
    const prevBeverage = prevProps.beverage;
    const nextBeverage = nextProps.beverage;

    return (
        prevBeverage.id === nextBeverage.id &&
        prevBeverage.name === nextBeverage.name &&
        prevBeverage.price === nextBeverage.price &&
        prevBeverage.image === nextBeverage.image &&
        prevBeverage.description === nextBeverage.description &&
        prevProps.isGridItem === nextProps.isGridItem &&
        prevProps.delay === nextProps.delay
    );
};
