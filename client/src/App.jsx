import { useState } from 'react';
import Login from './pages/Login.jsx';
import Flats from './pages/Flats.jsx';
import Dues from './pages/Dues.jsx';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [page, setPage] = useState('flats');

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
      <nav>
        <button onClick={() => setPage('flats')}>Flats</button>{' '}
        <button onClick={() => setPage('dues')}>Dues</button>{' '}
        <button onClick={logout}>Log out</button>
      </nav>
      {page === 'flats' ? <Flats /> : <Dues />}
    </main>
  );
}