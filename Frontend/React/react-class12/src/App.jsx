import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import UserProfile from './components/UserProfile'
import { lazy } from 'react'
import QueryString from './components/QueryString'
import Dashboard from './components/Dashboard'
import ExternalOverview from './components/ExternalOverview'
import Admin from './components/Admin'
import ProtectedRoute from './components/ProtectedRoute'

// For testing admin route protection
const isAuthenticated = true; 

function Home() {
  return (
    <div className='p-8'>
      <h1 className='text-3xl font-bold mb-4'>Home Page</h1>
      <p>Welcome to the home page!</p>
    </div>
  )
}

function About() {
  return (
    <div className='p-8'>
      <h1 className='text-3xl font-bold mb-4'>About Page</h1>
      <p>This is the about page.</p>
    </div>
  )
}

function Contact() {
  return (
    <div className='p-8'>
      <h1 className='text-3xl font-bold mb-4'>Contact Page</h1>
      <p>Get in touch with us!</p>
    </div>
  )
}

const ContactLazy = lazy(() => import('./components/Contact'))
// const UserProfile = lazy(() => import('./components/UserProfile'))

function App() {
  return (
    <Router>
      <div className='flex flex-row space-x-[20px] min-h-screen w-full bg-gray-50 p-[20px]'>
        {/* <h2 className='font-bold text-lg'>Navigation</h2> */}

        <div className='flex flex-col space-y-[20px]'>
          <Navigation
            title="Manually done (not mapped)"
          />

          <main className='border border-black rounded-[4.5px]'>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />

              {/* Lazy Loaded Route */}
              <Route path="/contact-lazy" element={<ContactLazy />} /> 
              
              {/* Specific routes for different data sources */}
              {/* <Route path="/user-profile/1" element={<UserProfile 
                userGroup="user"
              />} />
              <Route path="/user-profile/2" element={<UserProfile 
                userGroup=""
              />} />
              <Route path="/user-profile/3" element={<UserProfile 
                userGroup=""
              />} /> */}
              {/* Fallback route for any other user ID */}
              <Route 
                path="/user-profile/:id" 
                element={<UserProfile 
                  userGroup=""
                />} 
              />

              <Route
                path="/user-profile"
                element={<QueryString/>}
              />

              <Route
                path="/dashboard/*"
                element={<Dashboard/>}
              />

              <Route
                path="/admin"
                element={
                  <ProtectedRoute isAuthenticated={isAuthenticated}>
                    <Admin />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>
        </div>

        <div className='flex flex-col space-y-[20px]'>
          {/* <Navigation
            title="Mapped from js file"
          />

          <main className='border border-black rounded-[4.5px]'>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main> */}
        </div>
      </div>
    </Router>
  )
}

export default App
