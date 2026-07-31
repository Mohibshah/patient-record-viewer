# Patient Record Viewer (React + Supabase)

A small end-to-end app: staff log in, then view/add/delete patient records.
Built to practice exactly what an EHR-style role needs: React frontend + Supabase auth/database + GitHub workflow init .

## What it does
- Sign up / sign in with Supabase Auth
- View a list of patients (fetched from a Supabase Postgres table)
- Add a new patient
- Delete a patient
- Row Level Security so only logged-in users can see/edit data

---

## Step 1 — Create your Supabase project
1. Go to https://supabase.com and sign up (free tier is fine)
2. Click "New Project", give it a name, set a database password (save it somewhere)
3. Wait ~2 minutes for it to spin up

## Step 2 — Create the patients table
In your Supabase project, go to **SQL Editor** and run this:

```sql
create table patients (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  age int,
  condition text,
  created_at timestamp with time zone default now()
);

-- Enable Row Level Security
alter table patients enable row level security;

-- Policy: any logged-in (authenticated) user can read patients
create policy "Authenticated users can view patients"
on patients for select
to authenticated
using (true);

-- Policy: any logged-in user can insert patients
create policy "Authenticated users can insert patients"
on patients for insert
to authenticated
with check (true);

-- Policy: any logged-in user can delete patients
create policy "Authenticated users can delete patients"
on patients for delete
to authenticated
using (true);
```

This is intentionally simple (any logged-in user sees all patients). In a real EHR
app you'd scope this further, e.g. `using (assigned_staff_id = auth.uid())` so staff
only see their assigned patients. **Be ready to say this in the interview** — it shows
you understand RLS isn't just "on/off," it's row-level rules.

## Step 3 — Get your API keys
In Supabase: **Project Settings > API**
- Copy the **Project URL**
- Copy the **anon public key**

## Step 4 — Set up the project locally
```bash
cd patient-viewer
npm install
cp .env.example .env
```
Open `.env` and paste in your Project URL and anon key.

## Step 5 — Run it
```bash
npm run dev
```
Open the local URL it gives you (usually http://localhost:5173). Sign up with an email/password, then sign in, then try adding and deleting patients.

## Step 6 — Push to your own GitHub
```bash
git init
git add .
git commit -m "Initial commit: patient record viewer with React + Supabase"
```
Then create a new repo on GitHub (via the website), and:
```bash
git remote add origin https://github.com/YOUR_USERNAME/patient-record-viewer.git
git branch -M main
git push -u origin main
```

To practice the branch/PR workflow they'll ask about, try adding one small feature
(e.g. an "edit patient" button) on a new branch:
```bash
git checkout -b feature/edit-patient
# make your change
git add .
git commit -m "Add edit patient feature"
git push -u origin feature/edit-patient
```
Then open a Pull Request on GitHub from that branch into `main`. This alone gives you
a real, honest answer to "have you used branches and pull requests?"

## Step 7 — (Optional) Deploy it live
Push to GitHub, then go to https://vercel.com, import the repo, add the same two
environment variables (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY) in Vercel's project
settings, and deploy. Now you have a live link too.

---

## Talking points for your interview

- **"Have you used React?"** → "Yes — I built a small patient record app with React,
  using hooks like useState and useEffect to manage state and fetch data."
- **"Have you used Supabase?"** → "Yes — I used Supabase for authentication and as
  the Postgres database, including setting up Row Level Security policies so only
  authenticated users could access patient data."
- **"Have you used GitHub?"** → "Yes — I pushed this project to GitHub, used feature
  branches, and opened pull requests before merging to main."
- **"Walk me through end-to-end"** → "I designed the patients table and RLS policy in
  Supabase, built the React frontend with a login flow and a CRUD interface for
  patient records, connected it to Supabase's API, tested it locally, then deployed it."
