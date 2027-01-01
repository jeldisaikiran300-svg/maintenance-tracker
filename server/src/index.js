import 'dotenv/config';
import mongoose from 'mongoose';
import { app } from './app.js';
import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);

if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is missing');
await mongoose.connect(process.env.MONGO_URI);
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`API running on port ${port}`));
