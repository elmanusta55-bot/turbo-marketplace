# FF Marketplace — Turbo Marketplace

This repository contains a Next.js + Tailwind CSS + Prisma scaffold for a Free Fire accounts marketplace with a dark orange/black theme.

What's included:
- Next.js (App Router)
- Tailwind CSS mobile-first dark UI
- Prisma schema for Postgres
- NextAuth (credentials) example
- Image upload API (Cloudinary)
- Listing creation, browsing, featured listings
- Admin approval flow (listings created as unapproved)

Setup (local):
1. Copy .env.example to .env and set DATABASE_URL, NEXTAUTH_SECRET, CLOUDINARY_URL, NEXT_PUBLIC_SITE_URL.
2. Install dependencies: npm install
3. Generate Prisma client and run migration: npx prisma generate && npx prisma migrate dev --name init
4. Run dev server: npm run dev

Deployment:
- I recommend Vercel. Add environment variables in the Vercel dashboard.

Branch:
- This work has been pushed to branch `init-ff-marketplace`. The default branch was not modified.

Next steps I can help with:
- Add remaining API routes (auth route, favorites, messages, admin endpoints).
- Open a pull request to merge into default branch.
- Configure CI/CD and Vercel deployment.

