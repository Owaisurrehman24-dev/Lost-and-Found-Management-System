# File-by-file guide

For each file: **purpose** and **connects to**. Every file is complete – open it in VS Code to read the full code.

## Project root

| File                  | Purpose                                                                                     | Connects to            |
| --------------------- | ------------------------------------------------------------------------------------------- | ---------------------- |
| `package.json`        | Lists dependencies and the scripts `dev`, `build`, `preview`.                               | `npm install` reads it |
| `index.html`          | The single HTML page; loads Poppins font and `src/main.jsx`.                                | `src/main.jsx`         |
| `vite.config.js`      | Vite settings + React plugin.                                                               | —                      |
| `tailwind.config.js`  | Design tokens from the Figma: `brand` blues, `navy` sidebar, Poppins, soft shadows.         | `src/styles/index.css` |
| `postcss.config.js`   | Runs Tailwind + Autoprefixer.                                                               | Tailwind               |
| `.env.example`        | Template for environment variables (copy to `.env`).                                        | `src/utils/config.js`  |
| `.gitignore`          | Keeps `node_modules`, `.env`, `dist` out of Git.                                            | —                      |
| `public/favicon.svg`  | Browser-tab icon.                                                                           | `index.html`           |
| `supabase/schema.sql` | Tables, RLS policies, Realtime, Storage bucket + policies. Run once in Supabase SQL Editor. | `services/*`           |

## src/ (entry)

| File               | Purpose                                                  | Connects to                         |
| ------------------ | -------------------------------------------------------- | ----------------------------------- |
| `main.jsx`         | Starts React, loads global CSS.                          | `App.jsx`, `styles/index.css`       |
| `App.jsx`          | Router + providers (toasts, preferences, auth).          | `routes/AppRoutes.jsx`, `context/*` |
| `styles/index.css` | Tailwind + reusable classes (`.btn`, `.card`, `.input`). | All components                      |

## src/utils

| File                       | Purpose                                                                                         |
| -------------------------- | ----------------------------------------------------------------------------------------------- |
| `config.js`                | Env variables, demo-vs-live switch, categories, limits (image size/types), open-decision flags. |
| `format.js`                | Date formatting (`21 Oct 2026`), initials, first name.                                          |
| `validators.js`            | Email/password/name/post/image validation rules.                                                |
| `image.js`                 | Shrinks photos (demo mode only).                                                                |
| `id.js`                    | Unique id generator.                                                                            |
| `sessionStorageAdapter.js` | Makes "Remember me" real (localStorage vs sessionStorage).                                      |

## src/services (the only place that talks to Supabase or the demo store)

| File                | Purpose                                                                                          |
| ------------------- | ------------------------------------------------------------------------------------------------ |
| `supabaseClient.js` | Creates the Supabase client from `.env` (anon key only). `null` in demo mode.                    |
| `authService.js`    | Sign up/in/out, reset password, profile update, auth listener.                                   |
| `itemService.js`    | List/search/filter, get, create (upload → save), update, resolve, delete, Realtime subscription. |
| `mock/mockStore.js` | Demo-mode fake backend in localStorage (seed users/posts).                                       |

## src/context and src/hooks

| File                             | Purpose                                                                         |
| -------------------------------- | ------------------------------------------------------------------------------- |
| `context/AuthContext.jsx`        | Holds the logged-in user. Hook: `hooks/useAuth.js`.                             |
| `context/ToastContext.jsx`       | Pop-up messages. Hook: `hooks/useToast.js`.                                     |
| `context/PreferencesContext.jsx` | Real-Time Updates setting. Hook: `hooks/usePreferences.js`.                     |
| `hooks/useItems.js`              | Loads posts (filters, Load more, live refresh). Used by Home, Browse, My Posts. |
| `hooks/useDebounce.js`           | Waits for typing to pause before searching.                                     |
| `hooks/useOnlineStatus.js`       | Online/Offline badge in the sidebar.                                            |

## src/routes

| File                  | Purpose                                            |
| --------------------- | -------------------------------------------------- |
| `AppRoutes.jsx`       | Every URL → page.                                  |
| `ProtectedRoute.jsx`  | Redirects visitors to `/login`.                    |
| `PublicOnlyRoute.jsx` | Redirects logged-in users away from login/sign-up. |

## src/components

| Folder / file                                                                                                                                                                                      | Purpose                                                               |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `common/Logo, Button, Spinner, FullPageLoader, Alert, Avatar, EmptyState, StatusBadge, ItemImage, Toggle, SearchBar, Modal, ConfirmModal, DemoBanner, ScrollToTop, OAuthButtons, HeroIllustration` | Reusable building blocks.                                             |
| `common/TextField, PasswordField, SelectField, TextAreaField`                                                                                                                                      | Reusable form inputs with labels and error messages.                  |
| `layout/PublicNavbar, Footer, PublicLayout`                                                                                                                                                        | Visitor pages frame (mobile menu included).                           |
| `layout/Sidebar, Topbar, DashboardLayout`                                                                                                                                                          | Logged-in frame (navy sidebar, drawer on mobile).                     |
| `layout/AdaptiveLayout`                                                                                                                                                                            | Browse/Details: sidebar layout if logged in, public layout otherwise. |
| `layout/AuthLayout`                                                                                                                                                                                | Card layout for login, sign-up, password pages.                       |
| `dashboard/WelcomeBanner`                                                                                                                                                                          | "Welcome back, Noor!" card.                                           |
| `items/ItemCard, ItemGrid`                                                                                                                                                                         | Post card and responsive grid (with loading skeletons).               |
| `items/ItemForm, ImageUploader`                                                                                                                                                                    | Shared create/edit form and photo picker with preview.                |
| `items/MyPostRow`                                                                                                                                                                                  | A row with Edit / Delete / Mark Resolved.                             |
| `items/ContactModal`                                                                                                                                                                               | Contact Owner dialog (privacy-safe until policy approved).            |

## src/pages

| File                                                   | URL                                   |
| ------------------------------------------------------ | ------------------------------------- |
| `public/LandingPage.jsx`                               | `/`                                   |
| `public/AboutPage.jsx`, `ContactPage.jsx`              | `/about`, `/contact`                  |
| `public/NotFoundPage.jsx`                              | any unknown URL (404)                 |
| `auth/LoginPage.jsx`, `RegisterPage.jsx`               | `/login`, `/register`                 |
| `auth/ForgotPasswordPage.jsx`, `ResetPasswordPage.jsx` | `/forgot-password`, `/reset-password` |
| `dashboard/HomePage.jsx`                               | `/dashboard`                          |
| `items/BrowsePage.jsx`                                 | `/browse`                             |
| `items/ItemDetailsPage.jsx`                            | `/items/:id`                          |
| `items/CreatePostPage.jsx`                             | `/post/new`                           |
| `items/EditPostPage.jsx`                               | `/posts/:id/edit`                     |
| `items/MyPostsPage.jsx`                                | `/my-posts`                           |
| `profile/ProfilePage.jsx`                              | `/profile` and `/settings`            |

## Running the project locally

Follow these steps to run the project on your computer:

1. Clone or download the project repository.
2. Open the project folder in VS Code.
3. Open the terminal in the project directory.
4. Install the required dependencies:

   `npm install`

5. Start the development server:

   `npm run dev`

6. Open the local URL shown in the terminal in your browser.

For Supabase live mode, configure the required environment variables
in a `.env` file using `.env.example` as a template.
