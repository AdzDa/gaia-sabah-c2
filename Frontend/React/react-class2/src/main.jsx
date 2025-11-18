import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import PracticeApp from './feature/practice/App.jsx'
import JSXExample from './components/JSXExample.jsx'
import PersonalInfo from './components/PersonalInfo.jsx'

function Router() {
  return (
    <BrowserRouter>
      <div>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/practice" element={<PracticeApp />} />
          <Route path="/jsx-example" element={<JSXExample />} />
          <Route path="/personal-info" element={<PersonalInfo />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router />
  </StrictMode>,
)
