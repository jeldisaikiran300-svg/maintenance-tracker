import { useState } from 'react';
import Login from './pages/Login.jsx';
import Flats from './pages/Flats.jsx';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));

  function handleLogin(newToken) {
    localStorage.setItem('token', newToken);
    setToken(newToken);
  }

  function logout() {
    localStorage.removeItem('token');
    setToken(null);
  }

  if (!token) return <Login onLogin={handleLogin} />;

  return (
    <main className="card">
      <h1>Maintenance Tracker</h1>
      <button onClick={logout}>Log out</button>
      <Flats />
    </main>
  );
}
