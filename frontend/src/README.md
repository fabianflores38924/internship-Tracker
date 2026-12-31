# Internship Tracker

A full-stack web app for keeping track of internship applications in one place. Sign up, add every application you send, and update its status as you move from applying to interviewing to an offer.

> 🚧 Actively being built. See **Coming next** below.

## Tech stack

- **Frontend:** React (Vite), JavaScript, CSS
- **Backend:** Supabase
  - Authentication (email and password)
  - PostgreSQL database
  - Row-level security, so each user can only read and change their own data

## Features (working now)

- **Accounts:** sign up, log in and log out. You stay logged in after a refresh.
- **Add applications** with company, role and status (Applied, Interviewing, Offer, Rejected).
- **Edit inline:** click any card to change its company or role. Changes save when you click away, and status saves as soon as you pick it.
- **Delete** applications.
- **Cloud storage:** everything saves to the database, so your data is there on any device.
- **Private by user:** database security rules make sure you only ever see your own applications.
- **Filter by status,** with a count for each status so you can see your whole search at a glance.

## Coming next

- [ ] Search by company and sort (newest, A–Z)
- [ ] Kanban board view
- [ ] Cleaner layout, on-page messages and mobile support
- [ ] Deploy so anyone can use it
- [ ] AI chat assistant that can answer questions about your applications
- [ ] AI job-posting parser: paste a posting and it fills in the company and role for you
- [ ] Tests and automatic checks with GitHub Actions

## Run it locally

You'll need [Node.js](https://nodejs.org/) and a free [Supabase](https://supabase.com/) project.

1. Clone the repo and install:

   ```bash
   git clone https://github.com/fabianflores38924/internship-Tracker.git
   cd internship-Tracker/frontend
   npm install
   ```

2. In Supabase, create a table called `applications` with these columns:

   - `id` (int8, primary key)
   - `created_at` (timestamptz)
   - `company` (text)
   - `role` (text)
   - `status` (text, default `Applied`)
   - `user_id` (uuid, default `auth.uid()`)

   Then turn on row-level security and add policies so users can only select, insert, update and delete their own rows.

3. Create a file called `frontend/.env.local` with your project's values (found in Supabase under **Connect**):

   ```
   VITE_SUPABASE_URL=your-project-url
   VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
   ```

4. Start the app:
   ```bash
   npm run dev
   ```
   Then open the address it prints (usually http://localhost:5173).

## Author

Built by Fabian Flores, a computer science student at Hunter College.
[GitHub](https://github.com/fabianflores38924) · [LinkedIn](https://www.linkedin.com/in/fabian-flores-206452233)
