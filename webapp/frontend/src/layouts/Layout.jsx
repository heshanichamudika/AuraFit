import { Link, useLocation } from 'react-router-dom'
import { FiHome, FiCamera, FiImage, FiInfo, FiUser } from 'react-icons/fi'
import { motion } from 'framer-motion'

const Layout = ({ children }) => {
  const location = useLocation()
  
  const navItems = [
    { path: '/', label: 'Home', icon: <FiHome /> },
    { path: '/try-on', label: 'Try-On', icon: <FiCamera /> },
    { path: '/gallery', label: 'Gallery', icon: <FiImage /> },
    { path: '/about', label: 'About', icon: <FiInfo /> },
    { path: '/dashboard', label: 'Dashboard', icon: <FiUser /> },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                <FiCamera className="text-white text-xl" />
              </div>
              <span className="text-xl font-bold text-gray-800">VirtualTryOn</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    location.pathname === item.path
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  {item.icon}
                  <span className="font-medium">{item.label}</span>
                </Link>
              ))}
            </div>

            {/* Mobile menu button would go here */}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {children}
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-gray-600">
                © {new Date().getFullYear()} Virtual Try-On Studio. Final Year Project.
              </p>
            </div>
            <div className="flex space-x-4">
              <a href="/about" className="text-gray-600 hover:text-primary-600">About</a>
              <a href="/about#privacy" className="text-gray-600 hover:text-primary-600">Privacy</a>
              <a href="/about#terms" className="text-gray-600 hover:text-primary-600">Terms</a>
              <a href="/about#contact" className="text-gray-600 hover:text-primary-600">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
