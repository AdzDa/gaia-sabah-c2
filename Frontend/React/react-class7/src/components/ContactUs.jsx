import React from 'react'
import FormField from './FormField'
import { useState } from 'react'

export default function ContactUs() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
        subscribe: false
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });

        // Clear errors when user starts typing
        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: ''
            });
        }
    };

    const [errors, setErrors] = useState({});
    // Validate form input(except message) (1st method)
    const validateInput = () => {
            const newErrors = {};

            if (!formData.name) 
                newErrors.name = 'Name is required';

            if (!formData.email) {
                newErrors.email = 'Email is required';
            } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
                newErrors.email = 'Email is invalid';
            }

            return newErrors;
    };

  return (
    <div className='w-full border border-black rounded-[4.5px] p-[20px] flex flex-col space-y-[20px]'>
        <h2>Contact Us</h2>

        <div className='flex flex-col space-y-[10px]'>
            <div className='flex flex-col space-y-[2px]'>
                <FormField
                    label="Name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className=""
                />

                {errors.name && <p className='text-red-500 text-sm text-left'>{errors.name}</p>}
            </div>

            <div className='flex flex-col space-y-[2px]'>
                <FormField
                    label="Email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
                    className=""
                />

                {errors.email && <p className='text-red-500 text-sm text-left'>{errors.email}</p>}
            </div>

            <div className='flex flex-col space-y-[2px]'>
                <FormField
                    label="Message"
                    type="text"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Enter your message"
                    className=""
                />
                {/* Message error - 2nd method*/}
                {(!formData.message) && 
                    <p className='text-red-500 text-sm text-left'>Message is required!</p>
                }
                {(formData.message.length < 10) && 
                    <p className='text-red-500 text-sm text-left'>Message must be at least 10 characters long!</p>
                }
            </div>
        </div>

        <div className='w-full flex flex-col space-y-[10px]'>
            <div className='flex flex-row space-x-[10px] align-center items-center '>
                <input 
                    type="checkbox" 
                    value={formData.subscribe}
                    className='flex w-[15px] h-[15px]'
                />

                <p>Subscribe to newsletter</p>
            </div>

            <button
                type='submit'
                disabled={isSubmitting}
                onClick={async(e) => {
                    e.preventDefault();

                    // Error handling
                    const validationErrors = validateInput();
                    if (Object.keys(validationErrors).length > 0) {
                        setErrors(validationErrors);
                        return;
                    }

                    try{
                        if (!formData.name || !formData.email || !formData.message) {
                            alert('Please fill in all required fields.');
                            return;
                        } else {
                            setIsSubmitting(true);
                            setTimeout(() => {
                                setIsSubmitting(false);
                                alert('Form submitted successfully!');
                            }, 500);

                            console.log('Form Data:', formData);
                            setFormData({
                                name: '',
                                email: '',
                                message: '',
                                subscribe: false
                            });
                        }
                    } catch (error) {
                        console.error('Submission error:', error);
                    } finally {
                        setIsSubmitting(false);
                    }
            }}
        >
            {isSubmitting ? 'Submitting...' : 'Submit'}
        </button>

            {/* {((formData.name || formData.email || formData.message) && (isSubmitting === true)) && 
                <p className='text-red-500 text-sm'>Please fill in all required fields!</p>
            } */}
        </div>
    </div>
  )
}
