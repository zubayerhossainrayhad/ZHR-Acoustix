// Adds demo data. It deletes old stock, invoices, leads and messages first.
import mongoose from 'mongoose';
import { readFileSync } from 'node:fs';
import { Invoice, Stock, Lead, Message } from './models.js';
import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);

const products = JSON.parse(readFileSync(new URL('./products.json', import.meta.url)));
const day = (n) => new Date(Date.now() + n * 864e5).toLocaleDateString('en-CA');
await mongoose.connect(process.env.MONGO_URI);
await Promise.all([Invoice, Stock, Lead, Message].map((m) => m.deleteMany()));
await Stock.create(
  products.map((p, i) => ({
    id: p.id,
    name: p.name,
    price: p.price,
    stock: [3, 14, 2, 9, 20, 5][i % 6],
    level: 5,
  })),
);
await Invoice.create({
  id: 'INV-DEMO',
  name: 'Demo Customer',
  phone: 'demo-number',
  email: 'demo@example.com',
  items: 'Sonora Studio × 1',
  total: 22900,
  due: day(-4),
});
await Lead.create({
  id: 1,
  name: 'Demo Lead',
  phone: 'demo-number',
  interest: 'Sonora Air',
  date: day(0),
  closed: false,
});
await Message.create({
  id: 1,
  name: 'Demo Buyer',
  email: 'demo@example.com',
  text: 'My headphone arrived broken, I want a refund.',
  done: false,
});
console.log('Demo data added');
await mongoose.disconnect();
