import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for stored user data
    const storedUser = localStorage.getItem('instantcommerce_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const signup = async (email, password, name) => {
    // Simulate API call
    const userData = {
      userId: Date.now().toString(),
      email,
      name,
      subscriptionPlan: 'starter',
      createdAt: new Date().toISOString()
    }
    setUser(userData)
    localStorage.setItem('instantcommerce_user', JSON.stringify(userData))
    return userData
  }

  const login = async (email, password) => {
    // Simulate API call
    const userData = {
      userId: Date.now().toString(),
      email,
      name: email.split('@')[0],
      subscriptionPlan: 'starter',
      createdAt: new Date().toISOString()
    }
    setUser(userData)
    localStorage.setItem('instantcommerce_user', JSON.stringify(userData))
    return userData
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('instantcommerce_user')
  }

  const value = {
    user,
    signup,
    login,
    logout,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}