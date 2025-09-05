import { useState, useEffect } from 'react';
import AuthForm from './components/AuthForm';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('token');
    if (token) {
      // In a real app, you would verify the token with your backend
      setIsAuthenticated(true);
      // For demo purposes, we'll set a mock user
      setUser({
        name: 'John Doe',
        email: 'john@example.com'
      });
    }
  }, []);

  const toggleForm = () => {
    setIsLogin(!isLogin);
  };

  const handleAuthSuccess = (data) => {
    setIsAuthenticated(true);
    setUser(data.user);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      {isAuthenticated ? (
        <Dashboard user={user} onLogout={handleLogout} />
      ) : (
        <AuthForm 
          isLogin={isLogin} 
          toggleForm={toggleForm} 
          onAuthSuccess={handleAuthSuccess} 
        />
      )}
    </div>
  );
}

export default App;