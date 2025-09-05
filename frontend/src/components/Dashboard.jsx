const Dashboard = ({ user, onLogout }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden w-full max-w-md">
      <div className="bg-blue-600 text-white p-6 text-center">
        <i className="fas fa-user-circle text-3xl mb-2"></i>
        <h2 className="text-2xl font-bold">Welcome to Dashboard</h2>
        <p className="opacity-90">Hello, {user.name}!</p>
      </div>
      
      <div className="p-6">
        <div className="bg-gray-100 p-4 rounded-lg mb-4">
          <h3 className="text-lg font-semibold mb-2">User Information</h3>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
        
        <button
          onClick={onLogout}
          className="w-full bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;