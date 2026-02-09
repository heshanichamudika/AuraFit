// NotFound.jsx
import { Link } from 'react-router-dom'

const NotFound = () => (
  <div className="text-center py-16">
    <h1 className="text-9xl font-bold text-gray-300">404</h1>
    <h2 className="text-3xl font-bold text-gray-900 mt-4">Page Not Found</h2>
    <p className="text-gray-600 mt-2 mb-8">The page you're looking for doesn't exist.</p>
    <Link to="/" className="btn-primary">Go Back Home</Link>
  </div>
)
export default NotFound
