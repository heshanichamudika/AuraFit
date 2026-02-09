// Gallery.jsx
const Gallery = () => (
  <div className="space-y-8">
    <div className="text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">Community Gallery</h1>
      <p className="text-gray-600 max-w-2xl mx-auto">
        Explore virtual try-on results from our community.
      </p>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1,2,3,4,5,6].map(i => (
        <div key={i} className="card">
          <div className="aspect-square bg-gray-200 rounded-lg mb-4"></div>
          <h3 className="font-semibold">Outfit #{i}</h3>
        </div>
      ))}
    </div>
  </div>
)
export default Gallery
