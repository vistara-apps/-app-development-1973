import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useStore } from '../contexts/StoreContext'
import DashboardLayout from '../components/DashboardLayout'
import { 
  ShoppingBag, 
  Users, 
  DollarSign, 
  TrendingUp, 
  Plus,
  Store,
  Package,
  ClipboardList
} from 'lucide-react'

const Dashboard = () => {
  const { user } = useAuth()
  const { currentStore, stores, products, orders } = useStore()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) {
      navigate('/auth')
    }
  }, [user, navigate])

  if (!user) return null

  const stats = [
    {
      name: 'Total Sales',
      value: `$${orders.reduce((sum, order) => sum + order.totalAmount, 0).toLocaleString()}`,
      icon: <DollarSign className="w-8 h-8 text-accent" />,
      change: '+12.5%'
    },
    {
      name: 'Products',
      value: products.length.toString(),
      icon: <Package className="w-8 h-8 text-primary" />,
      change: `+${products.length > 0 ? '1' : '0'}`
    },
    {
      name: 'Orders',
      value: orders.length.toString(),
      icon: <ClipboardList className="w-8 h-8 text-blue-500" />,
      change: `+${orders.length}`
    },
    {
      name: 'Visitors',
      value: '1,247',
      icon: <Users className="w-8 h-8 text-purple-500" />,
      change: '+8.2%'
    }
  ]

  const recentOrders = orders.slice(0, 5)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
          <div>
            <h1 className="text-3xl font-semibold text-text-normal">Dashboard</h1>
            <p className="text-text-muted mt-1">
              Welcome back, {user.name}! {currentStore ? `Managing ${currentStore.storeName}` : 'Ready to create your first store?'}
            </p>
          </div>
          {!currentStore && (
            <button 
              onClick={() => navigate('/templates')}
              className="btn btn-primary mt-4 sm:mt-0"
            >
              <Plus className="w-5 h-5 mr-2" />
              Create Store
            </button>
          )}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-text-muted">{stat.name}</p>
                  <p className="text-2xl font-bold text-text-normal">{stat.value}</p>
                  <p className="text-sm text-accent">{stat.change}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {currentStore ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Orders */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-text-normal">Recent Orders</h3>
                <button 
                  onClick={() => navigate('/orders')}
                  className="text-primary hover:text-primary/80 text-sm font-medium"
                >
                  View all
                </button>
              </div>
              {recentOrders.length > 0 ? (
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.orderId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-text-normal">#{order.orderId.slice(-6)}</p>
                        <p className="text-sm text-text-muted">{order.customerEmail}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-text-normal">${order.totalAmount}</p>
                        <span className={`inline-block px-2 py-1 rounded-full text-xs ${
                          order.status === 'completed' ? 'bg-green-100 text-green-800' :
                          order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <ClipboardList className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-text-muted">No orders yet</p>
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="card">
              <h3 className="text-lg font-semibold text-text-normal mb-6">Quick Actions</h3>
              <div className="space-y-3">
                <button 
                  onClick={() => navigate('/products')}
                  className="w-full flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <Package className="w-6 h-6 text-primary mr-3" />
                  <div className="text-left">
                    <p className="font-medium text-text-normal">Manage Products</p>
                    <p className="text-sm text-text-muted">Add or edit your product catalog</p>
                  </div>
                </button>
                <button 
                  onClick={() => navigate('/editor')}
                  className="w-full flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <Store className="w-6 h-6 text-accent mr-3" />
                  <div className="text-left">
                    <p className="font-medium text-text-normal">Customize Store</p>
                    <p className="text-sm text-text-muted">Edit your store design and layout</p>
                  </div>
                </button>
                <button 
                  onClick={() => navigate('/analytics')}
                  className="w-full flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <TrendingUp className="w-6 h-6 text-blue-500 mr-3" />
                  <div className="text-left">
                    <p className="font-medium text-text-normal">View Analytics</p>
                    <p className="text-sm text-text-muted">Track your store performance</p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* No Store State */
          <div className="card text-center py-12">
            <Store className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-text-normal mb-2">Create Your First Store</h3>
            <p className="text-text-muted mb-6 max-w-md mx-auto">
              Get started by choosing from our professionally designed templates. 
              You'll have your store ready in just a few minutes.
            </p>
            <button 
              onClick={() => navigate('/templates')}
              className="btn btn-primary"
            >
              <Plus className="w-5 h-5 mr-2" />
              Browse Templates
            </button>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

export default Dashboard