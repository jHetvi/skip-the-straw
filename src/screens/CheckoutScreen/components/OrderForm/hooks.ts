import { useState, useCallback, useEffect } from 'react';
import { ValidationErrors } from './types';
import { EMAIL_REGEX, ERROR_MESSAGES, EMAIL_DOMAINS } from './constants';

export const useFormValidation = (
    customerName: string,
    phoneNumber: string,
    email: string
) => {
    const [errors, setErrors] = useState<ValidationErrors>({});
    const [isDirty, setIsDirty] = useState({
        name: false,
        phoneNumber: false,
        email: false,
    });
    const [emailSuggestion, setEmailSuggestion] = useState<string | null>(null);

    const validateName = useCallback((name: string): string | undefined => {
        if (!name.trim()) {
            return ERROR_MESSAGES.REQUIRED_FIELD;
        }
        return undefined;
    }, []);

    const validatePhoneNumber = useCallback((phone: string): string | undefined => {
        if (!phone.trim()) {
            return ERROR_MESSAGES.REQUIRED_FIELD;
        }

        const digitsOnly = phone.replace(/\D/g, '');
        if (digitsOnly.length < 10) {
            return ERROR_MESSAGES.INVALID_PHONE;
        }

        return undefined;
    }, []);

    const validateEmail = useCallback((email: string): string | undefined => {
        if (!email.trim()) {
            return undefined;
        }

        if (!EMAIL_REGEX.test(email)) {
            return ERROR_MESSAGES.INVALID_EMAIL;
        }

        return undefined;
    }, []);

    const getSuggestionForEmail = useCallback((email: string): string | null => {
        if (!email || email.includes('@') || email.length < 3) {
            return null;
        }

        return `${email}@${EMAIL_DOMAINS[0]}`;
    }, []);

    const validateAll = useCallback(() => {
        setIsDirty({
            name: true,
            phoneNumber: true,
            email: email.trim() !== ''
        });

        const newErrors: ValidationErrors = {};

        const nameError = validateName(customerName);
        if (nameError) newErrors.name = nameError;

        const phoneError = validatePhoneNumber(phoneNumber);
        if (phoneError) newErrors.phoneNumber = phoneError;

        const emailError = validateEmail(email);
        if (emailError) newErrors.email = emailError;

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }, [customerName, phoneNumber, email, validateName, validatePhoneNumber, validateEmail]);

    const handleBlur = useCallback((field: keyof typeof isDirty) => {
        setIsDirty(prev => ({ ...prev, [field]: true }));

        let fieldError: string | undefined;

        switch (field) {
            case 'name':
                fieldError = validateName(customerName);
                break;
            case 'phoneNumber':
                fieldError = validatePhoneNumber(phoneNumber);
                break;
            case 'email':
                fieldError = validateEmail(email);
                break;
        }

        setErrors(prev => ({
            ...prev,
            [field]: fieldError
        }));
    }, [customerName, phoneNumber, email, validateName, validatePhoneNumber, validateEmail]);

    useEffect(() => {
        const suggestion = getSuggestionForEmail(email);
        setEmailSuggestion(suggestion);
    }, [email, getSuggestionForEmail]);

    const checkFormValidity = useCallback(() => {
        const isNameValid = customerName.trim() !== '' && !errors.name;
        const isPhoneValid = phoneNumber.trim() !== '' && phoneNumber.length >= 10 && !errors.phoneNumber;

        const isEmailValid = !email.trim() || (email.trim() !== '' && !errors.email);

        return isNameValid && isPhoneValid && isEmailValid;
    }, [customerName, phoneNumber, email, errors]);

    return {
        errors,
        isDirty,
        emailSuggestion,
        validateAll,
        handleBlur,
        isValid: checkFormValidity()
    };
};
