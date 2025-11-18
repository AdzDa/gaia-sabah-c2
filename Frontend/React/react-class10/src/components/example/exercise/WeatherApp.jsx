import React from 'react'
import { useState, useEffect } from 'react'

export default function WeatherApp() {
    const [weatherData, setWeatherData] = useState(null);

    const BASE_API_URL = 'http://api.weatherstack.com/current?access_key=';
    const API_KEY = 'b2a6e8d206c54f9a125aeedcdc85bda0';
    const location = 'Kuala Lumpur';

    useEffect(() => {
        const fetchWeatherData = async () => {
            const response = await fetch(`${BASE_API_URL}${API_KEY}&query=${location}`);
            const data = await response.json();
            setWeatherData(data);
        };

        fetchWeatherData();
    }, []);

    return (
        <div className='flex flex-col space-y-[10px] p-[20px] border border-black rounded-[4.5px]'>
            <h2 className='font-bold text-[20px]'>Weather Forecast</h2>
            {weatherData ? (
                <div>
                    <h3>{weatherData.location.name}</h3>
                    <p>Temperature: {weatherData.current.temperature}°C</p>
                    <p>Humidity: {weatherData.current.humidity}%</p>
                    <p>Wind Speed: {weatherData.current.wind_speed} kph</p>
                    {/* <p>Condition: {weatherData.current.condition.text}</p> */}
                </div>
            ) : (
                <p>Loading...</p>
            )}
        </div>
    )
}

// tHTNd3Qwi5!WefB