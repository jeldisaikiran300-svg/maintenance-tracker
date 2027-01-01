import { Router } from 'express';
import { Flat, Due, Expense } from './models.js';
import { summarize } from './summary.js';

export const router = Router();

function requireMonth(req, res, next) {
  const value = req.query.month ?? req.body?.month;
  if (typeof value !== 'string' || !/^\d{4}-(0[1-9]|1[0-2])$/.test(value)) {
    return res.status(400).json({ error: 'month must be YYYY-MM' });
  }
  req.month = value;
  next();
}

router.get('/flats', async (req, res) => {
  res.json(await Flat.find().sort('number'));
});

router.post('/flats', async (req, res) => {
  const { number, owner, monthlyFee } = req.body ?? {};
  res.status(201).json(await Flat.create({ number, owner, monthlyFee }));
});

router.post('/dues/generate', requireMonth, async (req, res) => {
  const flats = await Flat.find();
  if (!flats.length) return res.status(400).json({ error: 'Add a flat first' });
  const result = await Due.bulkWrite(flats.map((flat) => ({
    updateOne: {
      filter: { flat: flat._id, month: req.month },
      update: { $setOnInsert: { amount: flat.monthlyFee, paid: false } },
      upsert: true,
    },
  })));
  res.status(201).json({ created: result.upsertedCount });
});

router.get('/dues', requireMonth, async (req, res) => {
  res.json(await Due.find({ month: req.month }).populate('flat'));
});

router.patch('/dues/:id', async (req, res) => {
  const { paid } = req.body ?? {};
  if (typeof paid !== 'boolean') {
    return res.status(400).json({ error: 'paid must be true or false' });
  }
  const due = await Due.findByIdAndUpdate(
    req.params.id,
    { paid, paidAt: paid ? new Date() : null },
    { new: true },
  );
  if (!due) return res.status(404).json({ error: 'Due not found' });
  res.json(due);
});

router.get('/expenses', requireMonth, async (req, res) => {
  res.json(await Expense.find({ month: req.month }));
});

router.post('/expenses', async (req, res) => {
  const { month, description, amount } = req.body ?? {};
  res.status(201).json(await Expense.create({ month, description, amount }));
});

router.get('/summary', requireMonth, async (req, res) => {
  const [dues, expenses] = await Promise.all([
    Due.find({ month: req.month }),
    Expense.find({ month: req.month }),
  ]);
  res.json(summarize(dues, expenses));
});
