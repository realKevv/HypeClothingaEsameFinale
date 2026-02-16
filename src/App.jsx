
import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ClothingPage from './pages/ClothingPage'
import ProductPage from './pages/ProductPage'
import HomePage from './pages/HomePage'
import CartPage from './pages/CartPage'

function App() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <main className={`flex-grow ${!isHomePage ? 'pt-[90px]' : ''}`}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/abbigliamento" element={<ClothingPage />} />
          <Route path="/prodotto/:id" element={<ProductPage />} />
          <Route path="/carrello" element={<CartPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App