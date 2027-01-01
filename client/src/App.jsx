import { useState } from 'react';
import Login from './pages/Login.jsx';
import Flats from './pages/Flats.jsx';
import Dues from './pages/Dues.jsx';
import Dashboard from './pages/Dashboard.jsx';

const pages = { Dashboard, Flats, Dues };

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [page, setPage] = useState('Dashboard');
  const Page = pages[page];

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
        {Object.keys(pages).map((name) => (
          <button key={name} onClick={() => setPage(name)} aria-current={page === name}>
            {name}
          </button>
        ))}
        <button onClick={logout}>Log out</button>
      </nav>
      <Page />
    </main>
  );
}