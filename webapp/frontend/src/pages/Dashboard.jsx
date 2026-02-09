// Dashboard.jsx
const Dashboard = () => (
  <div className="space-y-8">
    <div className="text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">Dashboard</h1>
    </div>
    <div className="grid md:grid-cols-3 gap-6">
      <div className="card text-center">
        <div className="text-3xl font-bold text-primary-600">12</div>
        <div>Total Try-Ons</div>
      </div>
      <div className="card text-center">
        <div className="text-3xl font-bold text-primary-600">8</div>
        <div>Saved Outfits</div>
      </div>
      <div className="card text-center">
        <div className="text-3xl font-bold text-primary-600">95%</div>
        <div>Success Rate</div>
      </div>
    </div>
  </div>
)
export default Dashboard
