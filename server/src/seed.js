import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { User } from './models.js';
import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);

const { MONGO_URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (!ADMIN_EMAIL || !ADMIN_PASSWORD) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD');
await mongoose.connect(MONGO_URI);
await User.updateOne(
  { email: ADMIN_EMAIL.toLowerCase() },
  { passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 10) },
  { upsert: true },
);
console.log('Admin ready');
await mongoose.disconnect();
