import 'dotenv/config';
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import request from 'supertest';
import { app } from '../src/app.js';
import { User, Flat, Due, Expense } from '../src/models.js';

// A fixed local test database, so real data is never touched.
const TEST_DB = 'mongodb://127.0.0.1:27017/maintenance_test';
const month = '2027-01';
let auth;

before(async () => {
  process.env.JWT_SECRET = 'test-secret';
  await mongoose.connect(process.env.MONGO_URI, { dbName: 'maintenance_test' });
  await Promise.all([User, Flat, Due, Expense].map((m) => m.deleteMany({})));
  await Promise.all([User, Flat, Due, Expense].map((m) => m.syncIndexes()));
  await User.create({ email: 'test@example.com', passwordHash: await bcrypt.hash('secret123', 4) });
  const res = await request(app).post('/api/login')
    .send({ email: 'test@example.com', password: 'secret123' });
  auth = { Authorization: `Bearer ${res.body.token}` };
});

after(() => mongoose.disconnect());

const get = (path) => request(app).get(path).set(auth);
const post = (path, body) => request(app).post(path).set(auth).send(body);

test('rejects a wrong password and a missing token', async () => {
  const login = await request(app).post('/api/login')
    .send({ email: 'test@example.com', password: 'wrong' });
  assert.equal(login.status, 401);
  assert.equal((await request(app).get('/api/flats')).status, 401);
});

test('adds a flat once and rejects duplicates and bad fees', async () => {
  const flat = { number: '101', owner: 'Test Owner', monthlyFee: 1500 };
  assert.equal((await post('/api/flats', flat)).status, 201);
  assert.equal((await post('/api/flats', flat)).status, 409);
  assert.equal((await post('/api/flats', { ...flat, number: '102', monthlyFee: -1 })).status, 400);
});

test('generates dues once per month', async () => {
  assert.equal((await post('/api/dues/generate', { month })).body.created, 1);
  assert.equal((await post('/api/dues/generate', { month })).body.created, 0);
  assert.equal((await post('/api/dues/generate', { month: 'bad' })).status, 400);
});

test('summary reflects a payment and an expense', async () => {
  const [due] = (await get(`/api/dues?month=${month}`)).body;
  const paid = await request(app).patch(`/api/dues/${due._id}`).set(auth).send({ paid: true });
  assert.equal(paid.status, 200);
  await post('/api/expenses', { month, description: 'Lift repair', amount: 500 });
  assert.deepEqual((await get(`/api/summary?month=${month}`)).body,
    { collected: 1500, pending: 0, spent: 500, net: 1000 });
}); 