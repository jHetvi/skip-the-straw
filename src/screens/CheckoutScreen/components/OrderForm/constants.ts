export const TEST_IDS = {
  ORDER_FORM: 'orderForm',
  NAME_INPUT: 'nameInput',
  PHONE_INPUT: 'phoneInput',
  EMAIL_INPUT: 'emailInput',
  PLACE_ORDER_BUTTON: 'placeOrderButton',
  TOTAL_AMOUNT: 'totalAmount',
  COUNTRY_PICKER_BUTTON: 'countryPickerButton',
  FORM_ERRORS: 'formErrors',
};

export const UI_TEXT = {
  ORDER_INFORMATION: 'Order Information',
  NAME_PLACEHOLDER: 'Your Name',
  PHONE_PLACEHOLDER: 'Phone Number',
  EMAIL_PLACEHOLDER: 'Email (Optional)',
  PLACE_ORDER: 'Place Order',
  TOTAL: 'Total:',
  OPTIONAL: '(Optional)',
};

export const ERROR_MESSAGES = {
  REQUIRED_FIELD: 'This field is required',
  INVALID_PHONE: 'Please enter a valid phone number',
  INVALID_EMAIL: 'Please enter a valid email address',
  MISSING_DETAILS: 'Please fill in all required fields',
  MISSING_NAME: 'Please enter your name',
  MISSING_PHONE: 'Please enter a valid phone number',
  FORM_ERRORS: 'Please correct the highlighted errors',
};

export const EMAIL_REGEX = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

export const EMAIL_DOMAINS = [
  'gmail.com',
  'yahoo.com',
  'outlook.com',
  'hotmail.com',
  'icloud.com',
];

export const DEFAULT_COUNTRY = {
  code: 'CA' as const,
  callingCode: '1',
};
