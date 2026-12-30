# ZHR Acoustix
One website for a headphone business that imports and sells Sonora headphones.

## Live demo
https://zhr-acoustix.vercel.app
(First load may take about a minute.)

## Run locally (Node 22, MongoDB Atlas)
    cd backend && npm install && cp .env.example .env   # fill in the values
    npm run seed      # demo data (deletes old stock, invoices, leads, messages)
    npm run dev
    cd ../frontend && npm install && cp .env.example .env && npm run dev

## Deploy
- Backend on Render: root directory `backend`, build `npm install`, start `npm start`, add the values of .env.example.
- Frontend on Vercel or Netlify: root directory `frontend`, build `npm run build`, output `dist`, add VITE_API_URL and VITE_GOOGLE_CLIENT_ID.
- Set FRONTEND_URL on Render to the frontend address, and add that address to the Google client's JavaScript origins.
The free backend sleeps when idle, so the first request can take about a minute.

## Five problems
| Who and why it matters | Solution | Test example |
|---|---|---|
| Owner: late pay-later money blocks the next import | Invoices, overdue and owed totals | The demo invoice shows Overdue |
| Stock keeper: empty stock loses sales | Orders reduce stock, reorder warning | Sonora Air (3, level 5) is listed |
| Owner: a low price makes a loss | Price and break-even calculator | 9000 + 500, margin 24, fixed 40000: price 12500, 14 units |
| Sales: a forgotten lead is a lost sale | Leads with follow-up date | The demo lead shows Follow up |
| Support: a missed complaint loses a customer | Keyword detection and draft reply | Send "broken headphone" on Contact |

## Stack and AI
React, Vite, Express, MongoDB (Mongoose), JWT, bcrypt, Google Sign-In. Claude (AI) helped write the code and README and made the background removal. The site itself uses keyword rules, not an AI model.

## Credits
Product photos: Unsplash. Fonts: Google Fonts. Model photos: supplied by the team (add their source here).

## Limitations and next
Online payment is not connected. Pricing inputs stay in the browser. Reminders and replies open in the user's email app. Next: bKash, email sending, size and colour stock.
