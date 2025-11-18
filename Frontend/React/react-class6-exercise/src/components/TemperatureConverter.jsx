import React from 'react'
import FormField from './FormField'
import { useState } from 'react'
// import './index.css'

export default function TemperatureConverter() {
    const [celsius, setCelsius] = useState("");
    const [fahrenheit, setFahrenheit] = useState("");

    const [celsiusA, setCelsiusA] = useState("");
    const [fahrenheitA, setFahrenheitA] = useState("");

    const handleCelsiusChange = (e) => {
        const celsiusValue = e.target.value;
        setCelsius(celsiusValue);

        const toFahrenheit = ((celsiusValue * 9/5) + 32).toFixed(2);
        setFahrenheit(toFahrenheit);
    };

    const handleFahrenheitChange = (e) => {
        const fahrenheitValue = e.target.value;
        setFahrenheit(fahrenheitValue);

        const toCelsius = ((fahrenheitValue - 32) * 5/9).toFixed(2);
        setCelsius(toCelsius);
    };

    // Add handlers for the second form section
    const handleCelsiusChangeA = (e) => {
        const celsiusValue = e.target.value;
        setCelsiusA(celsiusValue);
    };

    const handleFahrenheitChangeA = (e) => {
        const fahrenheitValue = e.target.value;
        setFahrenheitA(fahrenheitValue);
    };

    const handleConvert = () => {
        if (celsiusA && !fahrenheitA) {
            const toFahrenheit = ((celsiusA * 9/5) + 32).toFixed(2);
            setFahrenheitA(toFahrenheit);
        } else if (fahrenheitA && !celsiusA) {
            const toCelsius = ((fahrenheitA - 32) * 5/9).toFixed(2);
            setCelsiusA(toCelsius);
        }
    };


  return (
    <div className='border border-black rounded-[4.5px] p-[20px] w-full flex flex-col space-y-[20px]'>
        <h1 className='text-center'>Temperature Converter</h1>

        <div className='flex flex-row space-x-[20px] justify-center w-full'>
            <div className='border border-black rounded-[4.5px] p-[10px] flex flex-col space-y-[20px] w-full'>
                <FormField
                    label="Temperature (Celsius):"
                    type="number"
                    name="celsius"
                    value={celsius}
                    onChange={handleCelsiusChange}
                    placeholder="Enter temperature in Celsius"
                />

                <FormField
                    label="Temperature (Fahrenheit):"
                    type="number"
                    name="fahrenheit"
                    value={fahrenheit}
                    onChange={handleFahrenheitChange}
                    placeholder="Enter temperature in Fahrenheit"
                />
            </div>

            <div className='border border-black rounded-[4.5px] p-[10px] flex flex-col space-y-[20px] w-full'>
                <FormField
                    label="Temperature (Celsius):"
                    type="number"
                    name="celsius"
                    value={celsiusA}
                    onChange={handleCelsiusChangeA}
                    onClick={() => { setFahrenheitA(""); }}
                    placeholder="Enter temperature in Celsius"
                />

                <FormField
                    label="Temperature (Fahrenheit):"
                    type="number"
                    name="fahrenheit"
                    value={fahrenheitA}
                    onChange={handleFahrenheitChangeA}
                    placeholder="Enter temperature in Fahrenheit"
                    onClick={() => { setCelsiusA(""); }}
                />

                <div className='flex flex-row space-x-[10px] w-full'>
                    <button 
                        className='button-secondary'
                        onClick={() => 
                            { setCelsiusA(""); setFahrenheitA(""); }
                        }
                    >
                        Reset
                    </button>
                    <button onClick={handleConvert}>Convert</button>
                </div>
            </div>
        </div>
    </div>
  )
}
