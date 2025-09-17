import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../contexts/StoreContext'
import DashboardLayout from '../components/DashboardLayout'
import { ArrowLeft, Check, Palette, ShoppingBag, Coffee, Shirt, Laptop } from 'lucide-react'

const TemplateGallery = () => {
  const navigate = useNavigate()
  const { createStore } = useStore()
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [storeName, setStoreName] = useState('')
  const [creating, setCreating] = useState(false)

  const templates = [
    {
      id: 'modern-fashion',
      name: 'Modern Fashion',
      category: 'Fashion',
      description: 'Perfect for clothing and fashion accessories',
      icon: <Shirt className="w-8 h-8" />,
      color: 'from-pink-500 to-purple-600',
      features: ['Product gallery', 'Size guide', 'Wishlist']
    },
    {
      id: 'electronics-store',
      name: 'Electronics Store',
      category: 'Electronics',
      description: 'Ideal for tech products and gadgets',
      icon: <Laptop className="w-8 h-8" />,
      color: 'from-blue-500 to-cyan-600',
      features: ['Product specs', 'Reviews', 'Compare']
    },
    {
      id: 'coffee-shop',
      name: 'Coffee Shop',
      category: 'Food & Beverage',
      description: 'Great for cafes and food businesses',
      icon: <Coffee className="w-8 h-8" />,
      color: 'from-amber-500 to-orange-600',
      features: ['Menu display', 'Location map', 'Orders']
    },
    {
      id: 'general-store',
      name: 'General Store',
      category: 'General',
      description: 'Versatile template for any business',
      icon: <ShoppingBag className="w-8 h-8" />,
      color: 'from-green-500 to-emerald-600',
      features: ['Product catalog', 'Categories', 'Search']
    },
    {
      id: 'beauty-cosmetics',
      name: 'Beauty & Cosmetics',
      category: 'Beauty',
      description: 'Elegant design for beauty products',
      icon: <Palette className="w-8 h-8" />,
      color: 'from-rose-500 to-pink-600',
      features: ['Beauty guides', 'Tutorials', 'Skincare']
    },
    {
      id: 'minimalist-modern',
      name: 'Minimalist Modern',
      category: 'General',
      description: 'Clean and simple design',
      icon: <ShoppingBag className="w-8 h-8" />,
      color: 'from-gray-500 to-slate-600',
      features: ['Clean layout', 'Fast loading', 'Mobile-first']
    }
  ]

  const handleCreateStore = async () => {
    if (!selectedTemplate || !storeName.trim()) return

    setCreating(true)
    try {
      const storeData = {
        storeName: storeName.trim(),
        templateId: selectedTemplate,
        customizations: {
          template: templates.find(t => t.id === selectedTemplate)
        }
      }
      
      await createStore(storeData)
      navigate('/dashboard')
    } catch (error) {
      console.error('Error creating store:', error)
    } finally {
      setCreating(false)
    }
  }

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/dashboard')}
            className="btn btn-secondary"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </button>
          <div>
            <h1 className="text-3xl font-semibold text-text-normal">Choose a Template</h1>
            <p className="text-text-muted mt-1">
              Select a professionally designed template to start your store
            </p>
          </div>
        </div>

        {/* Template Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template) => (
            <div
              key={template.id}
              className={`card cursor-pointer transition-all duration-200 hover:shadow-lg ${
                selectedTemplate === template.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setSelectedTemplate(template.id)}
            >
              {/* Template Preview */}
              <div className={`h-40 rounded-lg bg-gradient-to-br ${template.color} flex items-center justify-center text-white mb-4 relative`}>
                {template.icon}
                {selectedTemplate === template.id && (
                  <div className="absolute top-2 right-2 bg-white rounded-full p-1">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                )}
              </div>

              {/* Template Info */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-text-normal">{template.name}</h3>
                  <span className="text-xs bg-gray-100 text-text-muted px-2 py-1 rounded-full">
                    {template.category}
                  </span>
                </div>
                <p className="text-text-muted text-sm mb-3">{template.description}</p>
                
                {/* Features */}
                <div className="space-y-1">
                  {template.features.map((feature, index) => (
                    <div key={index} className="flex items-center text-sm">
                      <Check className="w-3 h-3 text-accent mr-2" />
                      <span className="text-text-muted">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Store Creation Form */}
        {selectedTemplate && (
          <div className="card bg-blue-50 border border-blue-200">
            <h3 className="text-lg font-semibold text-text-normal mb-4">Create Your Store</h3>
            <div className="space-y-4">
              <div>
                <label htmlFor="storeName" className="block text-sm font-medium text-text-normal mb-2">
                  Store Name
                </label>
                <input
                  type="text"
                  id="storeName"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  className="input max-w-md"
                  placeholder="Enter your store name"
                  required
                />
                {storeName && (
                  <p className="text-sm text-text-muted mt-1">
                    Your store will be available at: <span className="font-medium">
                      {storeName.toLowerCase().replace(/\s+/g, '-')}.instantcommerce.com
                    </span>
                  </p>
                )}
              </div>
              
              <div className="flex items-center space-x-4">
                <button
                  onClick={handleCreateStore}
                  disabled={!storeName.trim() || creating}
                  className="btn btn-primary"
                >
                  {creating ? 'Creating Store...' : 'Create Store'}
                </button>
                <button
                  onClick={() => setSelectedTemplate(null)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

export default TemplateGallery