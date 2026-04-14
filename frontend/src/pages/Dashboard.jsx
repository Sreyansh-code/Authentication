import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', textAlign: 'center' }}>
      <h2>Dashboard</h2>
      <p>Welcome! You have successfully logged in.</p>
      
      <div style={{ padding: '20px', background: '#f4f4f4', borderRadius: '8px', margin: '20px 0' }}>
        <strong>Secure Data:</strong> This page is protected by a PrivateRoute. Only authenticated users with a valid JWT can see this.
      </div>
      
      <button onClick={handleLogout} style={{ background: '#dc3545', color: 'white', padding: '10px 20px', border: 'none', cursor: 'pointer', borderRadius: '4px' }}>
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
