export const formatCurrency = (amount: number): string => {
    return `$${amount.toFixed(2)}`;
};

export const formatQuantity = (quantity: number): string => {
    return quantity === 1 ? '1 item' : `${quantity} items`;
};

export const formatPercentage = (value: number): string => {
    return `${Math.round(value * 100)}%`;
};
