# Outfit AI - Complete Setup Guide

This guide will walk you through setting up the Outfit AI application from scratch.

## Prerequisites

Before you begin, ensure you have:
- **Node.js 18.18+** installed (20.9+ recommended)
- **PostgreSQL 12+** installed and running
- **Git** for version control
- A code editor (VS Code recommended)
- Terminal/command line access

## Step 1: Database Setup

### Option A: Local PostgreSQL

1. **Install PostgreSQL** (if not already installed):
   - macOS: `brew install postgresql@15`
   - Ubuntu: `sudo apt-get install postgresql postgresql-contrib`
   - Windows: Download from https://www.postgresql.org/download/

2. **Start PostgreSQL**:
   ```bash
   # macOS
   brew services start postgresql@15

   # Linux
   sudo service postgresql start

   # Windows - runs as a service automatically
   ```

3. **Create database**:
   ```bash
   # Login to PostgreSQL
   psql postgres

   # Create database
   CREATE DATABASE outfit_ai;

   # Create user (optional)
   CREATE USER outfit_user WITH PASSWORD 'your_password';
   GRANT ALL PRIVILEGES ON DATABASE outfit_ai TO outfit_user;

   # Exit
   \q
   ```

### Option B: Cloud Database (Recommended for Production)

**Supabase** (Free tier available):
1. Sign up at https://supabase.com
2. Create new project
3. Go to Settings > Database
4. Copy the connection string (URI format)

**Railway** (Free tier available):
1. Sign up at https://railway.app
2. New Project > Provision PostgreSQL
3. Copy the connection string from Variables tab

## Step 2: Environment Configuration

1. **Copy the environment template**:
   ```bash
   cp .env.example .env
   ```

2. **Edit `.env` file** with your values:
   ```bash
   # Database - Replace with your actual database URL
   DATABASE_URL="postgresql://user:password@localhost:5432/outfit_ai"
   # Or use your cloud database URL:
   # DATABASE_URL="postgresql://user:password@xxx.supabase.co:5432/postgres"

   # Authentication
   NEXTAUTH_URL="http://localhost:3000"
   # Generate a random secret (run: openssl rand -base64 32)
   NEXTAUTH_SECRET="your-generated-secret-here"

   # App Configuration
   NODE_ENV="development"
   NEXT_PUBLIC_APP_URL="http://localhost:3000"
   ```

3. **Generate NextAuth secret**:
   ```bash
   openssl rand -base64 32
   ```
   Copy the output and paste it as your `NEXTAUTH_SECRET`

## Step 3: Install Dependencies

```bash
npm install --legacy-peer-deps
```

**Note**: We use `--legacy-peer-deps` because Next.js 16 is newer than some dependency requirements. This is safe for development.

## Step 4: Database Migration

1. **Generate Prisma Client**:
   ```bash
   npx prisma generate
   ```

2. **Run database migrations**:
   ```bash
   npx prisma migrate dev --name init
   ```

3. **Verify database setup** (optional):
   ```bash
   npx prisma studio
   ```
   This opens a GUI at http://localhost:5555 to view your database.

## Step 5: Start Development Server

```bash
npm run dev
```

The application will be available at http://localhost:3000

## Step 6: Test the Application

### 6.1 Create an Account
1. Navigate to http://localhost:3000
2. Click "Get Started" or "Sign up"
3. Fill in the registration form
4. You should be redirected to the dashboard

### 6.2 Test Authentication
1. Log out (if needed)
2. Log back in with your credentials
3. Verify you can access the dashboard

## Step 7: Configure Optional Services (For Full Functionality)

### Google OAuth (Optional for MVP)

1. **Go to Google Cloud Console**: https://console.cloud.google.com
2. **Create a new project** or select existing
3. **Enable Google+ API**:
   - APIs & Services > Library
   - Search "Google+ API"
   - Click Enable

4. **Create OAuth credentials**:
   - APIs & Services > Credentials
   - Create Credentials > OAuth client ID
   - Application type: Web application
   - Authorized JavaScript origins: `http://localhost:3000`
   - Authorized redirect URIs: `http://localhost:3000/api/auth/callback/google`
   - Click Create

5. **Add to `.env`**:
   ```bash
   GOOGLE_CLIENT_ID="your-client-id"
   GOOGLE_CLIENT_SECRET="your-client-secret"
   ```

6. **Restart dev server**

### For Upcoming Features (Not needed for current state):

**OpenWeatherMap API** (for weather-based recommendations):
- Sign up: https://openweathermap.org/api
- Get free API key
- Add to `.env`: `OPENWEATHER_API_KEY="your-key"`

**OpenAI API** (for outfit recommendations):
- Sign up: https://platform.openai.com
- Create API key
- Add to `.env`: `OPENAI_API_KEY="your-key"`

**AWS S3** (for image storage):
- Create AWS account
- Create S3 bucket
- Create IAM user with S3 access
- Add credentials to `.env`

## Common Issues & Solutions

### Issue: Database connection failed

**Solution**:
- Verify PostgreSQL is running: `pg_isready`
- Check DATABASE_URL format: `postgresql://user:password@host:port/database`
- Ensure database exists: `psql -l`
- Check firewall/network settings

### Issue: Module not found errors

**Solution**:
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Issue: Prisma client errors

**Solution**:
```bash
# Regenerate Prisma client
npx prisma generate

# If migrations are out of sync
npx prisma migrate reset
npx prisma migrate dev
```

### Issue: NextAuth NEXTAUTH_SECRET error

**Solution**:
- Ensure NEXTAUTH_SECRET is set in `.env`
- Generate a new one: `openssl rand -base64 32`
- Restart the dev server

### Issue: Port 3000 already in use

**Solution**:
```bash
# Kill process on port 3000
# macOS/Linux:
lsof -ti:3000 | xargs kill -9

# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use a different port:
PORT=3001 npm run dev
```

## Development Workflow

### Making Database Changes

1. **Edit `prisma/schema.prisma`**
2. **Create migration**:
   ```bash
   npx prisma migrate dev --name description_of_change
   ```
3. **Prisma Client is auto-generated**

### Adding New Pages

1. Create file in `app/` directory
2. Follow Next.js App Router conventions
3. Use layouts for shared UI

### Adding New API Routes

1. Create file in `app/api/` directory
2. Export GET, POST, etc. handlers
3. Use Zod for validation

## Testing Checklist

After setup, verify these work:
- [ ] Homepage loads (http://localhost:3000)
- [ ] Registration flow completes successfully
- [ ] Login with email/password works
- [ ] Dashboard is accessible after login
- [ ] Protected routes redirect to login when not authenticated
- [ ] Logout works
- [ ] Database tables are created (check with `npx prisma studio`)

## Production Deployment

See [README.md](./README.md) for deployment instructions and checklist.

## Getting Help

- Check [README.md](./README.md) for project overview
- Review Next.js docs: https://nextjs.org/docs
- Review Prisma docs: https://www.prisma.io/docs
- Review NextAuth docs: https://authjs.dev

## Next Development Steps

Once setup is complete, the next features to implement are:

1. **Wardrobe Management** (High Priority)
   - File upload functionality
   - Image storage (AWS S3 or Firebase)
   - Wardrobe item CRUD operations

2. **Outfit Recommendation Engine**
   - OpenAI/Claude integration
   - Weather API integration
   - Outfit generation algorithm

3. **Monetization**
   - Stripe integration
   - Subscription management
   - Affiliate tracking

See the [README.md](./README.md) for the complete roadmap.

---

**Need Help?** Check the issues section or contact the project maintainer.
