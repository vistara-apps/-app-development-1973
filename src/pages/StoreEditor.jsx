import React, { useState } from 'react'
import { useStore } from '../contexts/StoreContext'
import DashboardLayout from '../components/DashboardLayout'
import { 
  Palette, 
  Type, 
  Layout, 
  Image, 
  Save, 
  Eye, 
  Undo2, 
  Redo2,
  Settings,
  Monitor,
  Smartphone,
  Tablet
} from 'lucide-react'

const StoreEditor = () => {
  const { currentStore, updateStore } = useStore()
  const [activeTab, setActiveTab] = useState('layout')
  const [previewMode, setPreviewMode] = useState('desktop')
  const [customizations, setCustomizations] = useState(currentStore?.customizations || {
    colors: {
      primary: '#3B82F6',
      secondary: '#10B981',
      background: '#FFFFFF',
      text: '#1F2937'
    },
    typography: {
      fontFamily: 'Inter',
      fontSize: '16px'
    },
    layout: {
      headerStyle: 'modern',
      footerStyle: 'minimal'
    }
  })

  const colorOptions = [
    { name: 'Blue', value: '#3B82F6' },
    { name: 'Green', value: '#10B981' },
    { name: 'Purple', value: '#8B5CF6' },
    { name: 'Red', value: '#EF4444' },
    { name: 'Orange', value: '#F59E0B' },
    { name: 'Pink', value: '#EC4899' }
  ]

  const fontOptions = [
    'Inter',
    'Roboto',
    'Open Sans',
    'Lato',
    'Montserrat',
    'Poppins'
  ]

  const handleColorChange = (colorType, value) => {
    setCustomizations(prev => ({
      ...prev,
      colors: {
        ...prev.colors,
        [colorType]: value
      }
    }))
  }

  const handleSave = () => {
    if (currentStore) {
      updateStore(currentStore.storeId, { customizations })
      alert('Store updated successfully!')
    }
  }

  const tabs = [
    { id: 'layout', name: 'Layout', icon: <Layout className="w-5 h-5" /> },
    { id: 'colors', name: 'Colors', icon: <Palette className="w-5 h-5" /> },
    { id: 'typography', name: 'Typography', icon: <Type className="w-5 h-5" /> },
    { id: 'images', name: 'Images', icon: <Image className="w-5 h-5" /> }
  ]

  if (!currentStore) {
    return (
      <DashboardLayout>
        <div className="card text-center py-12">
          <Settings className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text-normal mb-2">No Store Selected</h3>
          <p className="text-text-muted">Create a store first to access the editor.</p>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="flex flex-col lg:flex-row h-screen -m-6">
        {/* Editor Sidebar */}
        <div className="w-full lg:w-80 bg-surface border-r border-gray-200 flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-gray-200">
            <h1 className="text-xl font-semibold text-text-normal">Store Editor</h1>
            <p className="text-text-muted text-sm mt-1">Customize your store appearance</p>
            
            <div className="flex items-center space-x-2 mt-4">
              <button onClick={handleSave} className="btn btn-primary flex-1">
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </button>
              <button className="btn btn-secondary">
                <Eye className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center px-3 py-3 text-sm font-medium ${
                  activeTab === tab.id
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-text-muted hover:text-text-normal'
                }`}
              >
                {tab.icon}
                <span className="ml-2 hidden sm:block">{tab.name}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="flex-1 p-6 overflow-y-auto">
            {activeTab === 'colors' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-text-normal mb-3">
                    Primary Color
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {colorOptions.map((color) => (
                      <button
                        key={color.value}
                        onClick={() => handleColorChange('primary', color.value)}
                        className={`w-full h-10 rounded-lg border-2 ${
                          customizations.colors.primary === color.value
                            ? 'border-gray-800'
                            : 'border-gray-200'
                        }`}
                        style={{ backgroundColor: color.value }}
                      />
                    ))}
                  </div>
                  <input
                    type="color"
                    value={customizations.colors.primary}
                    onChange={(e) => handleColorChange('primary', e.target.value)}
                    className="w-full h-10 rounded-lg border border-gray-200 mt-2"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-normal mb-3">
                    Secondary Color
                  </label>
                  <input
                    type="color"
                    value={customizations.colors.secondary}
                    onChange={(e) => handleColorChange('secondary', e.target.value)}
                    className="w-full h-10 rounded-lg border border-gray-200"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-normal mb-3">
                    Background Color
                  </label>
                  <input
                    type="color"
                    value={customizations.colors.background}
                    onChange={(e) => handleColorChange('background', e.target.value)}
                    className="w-full h-10 rounded-lg border border-gray-200"
                  />
                </div>
              </div>
            )}

            {activeTab === 'typography' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-text-normal mb-3">
                    Font Family
                  </label>
                  <select
                    value={customizations.typography.fontFamily}
                    onChange={(e) => setCustomizations(prev => ({
                      ...prev,
                      typography: { ...prev.typography, fontFamily: e.target.value }
                    }))}
                    className="input"
                  >
                    {fontOptions.map((font) => (
                      <option key={font} value={font}>
                        {font}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-normal mb-3">
                    Base Font Size
                  </label>
                  <select
                    value={customizations.typography.fontSize}
                    onChange={(e) => setCustomizations(prev => ({
                      ...prev,
                      typography: { ...prev.typography, fontSize: e.target.value }
                    }))}
                    className="input"
                  >
                    <option value="14px">Small (14px)</option>
                    <option value="16px">Medium (16px)</option>
                    <option value="18px">Large (18px)</option>
                  </select>
                </div>
              </div>
            )}

            {activeTab === 'layout' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-text-normal mb-3">
                    Header Style
                  </label>
                  <div className="space-y-2">
                    {['modern', 'classic', 'minimal'].map((style) => (
                      <label key={style} className="flex items-center">
                        <input
                          type="radio"
                          name="headerStyle"
                          value={style}
                          checked={customizations.layout.headerStyle === style}
                          onChange={(e) => setCustomizations(prev => ({
                            ...prev,
                            layout: { ...prev.layout, headerStyle: e.target.value }
                          }))}
                          className="mr-3"
                        />
                        <span className="capitalize">{style}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-normal mb-3">
                    Footer Style
                  </label>
                  <div className="space-y-2">
                    {['minimal', 'detailed', 'compact'].map((style) => (
                      <label key={style} className="flex items-center">
                        <input
                          type="radio"
                          name="footerStyle"
                          value={style}
                          checked={customizations.layout.footerStyle === style}
                          onChange={(e) => setCustomizations(prev => ({
                            ...prev,
                            layout: { ...prev.layout, footerStyle: e.target.value }
                          }))}
                          className="mr-3"
                        />
                        <span className="capitalize">{style}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'images' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-text-normal mb-3">
                    Logo
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Image className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-text-muted text-sm">Upload your logo</p>
                    <button className="btn btn-secondary mt-2">Choose File</button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-normal mb-3">
                    Hero Banner
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Image className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-text-muted text-sm">Upload hero banner</p>
                    <button className="btn btn-secondary mt-2">Choose File</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Preview Area */}
        <div className="flex-1 flex flex-col bg-gray-100">
          {/* Preview Controls */}
          <div className="bg-surface border-b border-gray-200 p-4 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setPreviewMode('desktop')}
                className={`p-2 rounded ${previewMode === 'desktop' ? 'bg-primary text-white' : 'text-text-muted'}`}
              >
                <Monitor className="w-5 h-5" />
              </button>
              <button
                onClick={() => setPreviewMode('tablet')}
                className={`p-2 rounded ${previewMode === 'tablet' ? 'bg-primary text-white' : 'text-text-muted'}`}
              >
                <Tablet className="w-5 h-5" />
              </button>
              <button
                onClick={() => setPreviewMode('mobile')}
                className={`p-2 rounded ${previewMode === 'mobile' ? 'bg-primary text-white' : 'text-text-muted'}`}
              >
                <Smartphone className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex items-center space-x-2">
              <button className="p-2 text-text-muted hover:text-text-normal">
                <Undo2 className="w-5 h-5" />
              </button>
              <button className="p-2 text-text-muted hover:text-text-normal">
                <Redo2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Preview Content */}
          <div className="flex-1 p-8 flex items-center justify-center">
            <div 
              className={`bg-white rounded-lg shadow-lg overflow-hidden transition-all ${
                previewMode === 'mobile' ? 'w-80 h-96' :
                previewMode === 'tablet' ? 'w-96 h-80' :
                'w-full max-w-4xl h-full max-h-96'
              }`}
              style={{
                fontFamily: customizations.typography.fontFamily,
                fontSize: customizations.typography.fontSize
              }}
            >
              {/* Mock Store Preview */}
              <div 
                className="h-16 flex items-center justify-between px-6"
                style={{ backgroundColor: customizations.colors.primary }}
              >
                <div className="text-white font-bold">{currentStore.storeName}</div>
                <div className="flex space-x-4">
                  <span className="text-white text-sm">Home</span>
                  <span className="text-white text-sm">Products</span>
                  <span className="text-white text-sm">Contact</span>
                </div>
              </div>
              
              <div className="p-6" style={{ backgroundColor: customizations.colors.background }}>
                <h1 
                  className="text-2xl font-bold mb-4"
                  style={{ color: customizations.colors.text }}
                >
                  Welcome to {currentStore.storeName}
                </h1>
                <p 
                  className="mb-6"
                  style={{ color: customizations.colors.text }}
                >
                  Discover our amazing products and special offers.
                </p>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-100 p-4 rounded-lg">
                    <div className="w-full h-24 bg-gray-200 rounded mb-2"></div>
                    <h3 className="font-medium">Sample Product 1</h3>
                    <p className="text-sm text-gray-600">$29.99</p>
                  </div>
                  <div className="bg-gray-100 p-4 rounded-lg">
                    <div className="w-full h-24 bg-gray-200 rounded mb-2"></div>
                    <h3 className="font-medium">Sample Product 2</h3>
                    <p className="text-sm text-gray-600">$39.99</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default StoreEditor