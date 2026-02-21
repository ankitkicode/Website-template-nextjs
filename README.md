# Elevate UI - Modern SaaS Website Template

Elevate UI is a fully dynamic, component-based, highly scalable Next.js (App Router) website builder template designed for agencies wanting to quickly deploy white-labeled projects for their clients. It features a complete Admin Dashboard, dark mode, robust theming, animations, and MongoDB-driven content out of the box.

## Core Stack
- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS & plain CSS Variables
- **UI Components**: ShadCN UI + Radix UI Primitives
- **Animations**: Framer Motion
- **Database**: MongoDB (via Mongoose)
- **Authentication**: NextAuth.js
- **Icons**: Lucide React

## Project Architecture

The application is structured to decouple reusable UI from business logic:
- `src/app/(public)` (Catch-all): The dynamic marketing site that pulls content from DB.
- `src/app/(dashboard)`: The protected `/admin` routing group, powering the CMS.
- `src/app/api`: Clean REST routes connecting the Admin UI to MongoDB.
- `src/components`: Granular Shadcn components and layout blocks (`sections/`, `global/`).
- `src/config/site.js`: The singleton configuration entry to jump-start static branding.

## Deployment Guide (Vercel)

This template is native to Vercel and is deployed in a few clicks:

1. **MongoDB Cluster**: Spin up a free MongoDB Atlas cluster and acquire the Connection URI.
2. **Environment Setup**: Add the following to your `.env.local` or Vercel Environment variables:
   - `MONGODB_URI=mongodb+srv://<user>:<password>@cluster.xyz.mongodb.net/dbname`
   - `NEXTAUTH_SECRET=your_super_secret_generated_key`
   - `NEXTAUTH_URL=https://your-production-domain.com`
3. **Deploy via Vercel**: Push this repository to GitHub and connect it to a new Vercel project. Zero custom build commands are needed.

## Customization & Mult-Client Theming

Because this template is built for zero-hassle duplication and configuration:

### Global Static Config (`src/config/site.js`)
Here you can rapidly bootstrap static assets, default SEO images, fallback links, and initial names before the DB takes absolute control. 

### Admin Control Center
Once deployed, log into `/login` with the default seeded credentials (`admin@example.com` / `password123`). 

Inside the **Template Admin (CMS)**, you control:
- **Global Settings**: Instantly override Primary Colors (which updates CSS variables natively), Client Names, and Contact footers without pushing any code.
- **Pages Manager**: Edit the real-time copy and CTAs of your dynamic Homepage Hero exactly as they appear live.
- **Services System**: Expand service arrays effortlessly. Just input the title, Lucide icon name, and array of features.

This approach ensures you can rapidly bind new themes and data structures for individual clients by simply switching out the `.env` database URI.
