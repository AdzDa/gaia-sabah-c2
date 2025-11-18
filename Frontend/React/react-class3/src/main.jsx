import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import ProductCardPage from './components/ProductCard.jsx';
import ProductCard from './components/ProductCard.jsx';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import DashboardPage from './pages/DashboardPage.jsx';

function Router(){
  return(
    <BrowserRouter>
      <div>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/product-card" element={<ProductCard />} />
          <Route path="/dashboard" element={<DashboardPage />} /> 
        </Routes>
      </div>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router />
  </StrictMode>,
)