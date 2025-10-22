# Quick Start Guide

Get Outfit AI running in under 10 minutes!

## Prerequisites Checklist

- [ ] Node.js 18+ installed
- [ ] PostgreSQL installed and running
- [ ] Git installed
- [ ] Code editor (VS Code recommended)

## 5-Step Setup

### Step 1: Database Setup (2 minutes)

```bash
# Start PostgreSQL (if not running)
# macOS:
brew services start postgresql@15

# Linux:
sudo service postgresql start

# Create database
psql postgres
CREATE DATABASE outfit_ai;
\q
```

### Step 2: Environment Configuration (1 minute)

```bash
# Copy environment template
cp .env.example .env

# Generate secret key
openssl rand -base64 32

# Edit .env and add:
# - Your DATABASE_URL
# - Generated NEXTAUTH_SECRET
```

Example `.env`:
```bash
DATABASE_URL="postgresql://localhost:5432/outfit_ai"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-generated-secret-here"
NODE_ENV="development"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### Step 3: Install Dependencies (2 minutes)

```bash
npm install --legacy-peer-deps
```

### Step 4: Database Migration (1 minute)

```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init

# (Optional) View database
npx prisma studio
```

### Step 5: Start Development Server (30 seconds)

```bash
npm run dev
```

🎉 **Done!** Open http://localhost:3000

---

## First-Time User Flow

### 1. View Landing Page
- Navigate to http://localhost:3000
- Explore features and pricing
- See the professional design

### 2. Create Account
- Click "Get Started" or "Sign up"
- Fill in name, email, password
- Submit form
- **You're automatically logged in!**

### 3. Explore Dashboard
- View the dashboard at `/dashboard`
- See overview widgets
- Click "Add Items" to go to wardrobe

### 4. Add Your First Clothing Item
- Click "Add Item" button
- Drag and drop an image OR click to browse
- Select category (shirt, pants, etc.)
- Add colors (e.g., "blue, white")
- Add tags (e.g., "casual, summer")
- Click "Add to Wardrobe"

### 5. View Your Wardrobe
- See your item in the gallery
- Try filtering by category
- Hover over item to see actions
- Click item to view details

### 6. Edit an Item
- Click on a wardrobe item
- Click "Edit" button
- Update any field
- Click "Save Changes"

### 7. Organize Your Wardrobe
- Mark items as favorites (heart icon)
- Add tags for organization
- Delete items you don't need
- Filter by category

---

## Troubleshooting

### Issue: Database connection failed

**Solution**:
```bash
# Check if PostgreSQL is running
pg_isready

# If not, start it:
brew services start postgresql@15  # macOS
sudo service postgresql start      # Linux
```

### Issue: Port 3000 already in use

**Solution**:
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port:
PORT=3001 npm run dev
```

### Issue: Module not found errors

**Solution**:
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Issue: Prisma client not generated

**Solution**:
```bash
npx prisma generate
```

### Issue: Upload not working

**Solution**:
```bash
# Ensure uploads directory exists
mkdir -p public/uploads/wardrobe

# Check permissions
chmod 755 public/uploads/wardrobe
```

---

## Verify Everything Works

### Checklist
- [ ] Landing page loads
- [ ] Can register new account
- [ ] Can login
- [ ] Dashboard shows after login
- [ ] Can access wardrobe page
- [ ] Can upload image
- [ ] Can view uploaded item
- [ ] Can edit item
- [ ] Can delete item
- [ ] Can filter by category

If all items checked, **you're ready to go!** ✅

---

## What's Working

### ✅ Authentication
- Email/password registration
- Login/logout
- Protected routes
- Session management

### ✅ Wardrobe Management
- Image upload (drag-and-drop)
- View all items
- Filter by category
- Edit item details
- Delete items
- Mark favorites
- Item statistics

### ⏳ Coming Soon
- Google Vision AI (automatic detection)
- Outfit recommendations (AI-powered)
- Weather integration
- Daily notifications
- Premium features

---

## Development Tips

### View Database
```bash
npx prisma studio
# Opens GUI at http://localhost:5555
```

### Reset Database
```bash
npx prisma migrate reset
# WARNING: Deletes all data!
```

### Check Logs
```bash
# Server logs in terminal where you ran npm run dev
# Check for errors in red
```

### Hot Reload
- Just save your files
- Next.js automatically reloads
- No need to restart server

---

## API Endpoints Available

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login (via NextAuth)

### Wardrobe
- `GET /api/wardrobe` - List items
- `GET /api/wardrobe?category=shirt` - Filter items
- `POST /api/wardrobe/upload` - Upload item
- `GET /api/wardrobe/[id]` - Get single item
- `PUT /api/wardrobe/[id]` - Update item
- `DELETE /api/wardrobe/[id]` - Delete item

---

## Testing the APIs

### Using curl:

```bash
# Register (get auth cookie)
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"test123"}'

# List wardrobe (need to be authenticated via browser)
curl http://localhost:3000/api/wardrobe
```

### Using Browser DevTools:

1. Open browser console (F12)
2. Go to Network tab
3. Perform actions in UI
4. See API requests/responses

---

## Need Help?

1. Check [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed setup
2. Check [DEVELOPMENT.md](./DEVELOPMENT.md) for coding patterns
3. Check [README.md](./README.md) for project overview
4. Check [SESSION_SUMMARY.md](./SESSION_SUMMARY.md) for latest updates

---

## Quick Commands Reference

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Start production server

# Database
npx prisma studio        # View database GUI
npx prisma migrate dev   # Create migration
npx prisma generate      # Generate Prisma client
npx prisma db push       # Quick schema push (no migration)

# Utilities
npm run lint             # Run linter
```

---

**Happy coding!** 🚀

You're now ready to build an amazing AI fashion app.

---

**Time to Complete**: ~10 minutes
**Next**: Add your wardrobe items and explore the UI!
