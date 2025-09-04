export const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export const isValidPhoneNumber = (phoneNumber: string): boolean => {
    const phoneRegex = /^\d{10}$/;
    return phoneRegex.test(phoneNumber);
};

export const isEmptyString = (str?: string): boolean => {
    return !str || str.trim().length === 0;
};

export const isValidCreditCard = (cardNumber: string): boolean => {
    const sanitizedNumber = cardNumber.replace(/[\s-]/g, '');
    const cardRegex = /^\d{13,19}$/;
    return cardRegex.test(sanitizedNumber);
};

export const isValidationError = (obj: Record<string, unknown>): boolean => {
    return Object.values(obj).some(value => Boolean(value));
};
