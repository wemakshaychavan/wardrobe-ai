# Development Guide

This guide covers development practices, code organization, and implementation patterns for the Outfit AI project.

## Code Organization Principles

### File Structure
```
feature-based-organization/
├── app/(group)/feature/         # Pages grouped by feature
├── app/api/feature/            # API routes for feature
├── components/feature/         # Feature-specific components
└── lib/api-clients/feature.ts  # API client utilities
```

### Naming Conventions
- **Components**: PascalCase (e.g., `WardrobeItem.tsx`)
- **Files**: kebab-case (e.g., `wardrobe-item.ts`)
- **API Routes**: kebab-case folders (e.g., `/api/wardrobe-items`)
- **Database models**: PascalCase (e.g., `WardrobeItem`)

## Development Patterns

### 1. API Routes Pattern

```typescript
// app/api/feature/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

// Define validation schema
const schema = z.object({
  field: z.string().min(1),
})

export async function POST(req: NextRequest) {
  try {
    // Authenticate
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Parse and validate
    const body = await req.json()
    const validated = schema.parse(body)

    // Business logic
    const result = await prisma.model.create({
      data: {
        ...validated,
        userId: session.user.id,
      },
    })

    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      )
    }

    console.error('API Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
```

### 2. Server Component Pattern

```typescript
// app/feature/page.tsx
import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'
import { FeatureClient } from './feature-client'

export default async function FeaturePage() {
  const session = await auth()

  // Fetch data server-side
  const data = await prisma.model.findMany({
    where: { userId: session!.user.id },
  })

  // Pass to client component
  return <FeatureClient data={data} />
}
```

### 3. Client Component Pattern

```typescript
// app/feature/feature-client.tsx
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface Props {
  data: DataType[]
}

export function FeatureClient({ data }: Props) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleAction = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/feature', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ /* data */ }),
      })

      if (!response.ok) throw new Error()

      router.refresh() // Revalidate server data
    } catch (error) {
      // Handle error
    } finally {
      setLoading(false)
    }
  }

  return (
    // JSX
  )
}
```

### 4. API Client Pattern

```typescript
// lib/api-clients/feature.ts
export class FeatureAPIClient {
  static async create(data: CreateData) {
    const response = await fetch('/api/feature', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Request failed')
    }

    return response.json()
  }

  static async getAll() {
    const response = await fetch('/api/feature')
    if (!response.ok) throw new Error('Failed to fetch')
    return response.json()
  }
}
```

## Feature Implementation Guide

### Implementing Wardrobe Management

1. **Create API endpoints**:
   ```
   app/api/wardrobe/
   ├── route.ts         # GET (list), POST (create)
   ├── [id]/
   │   └── route.ts     # GET, PUT, DELETE
   └── upload/
       └── route.ts     # POST (image upload)
   ```

2. **Create components**:
   ```
   components/wardrobe/
   ├── wardrobe-item-card.tsx
   ├── wardrobe-grid.tsx
   ├── wardrobe-upload.tsx
   └── wardrobe-filters.tsx
   ```

3. **Create pages**:
   ```
   app/(dashboard)/wardrobe/
   ├── page.tsx                 # List view
   ├── upload/
   │   └── page.tsx            # Upload page
   └── [id]/
       └── page.tsx            # Detail/edit page
   ```

### Implementing Outfit Recommendations

1. **Create AI service**:
   ```typescript
   // lib/api-clients/openai.ts
   import OpenAI from 'openai'

   const openai = new OpenAI({
     apiKey: process.env.OPENAI_API_KEY,
   })

   export async function generateOutfit(params: {
     wardrobeItems: WardrobeItem[]
     weather: WeatherData
     occasion: string
     stylePrefs: string[]
   }) {
     const prompt = buildPrompt(params)

     const response = await openai.chat.completions.create({
       model: 'gpt-4',
       messages: [{ role: 'user', content: prompt }],
       response_format: { type: 'json_object' },
     })

     return JSON.parse(response.choices[0].message.content!)
   }
   ```

2. **Create outfit generation endpoint**:
   ```
   app/api/outfit/
   ├── generate/
   │   └── route.ts
   ├── rate/
   │   └── route.ts
   └── history/
       └── route.ts
   ```

## Database Best Practices

### 1. Using Prisma Safely

```typescript
// Always use try-catch with database operations
try {
  const result = await prisma.model.create({
    data: { /* ... */ },
  })
} catch (error) {
  if (error.code === 'P2002') {
    // Unique constraint violation
  }
  throw error
}
```

### 2. Optimizing Queries

