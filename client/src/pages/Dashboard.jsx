import { useEffect, useState } from 'react';
import { api } from '../api.js';

const now = new Date();
const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
const emptyForm = { description: '', amount: '' };

export default function Dashboard() {
  const [month, setMonth] = useState(currentMonth);
  const [summary, setSummary] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [version, setVersion] = useState(0); // increase to reload the data

  useEffect(() => {
    if (!month) return;
    let ignore = false; // skips replies for a month no longer selected
    Promise.all([api(`/summary?month=${month}`), api(`/expenses?month=${month}`)])
      .then(([totals, list]) => {
        if (ignore) return;
        setSummary(totals);
        setExpenses(list);
      })
      .catch((err) => !ignore && setError(err.message));
    return () => {
      ignore = true;
    };
  }, [month, version]);

  function changeMonth(event) {
    setError('');
    setSummary(null);
    setExpenses([]);
    setMonth(event.target.value);
  }

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function addExpense(event) {
    event.preventDefault();
    setError('');
    setSaving(true);
    try {
      const body = { month, description: form.description, amount: Number(form.amount) };
      await api('/expenses', { method: 'POST', body });
      setForm(emptyForm);
      setVersion((v) => v + 1);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <h2>Dashboard</h2>
      <label>
        Month
        <input type="month" value={month} onChange={changeMonth} />
      </label>

      {summary && (
        <ul>
          <li><span>Collected</span><span>₹{summary.collected}</span></li>
          <li><span>Pending</span><span>₹{summary.pending}</span></li>
          <li><span>Spent</span><span>₹{summary.spent}</span></li>
          <li><strong>Net balance</strong><strong>₹{summary.net}</strong></li>
        </ul>
      )}

      <h2>Expenses</h2>
      <form onSubmit={addExpense}>
        <label>
          Description
          <input name="description" value={form.description} onChange={handleChange} required />
        </label>
        <label>
          Amount (₹)
          <input name="amount" type="number" min="0" value={form.amount} onChange={handleChange} required />
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        <button disabled={saving || !month}>{saving ? 'Adding…' : 'Add expense'}</button>
      </form>

      {expenses.length === 0 ? (
        <p>No expenses recorded for this month.</p>
      ) : (
        <ul>
          {expenses.map((expense) => (
            <li key={expense._id}>
              <span>{expense.description}</span>
              <span>₹{expense.amount}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}