# 🔧 FixMate

A full-stack platform for booking smart device and home appliance repair services. Customers pay only after the job is completed.

## Live URL
- **Live Client Website:** [https://fixmate-client-side.vercel.app/](https://fixmate-client-side.vercel.app/)
- **Live Server API:** [https://fixmate-server-side.vercel.app](https://fixmate-server-side.vercel.app)

## Why FixMate?

**The problem:** It is hard to find a trustworthy repair technician. After handing over a device, customers often don't know what is happening with it, and may have to pay before any work is done. Skilled technicians also lack a structured place to show their services and manage jobs.

**The solution:** FixMate connects customers with verified technicians for repairing phones, laptops, ACs, refrigerators, TVs, washing machines and electrical wiring.

**Who it helps**
- **Customers** find a service, send a request, track the job, and pay only after it is completed.
- **Technicians** list their services and manage incoming jobs in one place.
- **Admins** approve services and keep the platform in order.

## Key Features

**Customer**
- Search, filter and sort services
- Send, track and cancel repair requests
- Pay with Stripe and view payment history

**Technician**
- Add, edit and delete services, and set availability
- Accept or reject requests and update job status
- Set the final bill

**Admin**
- Approve or reject services
- Manage user roles
- Monitor bookings, transactions and revenue

**Security**
- BetterAuth authentication
- JWT-protected APIs with role-based access

## Job Status Flow

`requested → accepted → in-progress → completed → paid`

A requested job can also be rejected or cancelled.

## Tech Stack and Packages

- **Client:** next, react, react-dom, typescript, tailwindcss, better-auth, lucide-react, sonner
- **Server:** express, mongodb, jsonwebtoken, cors, dotenv, stripe
- **Services:** Stripe (test mode), ImgBB

## Run Locally

```bash
git clone https://github.com/koli0067/fixmate-client
cd fixmate-client
npm install
npm run dev
```

Open http://localhost:3000. Create a `.env.local` file with the required keys first.

## Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | mimi@gmail.com | Mim2027@ |

**Customer / Technician:** Create your own account from the Sign Up page.
