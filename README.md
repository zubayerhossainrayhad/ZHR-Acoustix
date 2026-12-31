# ZHR Acoustix
One website for a headphone business that imports and sells Sonora headphones.

## Live demo
- Website: https://zhr-acoustix.vercel.app
- The free backend sleeps when idle, so the first request can take about a minute.
- Customers can create an account or log in through the Login page.
- Admin login credentials are provided below.

## Admin Login
| Field | Value |
|---|---|
| Email | `admin@zhr.test` |
| Password | `zubayerhossainrayhad000@` |

## Who faces the five problems, and why they are critical
| Problem | Who faces it | Why it is critical |
|---|---|---|
| Customers pay late | Owner | Much of the business runs on pay later, so late money delays the next import |
| Stock runs out | Stock keeper | An empty shelf means a lost sale |
| Sales do not cover costs | Owner | A price set too low makes a loss on import, delivery and fixed costs |
| Leads are forgotten | Sales staff | An interested buyer who gets no call buys elsewhere |
| Complaints are missed | Support staff | An unanswered customer does not come back |

## How the website solves them, with one test each
| Solution | How to test |
|---|---|
| **Cash flow:** invoices with due date, overdue and owed totals, email reminder | Admin > Cash flow: the demo invoice shows Overdue |
| **Inventory:** orders reduce stock, warning at the reorder level | Admin > Inventory: an item at or below level 5 shows Reorder |
| **Pricing:** selling price and break-even calculator | Admin > Pricing: cost 9000, delivery 500, fixed 40000, margin 24 gives Tk 12,500 and 14 units |
| **Leads:** follow-up date for every lead | Admin > Leads: add a lead dated today, it appears under Follow up |
| **Complaints:** Use Gemini AI to generate AI-powered complaint reply drafts. | Send "My headphone is broken" on the Contact page, then open Admin > Complaints and test the AI reply feature. |

## Stack and tools
| Tool | Used for |
|---|---|
| React, Vite | Buyer website and admin panel |
| Node.js, Express | API |
| MongoDB Atlas, Mongoose | Database |
| JWT, bcrypt | Login and password hashing |
| Google Sign-In | Allows customers to sign in or register using their Google account.|
| Vercel, Render | Hosting the frontend and backend |

**AI use:** Claude was used as a development assistant to support code implementation, documentation, and image editing. While I have experience with React, I am currently developing my backend skills with Node.js. Claude helped me understand and implement backend functionality. 

## Run locally (Node 22 or newer)
    cd backend
    npm install
    cp .env.example .env      # fill in the values (Windows: copy)
    npm run seed              # demo data, deletes old stock, invoices, leads and messages
    npm run dev

In a second terminal:

    cd frontend
    npm install
    cp .env.example .env
    npm run dev               # http://localhost:5173

## Deploy
- **Render (backend):** root directory `backend`, build `npm install`, start `npm start`. Add the values from `.env.example`.
- **Vercel (frontend):** root directory `frontend`, add `VITE_API_URL` with the Render address.
- Set `FRONTEND_URL` on Render to the Vercel address, without a `/` at the end.

## Credits
- AI Assistance: Claude Sonnet 5.6 was used for code assistance, backend learning, documentation.
- Product photos: Unsplash. Some show headphones from other brands and are used only as demo pictures.
- Fonts: Google Fonts.
- Product names, prices and reviews are demo content.

## Limitations
- Online payment (bKash, Nagad, card) is not connected.
- Cart, saved items and pricing inputs stay in the browser.
- Reminders and replies open in the user's email app and are not sent by the website.

## What we would build next
- Integrate online payments through bKash, Nagad and cards.
- AI-powered NID verification to verify customer identity and reduce fake registrations.