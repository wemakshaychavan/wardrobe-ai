# Outfit AI - AI-Powered Fashion Adviser

An intelligent fashion adviser application that provides personalized outfit recommendations based on your wardrobe, weather conditions, occasions, and style preferences.

## Current Status: MVP Foundation Complete ✅

### Completed Features

#### 1. Core Infrastructure
- ✅ Next.js 14+ with App Router setup
- ✅ TypeScript configuration
- ✅ Tailwind CSS styling system
- ✅ Project structure organized by feature

#### 2. Database & ORM
- ✅ Prisma ORM configured
- ✅ PostgreSQL schema designed with models for:
  - Users (with authentication fields)
  - Wardrobe Items (clothing catalog)
  - Outfit Recommendations (AI-generated looks)
  - Subscriptions (payment tracking)
  - Affiliate Clicks (monetization tracking)
  - Usage Logs (analytics)

#### 3. Authentication System
- ✅ NextAuth.js v5 (Auth.js) integration
- ✅ Email/password authentication
- ✅ Google OAuth support
- ✅ Protected routes with middleware
- ✅ Login page with form validation
- ✅ Registration page with password confirmation
- ✅ Secure password hashing with bcrypt

#### 4. UI Components
- ✅ shadcn/ui component library setup
- ✅ Essential components: Button, Input, Label, Card
- ✅ Responsive design utilities
- ✅ Professional landing page with:
  - Hero section
  - Features showcase
  - Pricing (Free & Premium tiers)
  - Footer with navigation

#### 5. Dashboard
- ✅ Protected dashboard layout
- ✅ Navigation bar
- ✅ Dashboard overview page with widgets:
  - Today's outfit placeholder
  - Weather widget
  - Wardrobe stats
  - Outfit history
  - Premium upgrade CTA

## Tech Stack

### Frontend
- **Framework:** Next.js 16.0 (App Router)
- **Language:** TypeScript 5.9
- **Styling:** Tailwind CSS 4.1
- **UI Components:** shadcn/ui + Radix UI
- **Icons:** Lucide React

### Backend
- **Runtime:** Node.js
- **API:** Next.js API Routes
- **Authentication:** NextAuth.js v5
- **Validation:** Zod

### Database
- **Database:** PostgreSQL
- **ORM:** Prisma 5.19

### Development
- **Package Manager:** npm
- **Version Control:** Git

## Project Structure

```
outfit-ai/
├── app/
│   ├── (auth)/
│   │   ├── login/              # Login page
│   │   └── register/           # Registration page
│   ├── (dashboard)/
│   │   ├── dashboard/          # Main dashboard
│   │   ├── wardrobe/           # Wardrobe management (pending)
│   │   ├── outfits/            # Outfit history (pending)
│   │   ├── settings/           # User settings (pending)
│   │   └── subscription/       # Premium upgrade (pending)
│   ├── api/
│   │   ├── auth/
│   │   │   ├── [...nextauth]/  # NextAuth API routes
│   │   │   └── register/       # Registration endpoint
│   │   ├── wardrobe/           # Wardrobe API (pending)
│   │   ├── outfit/             # Outfit generation API (pending)
│   │   └── webhook/            # Stripe webhooks (pending)
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Landing page
├── components/
│   ├── ui/                     # shadcn/ui components
│   ├── wardrobe/               # Wardrobe components (pending)
│   ├── outfit/                 # Outfit components (pending)
│   └── subscription/           # Subscription components (pending)
├── lib/
│   ├── api-clients/            # API client utilities (pending)
│   ├── utils.ts                # Utility functions
│   ├── constants/              # Constants (pending)
│   └── prisma.ts               # Prisma client singleton
├── prisma/
│   └── schema.prisma           # Database schema
├── auth.ts                     # NextAuth configuration
├── auth.config.ts              # NextAuth config
├── .env                        # Environment variables (local)
└── .env.example                # Environment template

```

## Getting Started

### Prerequisites
- Node.js 18.18+ (20.9+ recommended for full compatibility)
- PostgreSQL database
- npm or yarn package manager

### Installation

1. **Clone and navigate to the project:**
   ```bash
   cd outfit-ai
   ```

2. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```
   Note: Using `--legacy-peer-deps` due to Next.js 16 being newer than some peer dependency requirements.

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your database URL:
   ```
   DATABASE_URL="postgresql://user:password@localhost:5432/outfit_ai"
   NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
   NEXTAUTH_URL="http://localhost:3000"
   ```

4. **Set up the database:**
   ```bash
   # Generate Prisma client
   npx prisma generate

   # Run migrations
   npx prisma migrate dev --name init

   # (Optional) Open Prisma Studio to view data
   npx prisma studio
   ```

5. **Run the development server:**
   ```bash
   npm run dev
   ```

6. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Next Steps: Remaining MVP Features

### Phase 1: Wardrobe Management (Next Priority)
- [ ] AWS S3 or Firebase Storage setup for image uploads
- [ ] Wardrobe item upload API endpoint
- [ ] Image compression and optimization
- [ ] Google Vision API integration for automatic clothing detection
- [ ] Wardrobe gallery UI with filtering and search
- [ ] Edit and delete wardrobe items

### Phase 2: Outfit Recommendation Engine
- [ ] OpenAI GPT-4 or Claude API integration
- [ ] Outfit generation algorithm considering:
  - Wardrobe items
  - Weather conditions
  - Occasion
  - Style preferences
- [ ] OpenWeatherMap API integration
- [ ] Daily outfit generation UI
- [ ] Outfit rating system
- [ ] Outfit history page

### Phase 3: Monetization
- [ ] Stripe integration for subscriptions
- [ ] Premium subscription checkout flow
- [ ] Subscription management (upgrade/cancel)
- [ ] Stripe webhook handlers
- [ ] Amazon Product Advertising API integration
- [ ] Affiliate link tracking
- [ ] "Complete your look" product recommendations

### Phase 4: Engagement Features
- [ ] Firebase Cloud Messaging or OneSignal setup
- [ ] Daily outfit notification system
- [ ] Email digest functionality
- [ ] User profile settings page
- [ ] Style preferences configuration
- [ ] Notification preferences

### Phase 5: Advanced Features
- [ ] Virtual try-on with Replicate API or Leonardo AI
- [ ] Pinterest API for trend integration
- [ ] Wardrobe analytics dashboard
- [ ] Social sharing functionality
- [ ] Weekly style reports

## API Keys Required

You'll need to obtain the following API keys:

### Essential for MVP
- **Database:** PostgreSQL connection URL
- **Authentication:** NextAuth secret (generate with `openssl rand -base64 32`)
- **File Storage:** AWS S3 credentials OR Firebase credentials
- **AI/Vision:** Google Vision API key OR Azure Computer Vision
- **Outfit Generation:** OpenAI API key OR Anthropic (Claude) API key
- **Weather:** OpenWeatherMap API key (free tier available)

### For Monetization
- **Payments:** Stripe keys (test mode for development)
- **Affiliate:** Amazon Associate ID and API keys

### For Advanced Features
- **Virtual Try-On:** Replicate API token OR Leonardo AI key
- **Trends:** Pinterest API credentials (optional)
- **Notifications:** Firebase or OneSignal credentials

## Database Schema

The current Prisma schema includes:

- **User**: Authentication and profile data
- **Account**: OAuth account connections
- **Session**: User sessions
- **WardrobeItem**: Clothing items with metadata
- **OutfitRecommendation**: AI-generated outfit combinations
- **OutfitItem**: Junction table for outfit-wardrobe relationships
- **Subscription**: Premium subscription tracking
- **AffiliateClick**: Monetization tracking
- **UsageLog**: Analytics and usage tracking

## Development Commands

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server

# Database
npx prisma generate              # Generate Prisma client
npx prisma migrate dev           # Create and apply migrations
npx prisma studio                # Open database GUI
npx prisma db push               # Push schema without migrations

# Linting
npm run lint         # Run ESLint
```

## Deployment Checklist

Before deploying to production:

- [ ] Set up production PostgreSQL database (Railway, Supabase, or AWS RDS)
- [ ] Configure all production environment variables
- [ ] Set up proper NEXTAUTH_SECRET
- [ ] Configure OAuth providers (Google) with production URLs
- [ ] Set up file storage (S3 bucket or Firebase)
- [ ] Configure Stripe webhook endpoints
- [ ] Set up error monitoring (Sentry)
- [ ] Configure analytics (Mixpanel/Amplitude)
- [ ] Create Terms of Service and Privacy Policy
- [ ] Set up custom domain
- [ ] Enable HTTPS

## Recommended Deployment Platforms

- **Full-stack:** Vercel (recommended for Next.js)
- **Backend only:** Railway, Render, or AWS
- **Database:** Supabase, Railway, or AWS RDS
- **File Storage:** AWS S3, Cloudinary, or Firebase Storage

## Cost Estimates (Monthly)

### Development/MVP
- Database: $0-25 (free tier or hobby plan)
- File Storage: $0-10 (S3 free tier + low usage)
- APIs: $0-50 (mostly free tiers)
- Hosting: $0 (Vercel free tier)
**Total: $0-85/month**

### Production (with users)
- Database: $25-50
- File Storage: $20-40
- APIs: $100-200 (based on usage)
- Hosting: $20 (Vercel Pro)
**Total: $165-310/month**

Target to keep under $250/month initially with optimization.

## Contributing

This is a commercial project. For questions or collaboration, please contact the project owner.

## License

Proprietary - All rights reserved

---

Built with Next.js, Prisma, NextAuth, and Tailwind CSS.
