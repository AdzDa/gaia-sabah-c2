import React from 'react'
import { useState, useEffect } from 'react'

export default function RealTimeClock() {
    const [time, setTime] = useState(new Date());
    const [isRunning, setIsRunning] = useState(true);
    const [format24Hr, setFormat24Hr] = useState(false);

    useEffect(() => {
        let interval;

        if (isRunning) {
            interval = setInterval(() => {
                setTime(new Date());
            }, 1000);
        }

        // Cleanup function
        return () => {
            if (interval){
                clearInterval(interval);
            }
        };
    }, [isRunning]); //Re-run effect when isRunning changes

    // Update document title with current time
    useEffect(() => {
        document.title = `Clock - ${formatTime(time)}`;

        // Cleanup function to reset title on unmount
        return () => {
            document.title = 'React App';
        };
    })

    const formatTime = (date) => {
        const options = {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: !format24Hr
        };

        return date.toLocaleTimeString('en-US', options);
    };

    const formatDate = (date) => {
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            weekday: 'long'
        };

        return date.toLocaleDateString('en-US', options);
    };

    return (
        <div className='flex flex-col space-y-[10px] border border-black rounded-[4.5px] p-[20px]'>
            <h2 className='text-[20px] font-bold'>Real-Time Clock</h2>
            
            <div className='flex flex-col space-y-[10px] border border-black rounded-[4.5px] p-[10px]'>
                <p><b>Date: </b>{formatDate(time)}</p>
                <p><b>Time: </b>{formatTime(time)}</p>
            </div>
 
            <div className='flex flex-row space-x-[10px]'>
                <input
                    type="checkbox"
                    id="format24Hr"
                    checked={format24Hr}
                    onChange={() => setFormat24Hr(!format24Hr)}
                />
                <label htmlFor="format24Hr">24-Hour Format</label>
            </div>

            <button
                onClick={() => setIsRunning(!isRunning)}
            >
                {isRunning ? 'Pause' : 'Resume'}
            </button>

            <p><b>Status: Clock is </b>{isRunning ? 'Running' : 'Paused'}</p>
        </div>
  )
}
