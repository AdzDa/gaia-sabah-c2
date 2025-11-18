import React from 'react'
import { useState } from 'react'

export default function InteractiveButton() {
    const [isHovered, setIsHovered] = useState(false);
    const [isPressed, setIsPressed] = useState(false);
    const [clickCount, setClickCount] = useState(0);

    const handleClick = () => {
        setClickCount(clickCount + 1);
    };

    const handleMouseEnter = () => {
        setIsHovered(true);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        setIsPressed(false);
    };

    const handleMouseDown = () => {
        setIsPressed(true);
    };

    const handleMouseUp = () => {
        setIsPressed(false);
    };

    const handleMouseMove = () => {
    };

    const handleMouseOver = () => {
    };          
    
    const handleReset = () => {
        setClickCount(0);
    };

    const buttonStyles = {
        color: 'white',
        backgroundColor: isPressed ? '#706D6D' : isHovered ? '#262525' : 'black',
        padding: '10px 20px',
        border: 'none',
        borderRadius: '4.5px',
        cursor: 'pointer',
    };

  return (
    <div className='w-full flex flex-col space-y-[10px] p-[10px] border border-black rounded-[4.5px]'>
        <h2>Interactive Button</h2>
        <button
            style={buttonStyles}
            onClick={handleClick}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
            onMouseOver={handleMouseOver}
        >
            Button
        </button>

        <p>Status: {isPressed ? 'Pressed' : isHovered ? 'Hovered' : 'Normal'}</p>
        <div className='w-full flex flex-row space-x-[10px] justify-center items-center'>
            <p className='w-full'>Click Count(s): {clickCount}</p>

            <button
                className='w-full'
                onClick={handleReset}
            >
                Reset
            </button>
        </div>
    </div>
  )
}
