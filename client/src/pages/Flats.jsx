import { useEffect, useState } from 'react';
import { api } from '../api.js';

const emptyForm = { number: '', owner: '', monthlyFee: '' };

export default function Flats() {
  const [flats, setFlats] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api('/flats')
      .then(setFlats)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSaving(true);
    try {
      const body = { ...form, monthlyFee: Number(form.monthlyFee) };
      const flat = await api('/flats', { method: 'POST', body });
      setFlats((current) =>
        [...current, flat].sort((a, b) => a.number.localeCompare(b.number)),
      );
      setForm(emptyForm);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <h2>Flats</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Flat number
          <input name="number" value={form.number} onChange={handleChange} required />
        </label>
        <label>
          Owner
          <input name="owner" value={form.owner} onChange={handleChange} required />
        </label>
        <label>
          Monthly fee (₹)
          <input name="monthlyFee" type="number" min="0" value={form.monthlyFee} onChange={handleChange} required />
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        <button disabled={saving}>{saving ? 'Adding…' : 'Add flat'}</button>
      </form>

      {loading ? (
        <p>Loading flats…</p>
      ) : flats.length === 0 ? (
        <p>No flats yet. Add your first one with the form.</p>
      ) : (
        <ul>
          {flats.map((flat) => (
            <li key={flat._id}>
              <span>{flat.number}, {flat.owner}</span>
              <span>₹{flat.monthlyFee}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
