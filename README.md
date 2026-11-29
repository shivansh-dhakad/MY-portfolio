# Shivansh Dhakad: portfolio

React + Vite + TypeScript, Supabase for data, Netlify for hosting.

## Deployed portfolio
Check out the live site: https://portfolio-shivansh-dhakad.netlify.app/

## Run locally
1. `npm install`
2. Copy `.env.example` to `.env` and fill in your Supabase URL and anon key (public values only).
3. `npm run dev`. Without a `.env` the site shows built-in resume content, but the skills catalog is loaded only from Supabase.

## Supabase setup
1. Create a project. In SQL Editor run `supabase/schema.sql`, then optionally `supabase/seed.sql`.
2. Follow the "FIRST ADMIN" notes at the bottom of `schema.sql` (create your user, turn off public signups, add yourself to `admins`).
3. If the project already has the schema installed, run `supabase/migration_beyond_code.sql` once to add hobby management.
4. On an existing project, run `supabase/migration_skill_links.sql` and `supabase/migration_primary_skill_domain.sql` to enable skill links and primary-domain placement.

## Managing hobbies
Sign in at `/why-do-you-need-to-login-admin` and open **Beyond the code** to add, edit, reorder, hide , or delete hobby cards. The card displays its title, category, icon, and the first sentence of its description. New Supabase setups receive the flute and cycling starter cards from `schema.sql`.

## Managing skills
In `/why-do-you-need-to-login-admin`, open **Skills** to manage domains and skills. Skills can belong to multiple domains; choose a primary domain to control graph placement and optionally link related skills. Use **Save all skills** once to submit changes. Deleting a domain removes its assignments but keeps the skills.

## Deploy to Netlify
Import the GitHub repo, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` as environment variables, deploy.
Never add the service-role key anywhere in this project.