```typescript
// Good: Select only needed fields
const items = await prisma.wardrobeItem.findMany({
  select: {
    id: true,
    imageUrl: true,
    category: true,
  },
})

// Good: Use pagination
const items = await prisma.wardrobeItem.findMany({
  take: 20,
  skip: page * 20,
})

// Good: Include related data
const outfit = await prisma.outfitRecommendation.findUnique({
  where: { id },
  include: {
    items: {
      include: {
        wardrobeItem: true,
      },
    },
  },
})
```

### 3. Transactions

```typescript
// Use transactions for related operations
await prisma.$transaction(async (tx) => {
  const outfit = await tx.outfitRecommendation.create({
    data: { /* ... */ },
  })

  await tx.outfitItem.createMany({
    data: items.map(item => ({
      outfitId: outfit.id,
      wardrobeItemId: item.id,
      position: item.position,
    })),
  })

  return outfit
})
```

## Testing Strategy

### 1. API Route Testing

```typescript
// __tests__/api/wardrobe.test.ts
import { POST } from '@/app/api/wardrobe/route'

describe('Wardrobe API', () => {
  it('creates wardrobe item', async () => {
    const request = new Request('http://localhost:3000/api/wardrobe', {
      method: 'POST',
      body: JSON.stringify({
        category: 'shirt',
        color: ['blue'],
      }),
    })

    const response = await POST(request)
    expect(response.status).toBe(201)
  })
})
```

### 2. Component Testing

```typescript
// __tests__/components/button.test.tsx
import { render, screen } from '@testing-library/react'
import { Button } from '@/components/ui/button'

describe('Button', () => {
  it('renders correctly', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })
})
```

## Performance Optimization

### 1. Image Optimization

```typescript
// Use Next.js Image component
import Image from 'next/image'

<Image
  src={item.imageUrl}
  alt={item.category}
  width={300}
  height={300}
  className="object-cover"
/>
```

### 2. Lazy Loading

```typescript
// Lazy load heavy components
import dynamic from 'next/dynamic'

const VirtualTryOn = dynamic(
  () => import('@/components/virtual-tryon'),
  { loading: () => <Skeleton /> }
)
```

### 3. Caching

```typescript
// Cache API responses
import { unstable_cache } from 'next/cache'

const getWeather = unstable_cache(
  async (city: string) => {
    // Fetch weather
  },
  ['weather'],
  { revalidate: 3600 } // 1 hour
)
```

## Security Best Practices

### 1. Input Validation

Always use Zod for validation:
```typescript
const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})
```

### 2. Authentication Checks

```typescript
// Always check authentication in API routes
const session = await auth()
if (!session?.user) {
  return new Response('Unauthorized', { status: 401 })
}
```

### 3. Rate Limiting

```typescript
// Implement rate limiting (to be added)
import { rateLimit } from '@/lib/rate-limit'

const limiter = rateLimit({
  interval: 60 * 1000, // 1 minute
  uniqueTokenPerInterval: 500,
})

await limiter.check(ip, 10) // 10 requests per minute
```

## Environment Variables

### Required for Development
```bash
DATABASE_URL
NEXTAUTH_SECRET
NEXTAUTH_URL
```

### Required for Production
All development vars plus:
```bash
# Storage
AWS_ACCESS_KEY_ID
AWS_SECRET_ACCESS_KEY
AWS_S3_BUCKET

# AI
OPENAI_API_KEY

# Weather
OPENWEATHER_API_KEY

# Payments
STRIPE_SECRET_KEY
STRIPE_WEBHOOK_SECRET
```

## Git Workflow

### Branch Naming
- `feature/wardrobe-upload`
- `fix/auth-redirect`
- `refactor/api-structure`

### Commit Messages
```
feat: add wardrobe item upload
fix: correct authentication redirect
refactor: improve API error handling
docs: update setup guide
```

## Deployment

### Pre-deployment Checklist
- [ ] Run `npm run build` successfully
- [ ] Test with production database
- [ ] Set all environment variables
- [ ] Configure OAuth redirect URIs
- [ ] Set up error monitoring
- [ ] Configure analytics

### Vercel Deployment
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production
vercel --prod
```

## Monitoring & Debugging

### Logging
```typescript
// Use structured logging
console.log('[WARDROBE]', 'Item created', { id, userId })
console.error('[API]', 'Error in outfit generation', { error, userId })
```

### Error Tracking
- Implement Sentry for production
- Log all API errors
- Track user actions

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [NextAuth Docs](https://authjs.dev)
- [Tailwind Docs](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com)

---

**Happy coding!** Remember to keep components small, functions focused, and always validate user input.
