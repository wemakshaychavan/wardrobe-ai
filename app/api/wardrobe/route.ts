import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'

// GET /api/wardrobe - List all wardrobe items
export async function GET(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get query parameters for filtering
    const { searchParams } = new URL(req.url)
    const category = searchParams.get('category')
    const season = searchParams.get('season')
    const occasion = searchParams.get('occasion')

    // Build where clause
    const where: any = {
      userId: session.user.id,
    }

    if (category) {
      where.category = category
    }

    if (season) {
      where.season = {
        has: season,
      }
    }

    if (occasion) {
      where.occasion = {
        has: occasion,
      }
    }

    // Fetch wardrobe items
    const items = await prisma.wardrobeItem.findMany({
      where,
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json(items)
  } catch (error) {
    console.error('Wardrobe fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch wardrobe items' },
      { status: 500 }
    )
  }
}

// DELETE /api/wardrobe - Bulk delete (optional)
export async function DELETE(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { ids } = await req.json()

    if (!ids || !Array.isArray(ids)) {
      return NextResponse.json(
        { error: 'Invalid request body' },
        { status: 400 }
      )
    }

    // Delete items
    await prisma.wardrobeItem.deleteMany({
      where: {
        id: {
          in: ids,
        },
        userId: session.user.id, // Ensure user owns the items
      },
    })

    return NextResponse.json({ message: 'Items deleted successfully' })
  } catch (error) {
    console.error('Bulk delete error:', error)
    return NextResponse.json(
      { error: 'Failed to delete items' },
      { status: 500 }
    )
  }
}
