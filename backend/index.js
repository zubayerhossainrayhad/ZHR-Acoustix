import express from 'express';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import cors from 'cors';
import dns from 'node:dns';
import { OAuth2Client } from 'google-auth-library';
import { auth, sign } from './auth.js';
import { User, Invoice, Stock, Lead, Message } from './models.js';

dns.setServers(['8.8.8.8', '1.1.1.1']);

const { MONGO_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD, PORT = 5000 } = process.env;
if (!MONGO_URI || !JWT_SECRET) throw new Error('Set MONGO_URI and JWT_SECRET in backend/.env');

const app = express();
app.use(cors({ origin: (process.env.FRONTEND_URL || 'http://localhost:5173').split(',') }));
app.use(express.json({ limit: '50kb' }));

const day = (n) => new Date(Date.now() + n * 864e5).toLocaleDateString('en-CA');
const reply = (res, u) =>
  res.json({ token: sign(u), user: { name: u.name, email: u.email, admin: u.admin } });

app.post('/api/auth/register', async (req, res) => {
  const email = String(req.body.email).trim().toLowerCase();
  const password = String(req.body.password);
  if (password.length < 6 || email === ADMIN_EMAIL?.toLowerCase() || (await User.exists({ email })))
    return res.status(400).json({ message: 'This account cannot be created.' });
  reply(
    res,
    await User.create({
      name: String(req.body.name),
      email,
      password: await bcrypt.hash(password, 10),
    }),
  );
});

app.post('/api/auth/login', async (req, res) => {
  const user = await User.findOne({ email: String(req.body.email).trim().toLowerCase() });
  if (!user?.password || !(await bcrypt.compare(String(req.body.password), user.password)))
    return res.status(401).json({ message: 'Wrong email or password.' });
  reply(res, user);
});

// Google login: the server checks Google's token itself
const google = new OAuth2Client();
app.post('/api/auth/google', async (req, res) => {
  const audience = process.env.GOOGLE_CLIENT_ID;
  if (!audience) return res.status(400).json({ message: 'Google login is not set up.' });
  const ticket = await google.verifyIdToken({ idToken: String(req.body.credential), audience });
  const { email, name, email_verified } = ticket.getPayload();
  if (!email_verified) return res.status(401).json({ message: 'Google email is not verified.' });
  const mail = email.toLowerCase();
  const user = await User.findOneAndUpdate(
    { email: mail },
    { $set: { admin: mail === ADMIN_EMAIL?.toLowerCase() }, $setOnInsert: { name } },
    { upsert: true, new: true },
  );
  reply(res, user);
});

// Contact page: anyone can send a message
app.post('/api/messages', async (req, res) => {
  const { name, email, topic, text } = req.body;
  await Message.create({ id: Date.now(), name, email, topic, text, done: false });
  res.status(201).json({});
});

// Orders: the server takes the price from the database and reduces stock
app.post('/api/orders', auth(), async (req, res) => {
  const { items, name, phone, method, days } = req.body;
  const taken = [];
  for (const item of Array.isArray(items) ? items : []) {
    const qty = Math.floor(Number(item.qty));
    const product =
      qty > 0 &&
      (await Stock.findOneAndUpdate(
        { id: Number(item.id), stock: { $gte: qty } },
        { $inc: { stock: -qty } },
      ));
    if (!product) {
      for (const t of taken) await Stock.updateOne({ id: t.id }, { $inc: { stock: t.qty } });
      return res.status(400).json({ message: 'Not enough stock.' });
    }
    taken.push({ id: product.id, name: product.name, price: product.price, qty });
  }
  if (!taken.length) return res.status(400).json({ message: 'Your cart is empty.' });
  const wait = method === 'Pay later' ? ([7, 15, 30].includes(days) ? days : 7) : 5;
  const invoice = await Invoice.create({
    id: 'INV-' + Date.now(),
    name,
    phone,
    email: req.user.email,
    items: taken.map((t) => `${t.name} × ${t.qty}`).join(', ') + ` (${method})`,
    total: taken.reduce((s, t) => s + t.price * t.qty, 0),
    due: day(wait),
  });
  res.status(201).json(invoice);
});

app.get('/api/invoices', auth(), async (req, res) =>
  res.json(await Invoice.find(req.user.admin ? {} : { email: req.user.email }).sort({ _id: -1 })),
);
app.post('/api/invoices', auth(true), async (req, res) =>
  res.status(201).json(await Invoice.create({ ...req.body, id: 'INV-' + Date.now(), paid: false })),
);
app.put('/api/invoices/:id/paid', auth(true), async (req, res) => {
  await Invoice.updateOne({ id: String(req.params.id) }, { paid: true });
  res.json({});
});

// AI reply for complaints (Gemini). Only the message text is sent to Google.
app.post('/api/ai-reply', auth(true), async (req, res) => {
  const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': process.env.GEMINI_API_KEY || '',
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [
            {
              text: 'You write short, polite replies for ZHR Acoustix, a headphone shop. Reply in the language of the customer. Do not promise refunds or dates. Return only the reply.',
            },
          ],
        },
        contents: [{ parts: [{ text: String(req.body.text).slice(0, 2000) }] }],
      }),
    },
  );
  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('');
  if (!text) {
    console.error(data.error?.message);
    return res.status(502).json({ message: 'AI reply failed. Use the draft reply.' });
  }
  res.json({ reply: text });
});

// Admin lists: stock, leads, messages
for (const [path, Model] of Object.entries({ stock: Stock, leads: Lead, messages: Message })) {
  app.get(`/api/${path}`, auth(true), async (req, res) =>
    res.json(await Model.find().sort({ id: path === 'stock' ? 1 : -1 })),
  );
  app.put(`/api/${path}/:id`, auth(true), async (req, res) => {
    const { _id, ...data } = req.body;
    await Model.updateOne({ id: Number(req.params.id) }, data, {
      upsert: true,
      runValidators: true,
    });
    res.json({});
  });
}

app.use((err, req, res, next) =>
  res.status(400).json({ message: 'Request failed. Check the values.' }),
);

await mongoose.connect(MONGO_URI);
if (ADMIN_EMAIL && ADMIN_PASSWORD)
  await User.updateOne(
    { email: ADMIN_EMAIL.toLowerCase() },
    { name: 'Admin', admin: true, password: await bcrypt.hash(ADMIN_PASSWORD, 10) },
    { upsert: true },
  );
app.listen(PORT, () => console.log('API running on port ' + PORT));