import React from 'react'
import { NavLink, Routes, Route } from 'react-router-dom'
import ExternalOverview from './ExternalOverview'

function Overview() {
  return <div className='p-[10px]'>This is the Overview section of the Dashboard.</div>
};

function Settings() {
  return <div className='p-[10px]'>This is the Settings section of the Dashboard.</div>
};   

export default function Dashboard() {
  return (
    <div className='p-[20px]'>
        <h2 className='font-bold text-lg'>Dashboard</h2>

        <nav className='flex space-x-4 mb-4'>
          <NavLink
            to="/dashboard/overview"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Overview
          </NavLink>

          <NavLink
            to="/dashboard/settings"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Settings
          </NavLink>

          <NavLink
            to="/dashboard/external-overview"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            External Overview
          </NavLink>
        </nav>

        <div className='border border-gray-300 rounded p-4'>
          <Routes>
            <Route path="/" element={<div>Select a dashboard section</div>} />
            <Route path="/overview" element={<Overview />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/external-overview" element={<ExternalOverview />} />
          </Routes>
        </div>
    </div>
  )
}   

export { Overview, Settings };
