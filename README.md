# Babalola Emmanuel — Personal Website

A responsive Next.js personal website with dedicated pages for About, Journey, Projects, Beyond Technology and Contact.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS and custom responsive styling
- Lucide icons
- Supabase client dependency reserved for authenticated admin features

## Local development
```bash
npm install
npm run dev
```

## Deployment
Import this repository into Vercel and deploy using the Next.js preset.

## Admin setup — required before enabling management
The `/admin` route is a setup-ready sign-in surface, not a complete CMS. To activate it:
1. Create a Supabase project.
2. Enable email/password authentication and create the administrator user privately.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to Vercel.
4. Implement server-validated Supabase sessions and Row Level Security policies before connecting editable content tables.

Do not store service-role keys in browser-exposed environment variables. Do not treat a client-side sign-in response alone as authorization for privileged data.

## Content notes
The project descriptions and experience summaries are based on information supplied by the site owner. Update them as projects and experience evolve. No private address, personal phone number or unverified CV is published.
