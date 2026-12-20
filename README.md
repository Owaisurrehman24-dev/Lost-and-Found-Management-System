# Lost and Found Management System

React + Vite + JavaScript (JSX) + Tailwind CSS + React Router + Lucide icons + Supabase client.

Two modes:

| Mode                    | When                                                      | What happens                                                                                                                                                |
| ----------------------- | --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Demo mode** (default) | `.env` has no Supabase keys                               | Everything runs in your browser. Users, posts and photos are saved in **localStorage only**. **Nothing is saved to Supabase.** A yellow banner reminds you. |
| **Live mode**           | `.env` has `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY` | Real Supabase Auth, PostgreSQL, Storage and Realtime.                                                                                                       |

---

## 1. Software you need

1. **Node.js 18.18 or newer** (20 LTS recommended) – https://nodejs.org (this also installs `npm`).
   Check: open a terminal and run `node -v` and `npm -v`.
2. **VS Code** – https://code.visualstudio.com
3. A modern browser (Chrome, Edge, Firefox).

## 2. Run the project

1. Unzip the project. In VS Code: **File → Open Folder…** → choose the `lost-and-found` folder.
2. Open the terminal inside VS Code: **Terminal → New Terminal**.
3. Install the libraries (downloads everything in `package.json` into a `node_modules` folder; needs internet, takes ~1 minute):
   ```
   npm install
   ```
4. Start the development server (builds the app and opens it in your browser; it reloads when you save a file):
   ```
   npm run dev
   ```
5. Open **http://localhost:5173** (it opens automatically). Stop the server with `Ctrl + C`.

**Demo login:** `owais@example.com` / `Demo@1234` (or create a new account).
To reset demo data: browser DevTools → Application → Local Storage → delete keys starting with `laf_`.

Other commands: `npm run build` (production build into `dist/`), `npm run preview` (serve that build).

## 3. Connect Supabase (live mode)

1. Create a free project at https://supabase.com.
2. **SQL Editor → New query** → paste all of `supabase/schema.sql` → **Run**. This creates the tables, the Row Level Security (RLS) policies, the Realtime setting and the photo storage bucket with its policies.
3. **Project Settings → API**: copy the _Project URL_ and the **anon public** key.
4. Copy `.env.example` to `.env` and fill in:
   ```
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...
   ```
5. **Authentication → URL Configuration**: set _Site URL_ to `http://localhost:5173` and add `http://localhost:5173/reset-password` and `http://localhost:5173/login` to _Redirect URLs_ (add your real domain after deployment).
6. Restart `npm run dev` (Vite reads `.env` only at start).
7. Optional: Google/GitHub login – enable the providers in _Authentication → Providers_, then set `VITE_ENABLE_OAUTH=true`.

**Never** put the `service_role` key in this project. Only the anon key belongs in the browser; the database's RLS policies are what stop users from editing other people's posts.

## 4. What is real, what is simulated, what is not built

| Feature                                | Demo mode                                 | Live mode                                                              |
| -------------------------------------- | ----------------------------------------- | ---------------------------------------------------------------------- |
| Sign up / login / logout / Remember Me | Simulated (localStorage)                  | Supabase Auth                                                          |
| Forgot password                        | Simulated – **no email is sent**          | Supabase sends the email; `/reset-password` page sets the new password |
| Create / edit / delete / resolve posts | Simulated (localStorage)                  | PostgreSQL + RLS                                                       |
| Photo upload                           | Stored in localStorage (resized)          | Supabase Storage (PNG/JPG, 5 MB)                                       |
| "Realtime" feed                        | Same tab + other tabs of the same browser | Supabase Realtime                                                      |
| Ownership protection                   | Checked in code (demo only)               | Enforced by RLS + Storage policies                                     |

**Not built on purpose** (not confirmed Release 1 scope or open decisions in the architecture document): admin moderation, claim verification, map search, saved-search alerts, email notifications, privacy settings, dark mode, avatar photo upload, delete account, bookmarks, and any display of a poster's email/phone. In the UI these are either absent or shown greyed out as **Planned**. The _Contact Owner_ button opens a dialog explaining that the safe-contact policy is still undecided.

## 5. Common errors

| Problem                                          | Fix                                                                                                                                                  |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `'npm' is not recognized`                        | Install Node.js, then close and reopen VS Code.                                                                                                      |
| `npm install` fails / network error              | Check internet/proxy; delete `node_modules` and `package-lock.json`, run again.                                                                      |
| Port 5173 in use                                 | Close the other server, or run `npm run dev -- --port 3000`.                                                                                         |
| Blank page + red errors in browser console (F12) | Read the first red message; usually a typo in a file you edited.                                                                                     |
| Page has no styling                              | Make sure `src/main.jsx` imports `./styles/index.css` and `tailwind.config.js` / `postcss.config.js` are in the project root. Restart `npm run dev`. |
| Changes in `.env` ignored                        | Stop and restart `npm run dev`.                                                                                                                      |
| "new row violates row-level security policy"     | You are not logged in, or `schema.sql` was not fully run.                                                                                            |
| Photo upload fails in live mode                  | Confirm the `item-images` bucket exists (re-run section 5 of `schema.sql`).                                                                          |
| Sign-up says "check your email"                  | Email confirmation is on in Supabase (Authentication → Providers → Email). Confirm the email, then log in.                                           |
| Refreshing a page on a host gives 404            | Configure the host to serve `index.html` for all paths (Netlify: add `_redirects` with `/* /index.html 200`; Vercel: add a rewrite).                 |

## 6. Project structure and explanations

See `docs/FILE_GUIDE.md` for every file: its purpose and what it connects to.

## 7. Key Features

- User registration and login.
- Create, edit, and delete lost and found posts.
- Upload photos of lost and found items.
- Resolve posts when an item is found.
- Demo mode and Supabase live mode.
- Responsive interface for users.
