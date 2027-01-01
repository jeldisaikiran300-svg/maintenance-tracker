import mongoose from 'mongoose';

const { Schema, model } = mongoose;
const month = { type: String, required: true, match: /^\d{4}-(0[1-9]|1[0-2])$/ };
const amount = { type: Number, required: true, min: 0 };

export const User = model('User', new Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
}));

export const Flat = model('Flat', new Schema({
  number: { type: String, required: true, unique: true, trim: true },
  owner: { type: String, required: true, trim: true },
  monthlyFee: amount,
}));

const dueSchema = new Schema({
  flat: { type: Schema.Types.ObjectId, ref: 'Flat', required: true },
  month,
  amount,
  paid: { type: Boolean, default: false },
  paidAt: Date,
});
dueSchema.index({ flat: 1, month: 1 }, { unique: true });
export const Due = model('Due', dueSchema);

export const Expense = model('Expense', new Schema({
  month,
  description: { type: String, required: true, trim: true },
  amount,
}));
