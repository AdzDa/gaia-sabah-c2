import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Header from './components/Header.jsx'
import Content from './components/Content.jsx' 
import Footer from './components/Footer.jsx'
import Sidebar from './components/Sidebar.jsx'

function Router(){
  return(
    <BrowserRouter>
      <div>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/header" element={<Header />} />
          <Route path="/content" element={<Content />} />
          <Route path="/footer" element={<Footer />} />
          <Route path="/sidebar" element={<Sidebar />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
