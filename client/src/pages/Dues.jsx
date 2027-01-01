import { useEffect, useState } from 'react';
import { api } from '../api.js';

const now = new Date();
const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

export default function Dues() {
  const [month, setMonth] = useState(currentMonth);
  const [dues, setDues] = useState([]);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [version, setVersion] = useState(0); // increase to reload the list

  useEffect(() => {
    if (!month) return;
    let ignore = false; // skips replies for a month no longer selected
    api(`/dues?month=${month}`)
      .then((data) => !ignore && setDues(data))
      .catch((err) => !ignore && setError(err.message));
    return () => {
      ignore = true;
    };
  }, [month, version]);

  async function save(path, options) {
    setError('');
    setBusy(true);
    try {
      await api(path, options);
      setVersion((v) => v + 1);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  function changeMonth(event) {
    setError('');
    setDues([]);
    setMonth(event.target.value);
  }

  return (
    <>
      <h2>Dues</h2>
      <label>
        Month
        <input type="month" value={month} onChange={changeMonth} />
      </label>
      <p>
        <button
          disabled={busy || !month}
          onClick={() => save('/dues/generate', { method: 'POST', body: { month } })}
        >
          Generate dues
        </button>
      </p>
      {error && <p className="error" role="alert">{error}</p>}
      {dues.length === 0 ? (
        <p>No dues for this month yet.</p>
      ) : (
        <ul>
          {dues.map((due) => (
            <li key={due._id}>
              <span>{due.flat?.number}: ₹{due.amount} ({due.paid ? 'Paid' : 'Unpaid'})</span>
              <button
                disabled={busy}
                onClick={() => save(`/dues/${due._id}`, { method: 'PATCH', body: { paid: !due.paid } })}
              >
                {due.paid ? 'Mark unpaid' : 'Mark paid'}
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}