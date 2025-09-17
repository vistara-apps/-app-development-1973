import React from 'react'
import { useStore } from '../contexts/StoreContext'
import DashboardLayout from '../components/DashboardLayout'
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts'
import { TrendingUp, DollarSign, Users, ShoppingBag, Eye, Calendar } from 'lucide-react'

const Analytics = () => {
  const { orders, products } = useStore()

  // Mock data for demonstration
  const salesData = [
    { name: 'Jan', sales: 4000, visitors: 2400 },
    { name: 'Feb', sales: 3000, visitors: 1398 },
    { name: 'Mar', sales: 2000, visitors: 9800 },
    { name: 'Apr', sales: 2780, visitors: 3908 },
    { name: 'May', sales: 1890, visitors: 4800 },
    { name: 'Jun', sales: 2390, visitors: 3800 },
    { name: 'Jul', sales: 3490, visitors: 4300 },
  ]

  const productData = [
    { name: 'Electronics', value: 400, color: '#3B82F6' },
    { name: 'Clothing', value: 300, color: '#10B981' },
    { name: 'Home & Garden', value: 200, color: '#F59E0B' },
    { name: 'Sports', value: 100, color: '#EF4444' },
  ]

  const revenueData = [
    { name: 'Week 1', revenue: 1200 },
    { name: 'Week 2', revenue: 1900 },
    { name: 'Week 3', revenue: 3000 },
    { name: 'Week 4', revenue: 2500 },
  ]

  const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0)
  const totalOrders = orders.length
  const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0

  const stats = [
    {
      name: 'Total Revenue',
      value: `$${totalRevenue.toLocaleString()}`,
      icon: <DollarSign className="w-8 h-8 text-green-500" />,
      change: '+12.5%',
      changeType: 'positive'
    },
    {
      name: 'Total Visitors',
      value: '12,847',
      icon: <Users className="w-8 h-8 text-blue-500" />,
      change: '+8.2%',
      changeType: 'positive'
    },
    {
      name: 'Orders',
      value: totalOrders.toString(),
      icon: <ShoppingBag className="w-8 h-8 text-purple-500" />,
      change: `+${totalOrders}`,
      changeType: 'positive'
    },
    {
      name: 'Conversion Rate',
      value: '3.24%',
      icon: <TrendingUp className="w-8 h-8 text-orange-500" />,
      change: '+0.5%',
      changeType: 'positive'
    }
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
          <div>
            <h1 className="text-3xl font-semibold text-text-normal">Analytics</h1>
            <p className="text-text-muted mt-1">Track your store performance and insights</p>
          </div>
          <div className="flex items-center space-x-2 mt-4 sm:mt-0">
            <Calendar className="w-5 h-5 text-text-muted" />
            <select className="input">
              <option>Last 30 days</option>
              <option>Last 7 days</option>
              <option>Last 90 days</option>
              <option>This year</option>
            </select>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-text-muted">{stat.name}</p>
                  <p className="text-2xl font-bold text-text-normal">{stat.value}</p>
                  <div className="flex items-center mt-1">
                    <span className={`text-sm ${stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.change}
                    </span>
                    <span className="text-text-muted text-sm ml-1">vs last period</span>
                  </div>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sales Trend */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text-normal mb-4">Sales & Visitors Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="sales" stroke="#3B82F6" strokeWidth={2} />
                <Line type="monotone" dataKey="visitors" stroke="#10B981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Revenue Chart */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text-normal mb-4">Weekly Revenue</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="#F59E0B" fill="#FEF3C7" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Product Categories */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text-normal mb-4">Sales by Category</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={productData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {productData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Top Products */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text-normal mb-4">Top Selling Products</h3>
            <div className="space-y-4">
              {products.slice(0, 5).map((product, index) => (
                <div key={product.productId} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium mr-3">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-text-normal">{product.name}</p>
                      <p className="text-sm text-text-muted">${product.price}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-text-normal">{Math.floor(Math.random() * 50) + 10} sold</p>
                    <p className="text-sm text-text-muted">${(product.price * (Math.floor(Math.random() * 50) + 10)).toFixed(2)}</p>
                  </div>
                </div>
              ))}
              {products.length === 0 && (
                <div className="text-center py-8">
                  <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-text-muted">No products to display</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Additional Insights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-blue-50 p-6 rounded-lg">
            <h4 className="font-semibold text-text-normal mb-2">Peak Hours</h4>
            <p className="text-text-muted text-sm mb-2">Most sales occur between</p>
            <p className="text-lg font-bold text-blue-600">2 PM - 6 PM</p>
          </div>
          <div className="bg-green-50 p-6 rounded-lg">
            <h4 className="font-semibold text-text-normal mb-2">Average Order Value</h4>
            <p className="text-text-muted text-sm mb-2">Per transaction</p>
            <p className="text-lg font-bold text-green-600">${averageOrderValue.toFixed(2)}</p>
          </div>
          <div className="bg-purple-50 p-6 rounded-lg">
            <h4 className="font-semibold text-text-normal mb-2">Return Customers</h4>
            <p className="text-text-muted text-sm mb-2">Percentage of total</p>
            <p className="text-lg font-bold text-purple-600">34%</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Analytics