const FORM_ACTIONS = {
    NEXT_STEP: 'NEXT_STEP',
    PREVIOUS_STEP: 'PREVIOUS_STEP',
    UPDATE_FIELD: 'UPDATE_FIELD',
    RESET_FORM: 'RESET_FORM',
    SUBMIT_FORM: 'SUBMIT_FORM',
    SET_ERRORS: 'SET_ERRORS'
};

const initialFormState = {
    currentStep: 1,
    totalSteps: 3,
    data: {
        // Step 1: Personal Information
        firstName: '',
        lastName: '',
        email: '',
        phone: '',

        // Step 2: Address Information
        address: '',
        state: '',
        city: '',
        postalCode: '',

        // Step 3: Payment Information
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        cardHolderName: ''
    },
    errors: {},
    isSubmitting: false,
    isComplete: false
};

export { FORM_ACTIONS, initialFormState };  