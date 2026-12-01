# Babalola Emmanuel — Personal Website

A responsive personal website built with Next.js App Router and TypeScript.

## Pages
- Home
- About
- Journey
- Projects
- Beyond technology / interests
- Contact
- Private admin sign-in and protected dashboard

## Local development
```bash
npm install
npm run dev
```

## Deploy
Connect this repository to Vercel and deploy with the Next.js preset. Set the project root to the repository root.

## Admin authentication
The private dashboard uses Supabase Auth with cookie-based sessions. Before using it:
1. Create a Supabase project.
2. Enable Email authentication and create the administrator account yourself.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to Vercel.
4. Redeploy.

The dashboard is protected by server-validated Supabase sessions. Do not expose a Supabase service-role key in client-side environment variables. The current dashboard is a secure foundation; editable CMS content and database-backed management still need to be added before it can manage site content.

## Content and privacy
Content is based on information provided by the site owner. No street address, personal phone number, or unverified CV is published. Review all biography and project details before launch.
