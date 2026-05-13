# BuildMart Uganda 🏗️

Uganda's leading online marketplace for construction materials. Built with Next.js 14, TypeScript, Tailwind CSS, and Supabase.

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth
- **Storage**: Supabase Storage (for product images)
- **Deployment**: Vercel

## Color Scheme

- Navy Dark: `#1a2332`
- Navy Light: `#243044`
- Yellow/Gold: `#f5c518`
- Yellow Dark: `#e6b800`

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Copy your project URL and anon key
3. Update `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 3. Run the database migrations

Run the SQL in `supabase/schema.sql` in your Supabase SQL editor to create all tables.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Homepage
│   ├── product/[id]/       # Product detail page
│   ├── category/[slug]/    # Category listing page
│   ├── products/           # All products page
│   ├── cart/               # Shopping cart
│   ├── checkout/           # Checkout flow
│   ├── auth/               # Login & Register
│   ├── supplier/           # Supplier dashboard & registration
│   ├── about/              # About page
│   ├── how-it-works/       # How it works
│   ├── faqs/               # FAQs
│   └── contact/            # Contact page
├── components/
│   ├── layout/             # Header, Footer
│   ├── home/               # Homepage sections
│   └── products/           # Product card component
└── lib/
    ├── data.ts             # Static data / seed data
    ├── supabase.ts         # Supabase client
    └── utils.ts            # Utility functions
```

## Pages Built

| Page | Route | Description |
|------|-------|-------------|
| Homepage | `/` | Hero, categories, featured products, testimonials |
| Products | `/products` | All products with search & filter |
| Category | `/category/[slug]` | Category page with filters |
| Product Detail | `/product/[id]` | Full product page |
| Cart | `/cart` | Shopping cart |
| Checkout | `/checkout` | Multi-step checkout |
| Login | `/auth/login` | Customer login |
| Register | `/auth/register` | Customer/Supplier registration |
| Supplier Dashboard | `/supplier/dashboard` | Supplier management |
| Add Product | `/supplier/products/new` | Product listing form |
| Supplier Register | `/supplier/register` | Supplier onboarding |
| About | `/about` | About BuildMart |
| How It Works | `/how-it-works` | Process explanation |
| FAQs | `/faqs` | Frequently asked questions |
| Contact | `/contact` | Contact form |

## Categories

Uganda-specific construction material categories:
- Cement & Concrete
- Steel & Iron (Rebar, Iron Sheets)
- Timber & Wood
- Roofing
- Sand & Aggregates
- Bricks & Blocks
- Plumbing
- Electrical
- Paint & Finishes
- Tiles & Flooring
- Doors & Windows
- Insulation
- Tools & Equipment
- Adhesives & Sealants

## Deploying to Vercel

1. Push to GitHub
2. Connect repo to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

## Next Steps

- [ ] Connect Supabase database
- [ ] Implement real authentication
- [ ] Add product image upload to Supabase Storage
- [ ] Integrate MTN MoMo & Airtel Money payment APIs
- [ ] Add order tracking system
- [ ] Build admin panel
- [ ] Add supplier analytics dashboard
- [ ] Implement search with full-text search
- [ ] Add product reviews system
