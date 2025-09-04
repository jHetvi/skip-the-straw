import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Keyboard } from 'react-native';
import PhoneInput from 'react-native-phone-number-input';
import CountryPicker, { Country, CountryCode } from 'react-native-country-picker-modal';
import { styles } from './styles';
import { OrderFormProps } from './types';
import { TEST_IDS, UI_TEXT, DEFAULT_COUNTRY, ERROR_MESSAGES } from './constants';
import { useFormValidation } from './hooks';
import { COLORS } from '../../../../res';

const OrderForm: React.FC<OrderFormProps> = ({
    customerName,
    contactInfo,
    totalAmount,
    isSubmitting,
    onCustomerNameChange,
    onContactInfoChange,
    onSubmit,
    testID = TEST_IDS.ORDER_FORM
}) => {
    const [phoneNumber, setPhoneNumber] = useState(contactInfo?.phoneNumber || '');
    const [email, setEmail] = useState(contactInfo?.email || '');
    const [countryCode, setCountryCode] = useState<CountryCode>(
        (contactInfo?.countryCode as CountryCode) || DEFAULT_COUNTRY.code
    );

    const [countryPickerVisible, setCountryPickerVisible] = useState(false);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const phoneInputRef = useRef<any>(null);
    const emailInputRef = useRef<TextInput>(null);

    const {
        errors,
        isDirty,
        emailSuggestion,
        validateAll,
        handleBlur,
    } = useFormValidation(customerName, phoneNumber, email);

    useEffect(() => {
        if (!contactInfo?.countryCode) {
            setCountryCode(DEFAULT_COUNTRY.code);
        }
    }, [contactInfo?.countryCode]);

    useEffect(() => {
        onContactInfoChange({
            phoneNumber,
            email,
            countryCode
        });
    }, [phoneNumber, email, countryCode, onContactInfoChange]);

    const handleCountrySelect = (country: Country) => {
        setCountryCode(country.cca2 as CountryCode);

        setCountryPickerVisible(false);
    };

    useEffect(() => {
        if (phoneInputRef.current && countryCode) {
            try {
                if (phoneInputRef.current.selectCountry) {
                    phoneInputRef.current.selectCountry(countryCode.toLowerCase());
                }
            } catch (e) {
                console.log('Could not select country', e);
            }
        }
    }, [countryCode]);

    const [showValidationMessage, setShowValidationMessage] = useState(false);
    const [validationErrorMessage, setValidationErrorMessage] = useState(ERROR_MESSAGES.MISSING_DETAILS);

    const handleSubmit = () => {
        Keyboard.dismiss();

        handleBlur('name');
        handleBlur('phoneNumber');
        handleBlur('email');

        if (validateAll()) {
            setShowValidationMessage(false);
            onSubmit();
        } else {
            let errorMessage = ERROR_MESSAGES.MISSING_DETAILS;

            if (!customerName.trim()) {
                errorMessage = ERROR_MESSAGES.MISSING_NAME;
            } else if (!phoneNumber.trim() || phoneNumber.length < 10) {
                errorMessage = ERROR_MESSAGES.MISSING_PHONE;
            } else if (Object.keys(errors).length > 0) {
                errorMessage = ERROR_MESSAGES.FORM_ERRORS;
            }

            setValidationErrorMessage(errorMessage);
            setShowValidationMessage(true);

            setTimeout(() => {
                setShowValidationMessage(false);
            }, 3000);
        }
    };

    const applyEmailSuggestion = () => {
        if (emailSuggestion) {
            setEmail(emailSuggestion);
            onContactInfoChange({
                ...contactInfo,
                email: emailSuggestion
            });
        }
    };

    const formIsComplete = customerName.trim() !== '' && phoneNumber.length >= 10 &&
        (!email.trim() || (email.trim() !== '' && !errors.email));

    return (
        <View
            style={styles.container}
            testID={testID}
        >
            <Text
                style={styles.sectionTitle}
                accessibilityRole="header"
            >
                {UI_TEXT.ORDER_INFORMATION}
            </Text>
            <View style={styles.fieldContainer}>
                <Text style={styles.fieldLabel}>Name</Text>
                <TextInput
                    style={[
                        styles.input,
                        errors.name && isDirty.name ? styles.errorInput : null
                    ]}
                    placeholder={UI_TEXT.NAME_PLACEHOLDER}
                    value={customerName}
                    onChangeText={onCustomerNameChange}
                    onBlur={() => handleBlur('name')}
                    accessibilityLabel="Your Name input field"
                    testID={TEST_IDS.NAME_INPUT}
                    returnKeyType="next"
                    onSubmitEditing={() => {
                        if (phoneInputRef.current) {
                            try {
                                if (phoneInputRef.current.focus) {
                                    phoneInputRef.current.focus();
                                }
                            } catch (e) {
                                console.log('Could not focus phone input');
                            }
                        }
                    }}
                    blurOnSubmit={false}
                />
                {errors.name && isDirty.name && (
                    <Text style={styles.errorText}>{errors.name}</Text>
                )}
            </View>
            <View>
                <Text style={styles.fieldLabel}>Phone Number</Text>
                <View style={styles.phoneInputContainer}>
                    <PhoneInput
                        key={`phone-input-${countryCode}`}
                        ref={phoneInputRef}
                        value={phoneNumber}
                        defaultCode={countryCode}
                        layout="first"
                        onChangeText={(text) => {
                            const digitsOnly = text.replace(/\D/g, '');
                            setPhoneNumber(digitsOnly);
                        }}
                        onChangeFormattedText={(text) => {
                            const digitsOnly = text.replace(/\D/g, '');
                            setPhoneNumber(digitsOnly);
                        }}
                        onChangeCountry={(countryData) => {
                            setCountryCode(countryData.cca2 as CountryCode);
                        }}
                        containerStyle={styles.phoneInput}
                        countryPickerButtonStyle={styles.countryPickerButton}
                        textInputStyle={styles.phoneInputText}
                        textContainerStyle={styles.phoneTextContainer}
                        renderDropdownImage={
                            <TouchableOpacity
                                onPress={() => setCountryPickerVisible(true)}
                                accessibilityLabel="Select country code"
                                testID={TEST_IDS.COUNTRY_PICKER_BUTTON}
                                style={styles.dropdownButton}
                            >
                                <Text style={styles.dropdownIcon}>▼</Text>
                            </TouchableOpacity>
                        }
                        textInputProps={{
                            maxLength: 15,
                            testID: TEST_IDS.PHONE_INPUT,
                            accessibilityLabel: "Phone number input field",
                            onBlur: () => handleBlur('phoneNumber'),
                            returnKeyType: "next",
                            onSubmitEditing: () => emailInputRef.current?.focus(),
                            blurOnSubmit: false,
                            keyboardType: "number-pad",
                        }}
                    />
                    <CountryPicker
                        visible={countryPickerVisible}
                        onClose={() => setCountryPickerVisible(false)}
                        onSelect={handleCountrySelect}
                        withFilter
                        withFlag
                        withCallingCode
                        withAlphaFilter
                        withCallingCodeButton
                        withEmoji
                        countryCode={countryCode}
                        theme={{
                            primaryColor: COLORS.primary,
                            backgroundColor: COLORS.white,
                            onBackgroundTextColor: COLORS.textDark,
                        }}
                        containerButtonStyle={styles.zeroOpacity}
                    />
                </View>
                {errors.phoneNumber && isDirty.phoneNumber && (
                    <Text style={styles.errorText}>{errors.phoneNumber}</Text>
                )}
            </View>

            <View style={styles.fieldContainer}>
                <Text style={styles.fieldLabel}>
                    Email <Text style={styles.optionalText}>{UI_TEXT.OPTIONAL}</Text>
                </Text>
                <TextInput
                    ref={emailInputRef}
                    style={[
                        styles.input,
                        errors.email && isDirty.email ? styles.errorInput : null
                    ]}
                    placeholder={UI_TEXT.EMAIL_PLACEHOLDER}
                    value={email}
                    onChangeText={setEmail}
                    onBlur={() => handleBlur('email')}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    accessibilityLabel="Email input field (optional)"
                    testID={TEST_IDS.EMAIL_INPUT}
                    returnKeyType="done"
                />
                {errors.email && isDirty.email && (
                    <Text style={styles.errorText}>{errors.email}</Text>
                )}
                {emailSuggestion && !email.includes('@') && email.length > 3 && (
                    <TouchableOpacity onPress={applyEmailSuggestion}>
                        <Text style={styles.emailSuggestion}>Did you mean: {emailSuggestion}?</Text>
                    </TouchableOpacity>
                )}
            </View>
            <View
                style={styles.summaryContainer}
                accessibilityLabel="Order summary"
            >
                <Text style={styles.totalLabel}>{UI_TEXT.TOTAL}</Text>
                <Text
                    style={styles.totalPrice}
                    accessibilityLabel={`Total amount: $${totalAmount.toFixed(2)}`}
                    testID={TEST_IDS.TOTAL_AMOUNT}
                >
                    ${totalAmount.toFixed(2)}
                </Text>
            </View>
            <TouchableOpacity
                style={[
                    styles.placeOrderButton,
                    !formIsComplete && !isSubmitting ? styles.placeOrderButtonDisabled : null,
                    isSubmitting && styles.placeOrderButtonDisabled
                ]}
                onPress={handleSubmit}
                disabled={isSubmitting}
                accessibilityLabel={isSubmitting ? "Processing order" : "Place Order button"}
                accessibilityHint="Submit your order"
                testID={TEST_IDS.PLACE_ORDER_BUTTON}
            >
                {isSubmitting ? (
                    <ActivityIndicator color="#FFFFFF" />
                ) : (
                    <Text style={styles.placeOrderButtonText}>
                        {UI_TEXT.PLACE_ORDER}
                    </Text>
                )}
            </TouchableOpacity>
            {showValidationMessage && (
                <View style={styles.validationMessageContainer} testID={TEST_IDS.FORM_ERRORS}>
                    <Text style={styles.validationMessageText}>
                        {validationErrorMessage}
                    </Text>
                </View>
            )}
        </View>
    );
};

export default OrderForm;
