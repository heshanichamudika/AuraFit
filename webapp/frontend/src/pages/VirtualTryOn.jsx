import { useState } from 'react'
import { FiUpload, FiImage, FiRefreshCw, FiDownload } from 'react-icons/fi'

const VirtualTryOn = () => {
  const [loading, setLoading] = useState(false)

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Virtual Try-On Studio</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Upload your photo and clothing item to see how it looks on you.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Upload Section */}
        <div className="space-y-6">
          <div className="card">
            <h3 className="text-xl font-semibold mb-4">1. Upload Person Photo</h3>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiUpload className="text-2xl text-primary-600" />
              </div>
              <p className="font-medium">Drag & drop or click to upload</p>
              <p className="text-sm text-gray-500 mt-1">JPEG or PNG, max 10MB</p>
            </div>
          </div>

          <div className="card">
            <h3 className="text-xl font-semibold mb-4">2. Upload Clothing Item</h3>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiImage className="text-2xl text-primary-600" />
              </div>
              <p className="font-medium">Drag & drop or click to upload</p>
              <p className="text-sm text-gray-500 mt-1">JPEG or PNG, max 10MB</p>
            </div>
          </div>

          <button className="btn-primary w-full py-3">
            {loading ? (
              <span className="flex items-center justify-center space-x-2">
                <FiRefreshCw className="animate-spin" />
                <span>Processing...</span>
              </span>
            ) : (
              'Generate Try-On'
            )}
          </button>
        </div>

        {/* Results Section */}
        <div className="card">
          <h3 className="text-xl font-semibold mb-4">3. Try-On Result</h3>
          <div className="aspect-square rounded-xl bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiImage className="text-3xl text-gray-400" />
              </div>
              <p className="text-gray-500">Your try-on result will appear here</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VirtualTryOn
