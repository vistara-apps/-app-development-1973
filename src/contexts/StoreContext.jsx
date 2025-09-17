import React, { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'

const StoreContext = createContext()

export const useStore = () => {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider')
  }
  return context
}

export const StoreProvider = ({ children }) => {
  const { user } = useAuth()
  const [currentStore, setCurrentStore] = useState(null)
  const [stores, setStores] = useState([])
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [analytics, setAnalytics] = useState({
    visitors: 0,
    sales: 0,
    revenue: 0,
    conversionRate: 0
  })

  useEffect(() => {
    if (user) {
      // Load user's stores
      const storedStores = localStorage.getItem(`stores_${user.userId}`)
      if (storedStores) {
        const parsedStores = JSON.parse(storedStores)
        setStores(parsedStores)
        if (parsedStores.length > 0) {
          setCurrentStore(parsedStores[0])
        }
      }

      // Load products
      const storedProducts = localStorage.getItem(`products_${user.userId}`)
      if (storedProducts) {
        setProducts(JSON.parse(storedProducts))
      }

      // Load orders
      const storedOrders = localStorage.getItem(`orders_${user.userId}`)
      if (storedOrders) {
        setOrders(JSON.parse(storedOrders))
      }
    }
  }, [user])

  const createStore = (storeData) => {
    const newStore = {
      storeId: Date.now().toString(),
      userId: user.userId,
      storeName: storeData.storeName,
      templateId: storeData.templateId,
      customizations: storeData.customizations || {},
      domain: `${storeData.storeName.toLowerCase().replace(/\s+/g, '-')}.instantcommerce.com`,
      createdAt: new Date().toISOString()
    }
    
    const updatedStores = [...stores, newStore]
    setStores(updatedStores)
    setCurrentStore(newStore)
    localStorage.setItem(`stores_${user.userId}`, JSON.stringify(updatedStores))
    
    return newStore
  }

  const updateStore = (storeId, updates) => {
    const updatedStores = stores.map(store => 
      store.storeId === storeId ? { ...store, ...updates } : store
    )
    setStores(updatedStores)
    if (currentStore?.storeId === storeId) {
      setCurrentStore({ ...currentStore, ...updates })
    }
    localStorage.setItem(`stores_${user.userId}`, JSON.stringify(updatedStores))
  }

  const addProduct = (productData) => {
    const newProduct = {
      productId: Date.now().toString(),
      storeId: currentStore.storeId,
      name: productData.name,
      description: productData.description,
      price: productData.price,
      stockQuantity: productData.stockQuantity,
      imageUrl: productData.imageUrl,
      createdAt: new Date().toISOString()
    }
    
    const updatedProducts = [...products, newProduct]
    setProducts(updatedProducts)
    localStorage.setItem(`products_${user.userId}`, JSON.stringify(updatedProducts))
    
    return newProduct
  }

  const updateProduct = (productId, updates) => {
    const updatedProducts = products.map(product => 
      product.productId === productId ? { ...product, ...updates } : product
    )
    setProducts(updatedProducts)
    localStorage.setItem(`products_${user.userId}`, JSON.stringify(updatedProducts))
  }

  const deleteProduct = (productId) => {
    const updatedProducts = products.filter(product => product.productId !== productId)
    setProducts(updatedProducts)
    localStorage.setItem(`products_${user.userId}`, JSON.stringify(updatedProducts))
  }

  const addOrder = (orderData) => {
    const newOrder = {
      orderId: Date.now().toString(),
      storeId: currentStore.storeId,
      customerEmail: orderData.customerEmail,
      items: orderData.items,
      totalAmount: orderData.totalAmount,
      status: 'pending',
      orderDate: new Date().toISOString()
    }
    
    const updatedOrders = [...orders, newOrder]
    setOrders(updatedOrders)
    localStorage.setItem(`orders_${user.userId}`, JSON.stringify(updatedOrders))
    
    return newOrder
  }

  const updateOrderStatus = (orderId, status) => {
    const updatedOrders = orders.map(order => 
      order.orderId === orderId ? { ...order, status } : order
    )
    setOrders(updatedOrders)
    localStorage.setItem(`orders_${user.userId}`, JSON.stringify(updatedOrders))
  }

  const value = {
    currentStore,
    stores,
    products,
    orders,
    analytics,
    createStore,
    updateStore,
    addProduct,
    updateProduct,
    deleteProduct,
    addOrder,
    updateOrderStatus,
    setCurrentStore
  }

  return (
    <StoreContext.Provider value={value}>
      {children}
    </StoreContext.Provider>
  )
}