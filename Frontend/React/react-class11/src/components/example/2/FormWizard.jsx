import React from 'react'
import FormField from './FormField'
import { useState, useEffect, useReducer } from 'react'
import { FORM_ACTIONS, initialFormState } from '../../../data/example/2/forms'

function formReducer(state, action) {
  switch(action.type) {
    case FORM_ACTIONS.NEXT_STEP:
      return {
        ...state,
        currentStep: state.currentStep + 1
      };
    
    case FORM_ACTIONS.PREVIOUS_STEP:
      return {
        ...state,
        currentStep: state.currentStep - 1
      };
    
    case FORM_ACTIONS.UPDATE_FIELD:
      return {
        ...state,
        data: {
          ...state.data,
          [action.payload.field]: action.payload.value
        },
        errors: {...state.errors, [action.payload.field]: null}
      };
    
    case FORM_ACTIONS.RESET_FORM:
      return initialFormState;
    
    case FORM_ACTIONS.SUBMIT_FORM:
      return {
        ...state,
        isSubmitting: action.payload
      };
    
    case FORM_ACTIONS.SET_ERRORS:
      return {
        ...state,
        errors: action.payload
      };
    
    default:
        return state;
  }
}

export default function FormWizard() {
  const [state, dispatch] = useReducer(formReducer, initialFormState);

  const validateStep = (step) => {
    const errors = {};
    const {data} = state;

    if (state.currentStep === 1) {
        if (!data.firstName || data.firstName.trim() === '') {
            errors.firstName = 'First name is required';
        }

        if (!data.lastName || data.lastName.trim() === '') {
            errors.lastName = 'Last name is required';
        } 

        if (!data.email || data.email.trim() === '') {
            errors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(data.email)) {
            errors.email = 'Email is invalid';
        }

        if (!data.phone || data.phone.trim() === '') {
            errors.phone = 'Phone number is required';
        } 
    }

    if (state.currentStep === 2) {
        if (!data.address || data.address.trim() === '') {
            errors.address = 'Address is required';
        }

        if (!data.city || data.city.trim() === '') {
            errors.city = 'City is required';
        }

        if (!data.state || data.state.trim() === '') {
            errors.state = 'State is required';
        }

        if (!data.postalCode || data.postalCode.trim() === '') {
            errors.postalCode = 'Postal code is required';
        }
    }

    if (state.currentStep === 3) {
        if (!data.cardNumber || data.cardNumber.trim() === '') {
            errors.cardNumber = 'Card number is required';
        }

        if (!data.expiryDate || data.expiryDate.trim() === '') {
            errors.expiryDate = 'Expiry date is required';
        }

        if (!data.cvv || data.cvv.trim() === '') {
            errors.cvv = 'CVV is required';
        }

        if (!data.cardHolderName || data.cardHolderName.trim() === '') {
            errors.cardHolderName = 'Card holder name is required';
        }
    } 

    return errors;
  };

  const handleNext = () => {
    const errors = validateStep(state.currentStep);

    if (Object.keys(errors).length > 0) {
        dispatch({ type: FORM_ACTIONS.SET_ERRORS, payload: errors });
        return;
    } else {
        dispatch({ type: FORM_ACTIONS.NEXT_STEP });
    }
  };

  const handlePrevious = () => {
    dispatch({ type: FORM_ACTIONS.PREVIOUS_STEP });
  };

  const handleSubmit = async () => {
    const errors = validateStep(3);

    if (Object.keys(errors).length > 0) {
        dispatch({ type: FORM_ACTIONS.SET_ERRORS, payload: errors });
        return;
    } else {
        dispatch({ type: FORM_ACTIONS.SUBMIT_FORM, payload: true });

        await new Promise((resolve) => setTimeout(resolve, 2000));

        alert('Form submitted successfully!');
        dispatch({ type: FORM_ACTIONS.SUBMIT_FORM, payload: false });
        dispatch({ type: FORM_ACTIONS.RESET_FORM });
        return;
    }
  };

  const updateField = (field, value) => {
    dispatch({
        type: FORM_ACTIONS.UPDATE_FIELD,
        payload: { field, value }
    });
  };

  const renderStep = () => {
    const { currentStep, data, errors } = state;

    switch(currentStep) {
        case 1:
            return (
                <div className='space-y-4'>
                    <FormField
                        label="First Name"
                        name="firstName"
                        value={data.firstName}
                        placeholder='Enter your first name'
                        onChange={(e) => updateField('firstName', e.target.value)}
                    />
                    {errors.firstName && <p className='text-red-500 text-sm'>{errors.firstName}</p>}

                    <FormField
                        label="Last Name"
                        name="lastName"
                        value={data.lastName}
                        placeholder='Enter your last name'
                        onChange={(e) => updateField('lastName', e.target.value)}
                    />
                    {errors.lastName && <p className='text-red-500 text-sm'>{errors.lastName}</p>}

                    <FormField
                        label="Email"
                        type="email"
                        name="email"
                        value={data.email}
                        placeholder='Enter your email'  
                        onChange={(e) => updateField('email', e.target.value)}
                    />
                    {errors.email && <p className='text-red-500 text-sm'>{errors.email}</p>}

                    <FormField
                        label="Phone Number"
                        type="tel"
                        name="phone"
                        value={data.phone}
                        placeholder='Enter your phone number'
                        onChange={(e) => updateField('phone', e.target.value)}
                    />
                    {errors.phone && <p className='text-red-500 text-sm'>{errors.phone}</p>}
                </div>
            );

        case 2:
            return (
                <div className='space-y-4'>
                    <FormField
                        label="Address"
                        name="address"
                        value={data.address}
                        placeholder='Enter your address'
                        onChange={(e) => updateField('address', e.target.value)}
                    />
                    {errors.address && <p className='text-red-500 text-sm'>{errors.address}</p>}

                    <FormField
                        label="City"
                        name="city"
                        value={data.city}
                        placeholder='Enter your city'
                        onChange={(e) => updateField('city', e.target.value)}
                    />
                    {errors.city && <p className='text-red-500 text-sm'>{errors.city}</p>}

                    <FormField
                        label="State"
                        name="state"
                        value={data.state}
                        placeholder='Enter your state'
                        onChange={(e) => updateField('state', e.target.value)}
                    />
                    {errors.state && <p className='text-red-500 text-sm'>{errors.state}</p>}

                    <FormField
                        label="Postal Code"
                        name="postalCode"
                        value={data.postalCode}
                        placeholder='Enter your postal code'
                        onChange={(e) => updateField('postalCode', e.target.value)}
                    />
                    {errors.postalCode && <p className='text-red-500 text-sm'>{errors.postalCode}</p>}
                </div>
            );

        case 3:
            return (
                <div className='space-y-4'>
                    <FormField
                        label="Card Number"
                        name="cardNumber"
                        value={data.cardNumber}
                        placeholder='Enter your card number'
                        onChange={(e) => updateField('cardNumber', e.target.value)}
                    />
                    {errors.cardNumber && <p className='text-red-500 text-sm'>{errors.cardNumber}</p>}

                    <FormField
                        label="Expiry Date"
                        name="expiryDate"
                        value={data.expiryDate}
                        placeholder='MM/YY'
                        onChange={(e) => updateField('expiryDate', e.target.value)}
                    />
                    {errors.expiryDate && <p className='text-red-500 text-sm'>{errors.expiryDate}</p>}

                    <FormField
                        label="CVV"
                        name="cvv"
                        value={data.cvv}
                        placeholder='Enter CVV'
                        onChange={(e) => updateField('cvv', e.target.value)}
                    />
                    {errors.cvv && <p className='text-red-500 text-sm'>{errors.cvv}</p>}

                    <FormField
                        label="Card Holder Name"
                        name="cardHolderName"
                        value={data.cardHolderName}
                        placeholder='Enter card holder name'
                        onChange={(e) => updateField('cardHolderName', e.target.value)}
                    />
                    {errors.cardHolderName && <p className='text-red-500 text-sm'>{errors.cardHolderName}</p>}
                </div>
            );
        
        default:
            return <div>Unknown Step</div>;
    }
  };

  return (
    <div className='w-full flex flex-col space-y-2.5 border border-black rounded-[4.5px] p-5'>
        <h2 className='font-bold text-[20px]'>Form Wizard</h2>

        <div className='flex flex-col space-y-2.5'>
            <div className='flex flex-row space-x-2.5 items-center'>
              <p><b>Progress:</b></p>
              <div className='w-full bg-gray-200 rounded-full h-2.5'>
                <div 
                  className='bg-blue-600 h-2.5 rounded-full transition-all duration-300' 
                  style={{width: `${(state.currentStep / state.totalSteps) * 100}%`}}
                ></div>
              </div>
            </div>

            <p>Step {state.currentStep} of {state.totalSteps}</p>
        </div>

        {renderStep()}

        <div className='flex space-x-2.5 pt-4'>
            {state.currentStep > 1 && (
                <button 
                    className='bg-gray-500 text-white px-[15px] py-2 rounded hover:bg-gray-600'
                    onClick={handlePrevious}
                >
                    Previous
                </button>
            )}

            {state.currentStep < state.totalSteps && (
                <button 
                    className='bg-blue-500 text-white px-[15px] py-2 rounded hover:bg-blue-600'
                    onClick={handleNext}
                >
                    Next
                </button>
            )}

            {state.currentStep === state.totalSteps && (
                <button 
                    className='bg-green-500 text-white px-[15px] py-2 rounded hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed'
                    onClick={handleSubmit}
                    disabled={state.isSubmitting}
                >
                    {state.isSubmitting ? 'Submitting...' : 'Submit'}
                </button>
            )}
        </div>
    </div>
  )
}
