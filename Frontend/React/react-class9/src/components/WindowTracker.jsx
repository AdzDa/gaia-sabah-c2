import React from 'react'
import { useState, useEffect } from 'react'

export default function WindowTracker() {
    const [windowSize, setWindowSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight
    });

    const [scrollPosition, setScrollPosition] = useState({
        x: window.scrollX,
        y: window.scrollY
    });

    const [isOnline, setIsOnline] = useState(navigator.onLine);

    useEffect(() => {
        const handleResize = () => {
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight
            });
        };
        
        const handleScroll = () => {
            setScrollPosition({
                x: window.scrollX,
                y: window.scrollY
            });
        };
        
        const handleOnline = () => {
            setIsOnline(true);
        };  
        
        const handleOffline = () => {
            setIsOnline(false);
        };

        window.addEventListener('resize', handleResize);
        window.addEventListener('scroll', handleScroll);
        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        // Cleanup function
        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []); // Empty dependency array ensures this effect runs once on mount

  return (
    <div className='border border-black rounded-[4.5px] p-[20px] flex flex-col space-y-[10px]'>
        <h2 className='text-[20px] font-bold'>WindowTracker</h2>

        <div className='border border-black p-[20px] flex flex-col space-y-[10px]'>
            <h3><b>Window size: </b></h3>
            <p><b>Width: </b>{windowSize.width}</p>
            <p><b>Height: </b>{windowSize.height}</p>
            <p><b>Aspect Ratio: </b>{(windowSize.width / windowSize.height).toFixed(2)}</p>
        </div>

        <div className='border border-black p-[20px] flex flex-col space-y-[10px]'>
            <h3><b>Scroll position: </b></h3>
            <p><b>X: </b>{scrollPosition.x}</p>
            <p><b>Y: </b>{scrollPosition.y}</p>
            <p><b>Total Scrolled: </b>{Math.round(Math.sqrt(scrollPosition.x**2 + scrollPosition.y**2))}</p>
        </div>

        <div className='border border-black p-[20px] flex flex-col space-y-[10px]'>
            <h3><b>Connection Status: </b></h3>
            <p 
                isOnline={isOnline ? 'true' : 'false'}
            >
                {isOnline ? 'Online' : 'Offline'}
            </p>
        </div>

        <div className='border border-black p-[20px] flex flex-col space-y-[10px]'>
            <h3><b>Viewport Classification: </b></h3>
            <p>
                {windowSize.width < 600 ? 'Mobile' :
                 windowSize.width < 900 ? 'Tablet' :
                 'Desktop'}
            </p>
        </div>

        {/* Add content to enable scrolling */}
        <div className='border border-black p-[20px] flex flex-col space-y-[10px]'>
            <h3><b>Content(s): </b></h3>
            <p><i>Scroll down to see the scroll position updates:</i></p>
            <div>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p>Vivamus lacinia odio vitae vestibulum.</p>
                <p>Curabitur non nulla sit amet nisl tempus convallis.</p>
            </div>
        </div>
    </div>
  )
}
