import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Palette, BarChart3, ShoppingCart, Star, Check } from 'lucide-react'

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-surface shadow-card">
        <div className="max-w-6xl mx-auto px-5 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <ShoppingCart className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold text-text-normal">InstantCommerce</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/auth" className="btn btn-secondary">
              Sign In
            </Link>
            <Link to="/auth" className="btn btn-primary">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-5 py-20 text-center">
        <h1 className="text-5xl font-bold text-text-normal mb-6 animate-fade-in">
          Launch your e-commerce store in <span className="text-primary">minutes</span>, not weeks
        </h1>
        <p className="text-xl text-text-muted mb-8 max-w-3xl mx-auto animate-slide-in">
          Create professional online stores with our intuitive drag-and-drop builder. 
          No coding required, just pick a template and start selling.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-in">
          <Link to="/auth" className="btn btn-primary text-lg px-8 py-3">
            Start Free Trial <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
          <button className="btn btn-secondary text-lg px-8 py-3">
            Watch Demo
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-surface py-20">
        <div className="max-w-6xl mx-auto px-5">
          <h2 className="text-3xl font-semibold text-center text-text-normal mb-12">
            Everything you need to sell online
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Zap className="w-8 h-8 text-accent" />,
                title: "One-Click Templates",
                description: "Launch instantly with professionally designed, mobile-responsive templates"
              },
              {
                icon: <Palette className="w-8 h-8 text-accent" />,
                title: "Drag & Drop Editor",
                description: "Customize your store visually without any coding knowledge required"
              },
              {
                icon: <BarChart3 className="w-8 h-8 text-accent" />,
                title: "Built-in Analytics",
                description: "Track sales, visitors, and performance with our comprehensive dashboard"
              },
              {
                icon: <ShoppingCart className="w-8 h-8 text-accent" />,
                title: "Order Management",
                description: "Streamlined tools for inventory, payments, and order fulfillment"
              }
            ].map((feature, index) => (
              <div key={index} className="card text-center animate-fade-in">
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-text-normal mb-2">{feature.title}</h3>
                <p className="text-text-muted">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-5">
          <h2 className="text-3xl font-semibold text-center text-text-normal mb-12">
            Simple, transparent pricing
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Starter",
                price: "$29",
                description: "Perfect for small businesses just getting started",
                features: [
                  "5 Products",
                  "Basic Templates",
                  "Standard Support",
                  "Basic Analytics"
                ]
              },
              {
                name: "Growth",
                price: "$79",
                description: "Ideal for growing businesses with more needs",
                features: [
                  "50 Products",
                  "Premium Templates",
                  "Priority Support",
                  "Advanced Analytics",
                  "Custom Domain"
                ],
                popular: true
              },
              {
                name: "Pro",
                price: "$199",
                description: "For established businesses requiring full features",
                features: [
                  "Unlimited Products",
                  "All Templates",
                  "24/7 Premium Support",
                  "Full Analytics Suite",
                  "Custom Domain",
                  "API Access"
                ]
              }
            ].map((plan, index) => (
              <div key={index} className={`card relative ${plan.popular ? 'ring-2 ring-primary' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-text-normal mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-text-normal">{plan.price}</span>
                    <span className="text-text-muted">/month</span>
                  </div>
                  <p className="text-text-muted mb-6">{plan.description}</p>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <Check className="w-5 h-5 text-accent mr-3" />
                        <span className="text-text-normal">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link 
                    to="/auth" 
                    className={`btn w-full ${plan.popular ? 'btn-primary' : 'btn-secondary'}`}
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-text-normal text-white py-12">
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <ShoppingCart className="w-6 h-6" />
                <span className="text-lg font-bold">InstantCommerce</span>
              </div>
              <p className="text-gray-300">
                Launch your e-commerce store in minutes, not weeks.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white">Features</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Templates</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white">Help Center</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Contact</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Documentation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white">About</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Blog</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Careers</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-300">
            <p>&copy; 2024 InstantCommerce. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage