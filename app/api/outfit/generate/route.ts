import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'
import {
  generateOutfitRecommendation,
  isOpenAIConfigured,
} from '@/lib/api-clients/openai'
import { getCurrentWeather } from '@/lib/api-clients/weather'
import { z } from 'zod'

const generateSchema = z.object({
  occasion: z.string().min(1, 'Occasion is required'),
  city: z.string().optional(),
  useWeather: z.boolean().optional().default(true),
})

export async function POST(req: NextRequest) {
  try {
    // Authenticate
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check if OpenAI is configured
    if (!isOpenAIConfigured()) {
      return NextResponse.json(
        {
          error:
            'AI outfit generation not configured. Please add OPENAI_API_KEY to environment variables.',
        },
        { status: 503 }
      )
    }

    // Parse and validate request
    const body = await req.json()
    const validated = generateSchema.parse(body)
    const { occasion, city, useWeather } = validated

    // Get user's wardrobe items
    const wardrobeItems = await prisma.wardrobeItem.findMany({
      where: {
        userId: session.user.id,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    if (wardrobeItems.length === 0) {
      return NextResponse.json(
        {
          error: 'No wardrobe items found. Please add some clothing items first.',
        },
        { status: 400 }
      )
    }

    // Get weather data if requested
    let weather = null
    if (useWeather && city) {
      try {
        weather = await getCurrentWeather(city)
      } catch (error) {
        console.warn('Failed to fetch weather, continuing without it')
      }
    }

    // Get user's style preferences
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { stylePrefs: true },
    })

    // Generate outfit with OpenAI
    const generatedOutfit = await generateOutfitRecommendation({
      wardrobeItems,
      occasion,
      weather: weather || undefined,
      stylePrefs: user?.stylePrefs || undefined,
    })

    // Save recommendation to database
    const recommendation = await prisma.outfitRecommendation.create({
      data: {
        userId: session.user.id,
        occasion,
        weather: weather || undefined,
        temperature: weather?.temp || null,
        aiPrompt: `Generate outfit for ${occasion}${weather ? ` in ${weather.temp}°F ${weather.condition}` : ''}`,
        aiResponse: JSON.stringify(generatedOutfit),
        stylingTips: generatedOutfit.stylingTips,
      },
    })

    // Create outfit items (relationships)
    const outfitItemsData = []

    if (generatedOutfit.items.top) {
      outfitItemsData.push({
        outfitId: recommendation.id,
        wardrobeItemId: generatedOutfit.items.top,
        position: 'top',
      })
    }

    if (generatedOutfit.items.bottom) {
      outfitItemsData.push({
        outfitId: recommendation.id,
        wardrobeItemId: generatedOutfit.items.bottom,
        position: 'bottom',
      })
    }

    if (generatedOutfit.items.shoes) {
      outfitItemsData.push({
        outfitId: recommendation.id,
        wardrobeItemId: generatedOutfit.items.shoes,
        position: 'shoes',
      })
    }

    if (generatedOutfit.items.outerwear) {
      outfitItemsData.push({
        outfitId: recommendation.id,
        wardrobeItemId: generatedOutfit.items.outerwear,
        position: 'outerwear',
      })
    }

    if (generatedOutfit.items.accessories) {
      for (const accessoryId of generatedOutfit.items.accessories) {
        outfitItemsData.push({
          outfitId: recommendation.id,
          wardrobeItemId: accessoryId,
          position: 'accessory',
        })
      }
    }

    // Save outfit items
    if (outfitItemsData.length > 0) {
      await prisma.outfitItem.createMany({
        data: outfitItemsData,
      })
    }

    // Fetch complete recommendation with items
    const completeRecommendation = await prisma.outfitRecommendation.findUnique({
      where: { id: recommendation.id },
      include: {
        items: {
          include: {
            wardrobeItem: true,
          },
        },
      },
    })

    return NextResponse.json({
      ...completeRecommendation,
      generatedOutfit,
      weather,
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.issues[0].message },
        { status: 400 }
      )
    }

    console.error('Outfit generation error:', error)
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : 'Failed to generate outfit recommendation',
      },
      { status: 500 }
    )
  }
}
