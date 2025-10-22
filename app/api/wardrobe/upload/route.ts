import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'
import { uploadImage, validateImage } from '@/lib/storage'
import {
  analyzeClothingImage,
  isVisionAPIConfigured,
} from '@/lib/api-clients/vision'

export async function POST(req: NextRequest) {
  try {
    // Authenticate
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Parse form data
    const formData = await req.formData()
    const file = formData.get('file') as File
    const category = formData.get('category') as string
    const color = formData.get('color') as string
    const tags = formData.get('tags') as string

    // Validate file
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    const validation = validateImage(file)
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 })
    }

    // Convert file to buffer for Vision API
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    // Analyze image with Vision API (if configured)
    let visionAnalysis = null
    if (isVisionAPIConfigured()) {
      try {
        visionAnalysis = await analyzeClothingImage(buffer)
        console.log('Vision API analysis:', visionAnalysis)
      } catch (error) {
        console.error('Vision API analysis failed:', error)
        // Continue without Vision API data
      }
    }

    // Upload and process image
    const uploadResult = await uploadImage(file, 'wardrobe')

    // Parse user-provided metadata
    const colorArray = color ? color.split(',').map((c) => c.trim()) : []
    const tagsArray = tags ? tags.split(',').map((t) => t.trim()) : []

    // Merge user input with Vision API results
    const finalCategory = category || visionAnalysis?.detectedCategory || 'other'
    const finalColors = colorArray.length > 0 ? colorArray : visionAnalysis?.colors || []
    const finalTags = [
      ...tagsArray,
      ...(visionAnalysis?.attributes || []),
    ].filter((tag, index, self) => self.indexOf(tag) === index) // Remove duplicates

    // Auto-detect season based on attributes
    const autoSeason = detectSeason(finalTags, visionAnalysis?.patterns || [])

    // Auto-detect occasion based on attributes
    const autoOccasion = detectOccasion(finalTags, finalCategory)

    // Create wardrobe item with enriched data
    const wardrobeItem = await prisma.wardrobeItem.create({
      data: {
        userId: session.user.id,
        imageUrl: uploadResult.url,
        thumbnailUrl: uploadResult.thumbnailUrl,
        category: finalCategory,
        color: finalColors,
        tags: finalTags,
        pattern: visionAnalysis?.patterns?.[0] || null,
        season: autoSeason,
        occasion: autoOccasion,
        metadata: visionAnalysis ? {
          visionAPI: {
            confidence: visionAnalysis.confidence,
            detectedAt: new Date().toISOString(),
          },
        } : null,
      },
    })

    return NextResponse.json({
      ...wardrobeItem,
      aiEnhanced: !!visionAnalysis,
      confidence: visionAnalysis?.confidence || 0,
    }, { status: 201 })
  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json(
      { error: 'Failed to upload image' },
      { status: 500 }
    )
  }
}

/**
 * Detect suitable seasons based on tags and patterns
 */
function detectSeason(tags: string[], patterns: string[]): string[] {
  const seasons: string[] = []
  const tagStr = tags.join(' ').toLowerCase()

  if (tagStr.includes('heavy') || tagStr.includes('wool') || tagStr.includes('coat')) {
    seasons.push('winter')
  }
  if (tagStr.includes('light') || tagStr.includes('cotton') || tagStr.includes('shorts')) {
    seasons.push('summer')
  }
  if (tagStr.includes('jacket') || tagStr.includes('cardigan')) {
    seasons.push('spring', 'fall')
  }

  // Default to all seasons if nothing specific detected
  return seasons.length > 0 ? seasons : ['all-season']
}

/**
 * Detect suitable occasions based on tags and category
 */
function detectOccasion(tags: string[], category: string): string[] {
  const occasions: string[] = []
  const tagStr = tags.join(' ').toLowerCase()

  if (tagStr.includes('formal') || tagStr.includes('elegant') || category === 'dress') {
    occasions.push('formal')
  }
  if (tagStr.includes('casual') || tagStr.includes('comfortable')) {
    occasions.push('casual')
  }
  if (tagStr.includes('sporty') || tagStr.includes('athletic')) {
    occasions.push('sport')
  }

  // Default to casual if nothing detected
  return occasions.length > 0 ? occasions : ['casual']
}
