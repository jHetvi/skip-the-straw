export interface OrderFormProps {
    customerName: string;
    contactInfo: {
        phoneNumber: string;
        email?: string;
        countryCode: string;
    };
    totalAmount: number;
    isSubmitting: boolean;
    onCustomerNameChange: (name: string) => void;
    onContactInfoChange: (info: {
        phoneNumber?: string;
        email?: string;
        countryCode?: string;
    }) => void;
    onSubmit: () => void;
    testID?: string;
}

export interface ValidationErrors {
    name?: string;
    phoneNumber?: string;
    email?: string;
}

export interface PhoneInputRef {
    focus: () => void;
    selectCountry: (countryCode: string) => void;
}

export interface CountryType {
    cca2: string;
    currency: string[];
    callingCode: string[];
    region: string;
    name: string;
}
