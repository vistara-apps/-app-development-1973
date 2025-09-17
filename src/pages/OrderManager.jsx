import React, { useState } from 'react'
import { useStore } from '../contexts/StoreContext'
import DashboardLayout from '../components/DashboardLayout'
import { Search, Package, Clock, CheckCircle, XCircle, Eye, Download } from 'lucide-react'

const OrderManager = () => {
  const { orders, updateOrderStatus, products } = useStore()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customerEmail.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4" />
      case 'processing':
        return <Package className="w-4 h-4" />
      case 'completed':
        return <CheckCircle className="w-4 h-4" />
      case 'cancelled':
        return <XCircle className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'processing':
        return 'bg-blue-100 text-blue-800'
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const handleStatusChange = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus)
  }

  // Mock order data for demo
  const mockOrders = orders.length === 0 ? [
    {
      orderId: 'ORD001',
      customerEmail: 'john@example.com',
      items: [
        { productId: 'p1', name: 'Wireless Headphones', quantity: 1, price: 99.99 }
      ],
      totalAmount: 99.99,
      status: 'pending',
      orderDate: new Date(Date.now() - 86400000).toISOString()
    },
    {
      orderId: 'ORD002',
      customerEmail: 'jane@example.com',
      items: [
        { productId: 'p2', name: 'Smartphone Case', quantity: 2, price: 24.99 }
      ],
      totalAmount: 49.98,
      status: 'processing',
      orderDate: new Date(Date.now() - 172800000).toISOString()
    },
    {
      orderId: 'ORD003',
      customerEmail: 'bob@example.com',
      items: [
        { productId: 'p3', name: 'USB Cable', quantity: 3, price: 12.99 }
      ],
      totalAmount: 38.97,
      status: 'completed',
      orderDate: new Date(Date.now() - 259200000).toISOString()
    }
  ] : filteredOrders

  const displayOrders = orders.length === 0 ? mockOrders : filteredOrders

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
          <div>
            <h1 className="text-3xl font-semibold text-text-normal">Orders</h1>
            <p className="text-text-muted mt-1">Manage your customer orders</p>
          </div>
          <button className="btn btn-secondary mt-4 sm:mt-0">
            <Download className="w-5 h-5 mr-2" />
            Export Orders
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted w-5 h-5" />
            <input
              type="text"
              placeholder="Search orders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input max-w-xs"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {/* Orders List */}
        {displayOrders.length > 0 ? (
          <div className="space-y-4">
            {displayOrders.map((order) => (
              <div key={order.orderId} className="card">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                  {/* Order Info */}
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-3">
                      <h3 className="text-lg font-semibold text-text-normal">
                        Order #{order.orderId}
                      </h3>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        {getStatusIcon(order.status)}
                        <span className="ml-1 capitalize">{order.status}</span>
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-text-muted">Customer</p>
                        <p className="text-text-normal font-medium">{order.customerEmail}</p>
                      </div>
                      <div>
                        <p className="text-text-muted">Date</p>
                        <p className="text-text-normal font-medium">
                          {new Date(order.orderDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-text-muted">Total</p>
                        <p className="text-text-normal font-medium">${order.totalAmount.toFixed(2)}</p>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="mt-4">
                      <p className="text-text-muted text-sm mb-2">Items:</p>
                      <div className="space-y-1">
                        {order.items.map((item, index) => (
                          <div key={index} className="flex justify-between text-sm">
                            <span className="text-text-normal">
                              {item.name} × {item.quantity}
                            </span>
                            <span className="text-text-muted">${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-4 lg:mt-0 lg:ml-6 flex flex-col space-y-2">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.orderId, e.target.value)}
                      className="input text-sm"
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                    <button className="btn btn-secondary text-sm">
                      <Eye className="w-4 h-4 mr-1" />
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-text-normal mb-2">No Orders Yet</h3>
            <p className="text-text-muted">
              Orders will appear here once customers start purchasing from your store.
            </p>
          </div>
        )}

        {/* Order Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Orders', value: displayOrders.length, color: 'text-blue-600' },
            { label: 'Pending', value: displayOrders.filter(o => o.status === 'pending').length, color: 'text-yellow-600' },
            { label: 'Processing', value: displayOrders.filter(o => o.status === 'processing').length, color: 'text-blue-600' },
            { label: 'Completed', value: displayOrders.filter(o => o.status === 'completed').length, color: 'text-green-600' }
          ].map((stat, index) => (
            <div key={index} className="bg-gray-50 p-4 rounded-lg">
              <p className="text-text-muted text-sm">{stat.label}</p>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}

export default OrderManager