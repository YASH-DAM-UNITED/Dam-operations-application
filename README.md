# DAM Operations — frontend starter
This is a demo foundation, not a production application. Sample tasks persist locally; role and brand selectors are previews, not authorization or real filtering. No live operational records are written. Supabase sign-in is optional and does not grant operational permissions. Other modules are placeholders. No Arabic translation or IndexedDB sync is implemented yet.

## Setup
1. Install Node.js 22 LTS and Git. Create an empty GitHub repository named dam-operations.
2. Extract this folder. Copy .env.example to .env.local and fill in your Supabase project URL and public anon/publishable key. Never use a service-role key.
3. Run `npm install`, then `npm run dev`. Open http://localhost:3000.
4. Run `npm run build` to generate out/. Test the production build using a static server (e.g. `npx serve out`).
5. Commit source files, including the generated package-lock.json, but not .env.local. Push to your repository.
6. Cloudflare Pages: connect repository, set build command `npm run build`, output directory `out`, and set the two public environment variables. Free-tier terms and limits apply.
7. On HTTPS, use browser install/add-to-home-screen. Offline shell caching is best-effort after a successful online visit; demo task changes use localStorage, not a live sync queue.

## File map
- app/layout.tsx: document shell and metadata.
- app/page.tsx: responsive demo dashboard, role navigation, sample task state, chart, workflow, optional Supabase sign-in.
- app/style.css: responsive styling and dark mode.
- lib/supabase.ts: browser Supabase client using public configuration.
- public/manifest.webmanifest: PWA installation metadata.
- public/sw.js: service worker for static asset caching and offline shell.
- public/icon-192.png and icon-512.png: app icons.
- package.json: dependencies and scripts.
- next.config.mjs: static export configuration.
- tsconfig.json: TypeScript configuration.
- .env.example: public environment variable template.
- .gitignore: excludes secrets, dependencies and generated files.
- README.md: setup and limitations.

## Before production
Confirm existing database schema, implement tenant/branch role mapping and RLS, connect modules to authorized APIs, implement IndexedDB queue with conflict resolution, add translations, test mobile accessibility, authentication and offline behavior. Never treat client-side role selection as security. FastAPI is not included in this frontend package. Build and browser tests have not been executed in the delivery environment; run the commands above before deployment.
