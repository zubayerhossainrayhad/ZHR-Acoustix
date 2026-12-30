import mongoose from 'mongoose';

const make = (name, fields) =>
  mongoose.model(name, new mongoose.Schema(fields, { versionKey: false }));

export const User = make('User', {
  name: String,
  email: { type: String, unique: true, required: true },
  password: String, // empty for Google accounts
  admin: { type: Boolean, default: false },
});
export const Invoice = make('Invoice', {
  id: { type: String, unique: true },
  name: String,
  phone: String,
  email: String,
  items: String,
  total: { type: Number, min: 0 },
  due: String,
  paid: { type: Boolean, default: false },
});
export const Stock = make('Stock', {
  id: { type: Number, unique: true },
  name: String,
  price: Number,
  stock: { type: Number, min: 0 },
  level: { type: Number, min: 0 },
});
export const Lead = make('Lead', {
  id: { type: Number, unique: true },
  name: String,
  phone: String,
  interest: String,
  date: String,
  closed: Boolean,
});
export const Message = make('Message', {
  id: { type: Number, unique: true },
  name: String,
  email: String,
  topic: String,
  text: { type: String, maxlength: 2000 },
  reply: String,
  done: Boolean,
});
