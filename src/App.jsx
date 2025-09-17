import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { StoreProvider } from './contexts/StoreContext'
import LandingPage from './pages/LandingPage'
import AuthPage from './pages/AuthPage'
import Dashboard from './pages/Dashboard'
import StoreEditor from './pages/StoreEditor'
import ProductManager from './pages/ProductManager'
import OrderManager from './pages/OrderManager'
import Analytics from './pages/Analytics'
import TemplateGallery from './pages/TemplateGallery'

function App() {
  return (
    <AuthProvider>
      <StoreProvider>
        <div className="min-h-screen bg-bg">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/templates" element={<TemplateGallery />} />
            <Route path="/editor" element={<StoreEditor />} />
            <Route path="/products" element={<ProductManager />} />
            <Route path="/orders" element={<OrderManager />} />
            <Route path="/analytics" element={<Analytics />} />
          </Routes>
        </div>
      </StoreProvider>
    </AuthProvider>
  )
}

export default App