# ZHR Acoustix AdminFrontend

## Setup
1. Put this folder in `src/`.
2. In `src/main.jsx` add `import Root from './AdminFrontend/Root.jsx';` and replace `<App />` with `<Root />`.
3. `npm run dev`, then open `/login`. The admin account opens `/admin`; other emails are buyers.

## Five problems and a test for each
- Cash flow: add an invoice with "Due in days" 0; it becomes Overdue the next day. The demo invoice is already overdue.
- Inventory: press "Sold 1" until stock reaches the reorder level; a warning appears.
- Pricing: cost 9000 + 500, margin 24, fixed 40000 gives price Tk 12,500 and break-even 14 units.
- Leads: add a lead dated today; it shows "Follow up".
- Complaints: send "My headphone is broken" on the Contact page; it shows as Damaged product.

## Limits (frontend only)
Data stays in one browser. The admin check runs in the browser, so it is not real security.
Store orders do not reduce stock yet. Replies are keyword templates. Code written with AI help.
