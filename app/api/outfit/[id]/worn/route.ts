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

    // Check if outfit exists and belongs to user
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

    if (!outfit) {
      return NextResponse.json({ error: 'Outfit not found' }, { status: 404 })
    }

    if (outfit.userId !== session.user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    // Update outfit as worn
    const updatedOutfit = await prisma.outfitRecommendation.update({
      where: { id },
      data: { worn: true },
    })

    // Update timesWorn and lastWorn for each wardrobe item in the outfit
    const updatePromises = outfit.items.map((item: { wardrobeItemId: string }) =>
      prisma.wardrobeItem.update({
        where: { id: item.wardrobeItemId },
        data: {
          timesWorn: { increment: 1 },
          lastWorn: new Date(),
        },
      })
    )

    await Promise.all(updatePromises)

    return NextResponse.json({
      success: true,
      worn: updatedOutfit.worn,
    })
  } catch (error) {
    console.error('Error marking outfit as worn:', error)
    return NextResponse.json(
      { error: 'Failed to mark outfit as worn' },
      { status: 500 }
    )
  }
}
