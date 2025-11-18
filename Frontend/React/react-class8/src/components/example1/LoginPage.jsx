import React from 'react'
import FormField from '../FormField'
import { useState } from 'react'

export default function LoginPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [user, setUser] = useState([
        { id: 1, username: 'admin', password: 'admin123' , role: 'admin'},
        { id: 2, username: 'user', password: 'user123' , role: 'user'}
    ]);

    const handleLogin = () => {
        setIsLoading(true);
        console.log('Logging in with', user.username,'-', user.password);
        try{
            const user = users.find(u => u.username === username && u.password === password);
            if (user) {
                alert(`Logged in as ${user.username}`);
            } else {
                alert('Invalid credentials');
            }
        } catch (error) {
            console.error('Login failed', error);
        } finally {
            setIsLoading(false);
        }
    }

  return (
    <div className='flex flex-col space-y-[20px] border border-black rounded-[4.5px] p-[20px]'>
        <h1 className='font-bold'>Login Page</h1>

        <div className='flex flex-col space-y-[10px]'>
            <FormField
                label="Username"
                type="text"
                name="username"
                value={user.username}
                onChange={(e) => setUser({ ...user, username: e.target.value })}
                placeholder="Enter your username"
            />

            <FormField
                label="Password"
                type="password"
                name="password"
                value={user.password}
                onChange={(e) => setUser({ ...user, password: e.target.value })}
                placeholder="Enter your password"
            />
        </div>

        <button
            onClick={handleLogin}    
        >
            {isLoading ? 'Loading...' : 'Login'}
        </button>
    </div>
  )
}
