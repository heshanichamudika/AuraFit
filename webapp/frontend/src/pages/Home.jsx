import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowRight, FiCheckCircle, FiZap, FiUsers } from 'react-icons/fi'

const Home = () => {
  const features = [
    {
      icon: <FiZap className="text-2xl" />,
      title: 'AI-Powered',
      description: 'Advanced AI models for realistic try-on experience',
    },
    {
      icon: <FiCheckCircle className="text-2xl" />,
      title: 'Easy to Use',
      description: 'Simple upload process with instant results',
    },
    {
      icon: <FiUsers className="text-2xl" />,
      title: 'Community Gallery',
      description: 'Share and explore fashion inspiration',
    },
  ]

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-12">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-bold text-gray-900 mb-6"
        >
          Try Before You{' '}
          <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
            Buy
          </span>
        </motion.h1>
        
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          Experience the future of online shopping with AI-powered virtual clothing try-on.
          Upload your photo and see how clothes look on you instantly.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/try-on" className="btn-primary flex items-center justify-center space-x-2">
            <span>Start Trying Now</span>
            <FiArrowRight />
          </Link>
          <Link to="/try-on" className="btn-secondary">
            Quick Demo
          </Link>
        </div>
      </section>

      {/* Features */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-10">Why Choose Virtual Try-On?</h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card text-center"
            >
              <div className="w-14 h-14 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-primary-600">{feature.icon}</div>
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl font-bold text-primary-700">1,000+</div>
            <div className="text-gray-600">Try-Ons Completed</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary-700">99%</div>
            <div className="text-gray-600">Accuracy Rate</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary-700">50+</div>
            <div className="text-gray-600">Clothing Items</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary-700">30s</div>
            <div className="text-gray-600">Average Processing</div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Shopping Experience?</h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          Join thousands of users who are already experiencing the future of fashion with our virtual try-on technology.
        </p>
        <Link to="/try-on" className="btn-primary text-lg px-8 py-3">
          Get Started Free
        </Link>
      </section>
    </div>
  )
}

export default Home
