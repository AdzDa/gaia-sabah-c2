import React from 'react'
import {NavLink} from 'react-router-dom'

export default function Navigation({title}) {
  return (
    <div className='flex flex-col space-y-[10px] border border-black rounded-[4.5px] p-[20px]'>    
        <div className='flex flex-col space-y-[10px] border border-black rounded-[4.5px] p-[20px]'>
            <h3 className='font-bold text-lg'>{title}</h3>

            <nav>
                <ul className='nav-list'>
                    <li>
                        <NavLink 
                            to="/"
                            className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}
                        >
                            Home
                        </NavLink>
                    </li>
    
                    <li>
                        <NavLink 
                            to="/about"
                            className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}
                        >
                            About
                        </NavLink>
                    </li>
    
                    <li>
                        <NavLink 
                            to="/contact"
                            className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}
                        >
                            Contact
                        </NavLink>
                    </li>

                    <li>
                        <NavLink 
                            to="/contact-lazy"
                            className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}
                        >
                            Contact Lazy
                        </NavLink>
                    </li>

                    <li>
                        <NavLink 
                            to="/user-profile/:id"
                            className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}
                        >
                            User Profile
                        </NavLink>
                    </li>

                    <li>
                        <NavLink 
                            to="/user-profile/1"
                            className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}
                        >
                            User Profile (with ID: 1)
                        </NavLink>
                    </li>

                    <li>
                        <NavLink 
                            to="/user-profile/2"
                            className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}
                        >
                            2nd User Profile (with ID: 2)
                        </NavLink>
                    </li>

                    <li>
                        <NavLink 
                            to="/user-profile?id=123&category=user"
                            className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}
                        >
                            User Profile (ID: 4, Category: User)
                        </NavLink>
                    </li>

                    <li>
                        <NavLink 
                            to="/dashboard"
                            className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}
                        >
                            Dashboard
                        </NavLink>
                    </li>

                    <li>
                        <NavLink 
                            to="/admin"
                            className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}
                        >
                            Admin
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </div>
    </div>
  )
}
