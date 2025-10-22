import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    const { rating } = await req.json()

    // Validate rating value
    if (rating !== 1 && rating !== -1) {
      return NextResponse.json(
        { error: 'Rating must be 1 (like) or -1 (dislike)' },
        { status: 400 }
      )
    }

    // Check if outfit exists and belongs to user
    const outfit = await prisma.outfitRecommendation.findUnique({
      where: { id },
    })

    if (!outfit) {
      return NextResponse.json({ error: 'Outfit not found' }, { status: 404 })
    }

    if (outfit.userId !== session.user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    // Update rating
    const updatedOutfit = await prisma.outfitRecommendation.update({
      where: { id },
      data: { rating },
    })

    return NextResponse.json({
      success: true,
      rating: updatedOutfit.rating,
    })
  } catch (error) {
    console.error('Error rating outfit:', error)
    return NextResponse.json(
      { error: 'Failed to rate outfit' },
      { status: 500 }
    )
  }
}
