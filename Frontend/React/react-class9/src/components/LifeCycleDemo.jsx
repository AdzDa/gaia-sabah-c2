import React, { use, useEffect, useState } from 'react'

export default function LifeCycleDemo({userId}) {
    const [user, setUser] = useState(null);

    // Mount: Setup
    useEffect(() => {
        console.log('Component Mounted');

        // Unmount: Cleanup
        return () => {
            console.log('Component Unmounted');
        };
    }, []);

    // Update: When userId changes
    useEffect(() => {
        console.log('userId changed:', userId);
        fetchUser(userId);
    }, [userId]);

    //  Update when user data changes
    useEffect(() => {
        if (user) {
            console.log('User data updated:', user);
            document.title = `User: ${user.name}`;
        }
    }, [user]);

    return (
    <div>
        {
            user ? (user.name) : ("Loading...")
        }
    </div>
  )
}
