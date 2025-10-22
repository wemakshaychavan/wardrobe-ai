import vision from '@google-cloud/vision'

export interface ClothingAnalysis {
  detectedCategory: string | null
  colors: string[]
  patterns: string[]
  attributes: string[]
  confidence: number
}

/**
 * Analyze clothing image with Google Vision API
 * Extracts: category, colors, patterns, attributes
 */
export async function analyzeClothingImage(
  imageBuffer: Buffer
): Promise<ClothingAnalysis> {
  // Check if API key is configured
  const apiKey = process.env.GOOGLE_VISION_API_KEY

  if (!apiKey) {
    console.warn('Google Vision API key not configured, using fallback')
    return fallbackAnalysis()
  }

  try {
    // Initialize Vision client
    const client = new vision.ImageAnnotatorClient({
      apiKey: apiKey,
    })

    // Perform multiple detection types
    const [result] = await client.annotateImage({
      image: { content: imageBuffer.toString('base64') },
      features: [
        { type: 'LABEL_DETECTION', maxResults: 15 },
        { type: 'IMAGE_PROPERTIES', maxResults: 5 },
        { type: 'OBJECT_LOCALIZATION', maxResults: 10 },
      ],
    })

    // Extract and process results
    const labels = result.labelAnnotations || []
    const properties = result.imagePropertiesAnnotation
    const objects = result.localizedObjectAnnotations || []

    // Detect category from labels and objects
    const category = detectCategory(labels, objects)

    // Extract dominant colors
    const colors = extractColors(properties)

    // Detect patterns
    const patterns = detectPatterns(labels)

    // Extract other attributes
    const attributes = extractAttributes(labels)

    // Calculate overall confidence
    const confidence = calculateConfidence(labels)

    return {
      detectedCategory: category,
      colors,
      patterns,
      attributes,
      confidence,
    }
  } catch (error) {
    console.error('Vision API error:', error)
    return fallbackAnalysis()
  }
}

/**
 * Detect clothing category from Vision API labels and objects
 */
function detectCategory(
  labels: any[],
  objects: any[]
): string | null {
  // Category mapping
  const categoryMap: Record<string, string[]> = {
    shirt: ['shirt', 't-shirt', 'top', 'blouse', 'polo', 'jersey', 'tee'],
    pants: ['pants', 'trousers', 'jeans', 'slacks', 'khakis'],
    dress: ['dress', 'gown', 'frock'],
    shoes: ['shoe', 'sneaker', 'boot', 'footwear', 'sandal', 'heel'],
    outerwear: ['jacket', 'coat', 'sweater', 'hoodie', 'cardigan', 'blazer'],
    accessories: ['hat', 'cap', 'bag', 'belt', 'scarf', 'glasses', 'watch'],
    shorts: ['shorts', 'short'],
    skirt: ['skirt', 'mini skirt', 'midi skirt'],
  }

  // Check objects first (more specific)
  for (const obj of objects) {
    const name = obj.name?.toLowerCase() || ''
    for (const [category, keywords] of Object.entries(categoryMap)) {
      if (keywords.some((kw) => name.includes(kw))) {
        return category
      }
    }
  }

  // Then check labels
  for (const label of labels) {
    const description = label.description?.toLowerCase() || ''
    for (const [category, keywords] of Object.entries(categoryMap)) {
      if (keywords.some((kw) => description.includes(kw))) {
        return category
      }
    }
  }

  return null
}

/**
 * Extract dominant colors from image properties
 */
function extractColors(properties: any): string[] {
  if (!properties?.dominantColors?.colors) return []

  const colorMap: Record<string, string> = {
    black: 'black',
    white: 'white',
    gray: 'gray',
    grey: 'gray',
    red: 'red',
    blue: 'blue',
    green: 'green',
    yellow: 'yellow',
    orange: 'orange',
    purple: 'purple',
    pink: 'pink',
    brown: 'brown',
    beige: 'beige',
    navy: 'navy',
    maroon: 'maroon',
  }

  return properties.dominantColors.colors
    .slice(0, 3)
    .map((c: any) => {
      const { red, green, blue } = c.color
      return rgbToColorName(red, green, blue, colorMap)
    })
    .filter((c: string) => c)
}

/**
 * Convert RGB to color name
 */
function rgbToColorName(r: number, g: number, b: number, colorMap: Record<string, string>): string {
  // Simple color detection
  if (r < 50 && g < 50 && b < 50) return colorMap.black
  if (r > 200 && g > 200 && b > 200) return colorMap.white
  if (Math.abs(r - g) < 20 && Math.abs(g - b) < 20) return colorMap.gray
  if (r > g && r > b) return colorMap.red
  if (b > r && b > g) return colorMap.blue
  if (g > r && g > b) return colorMap.green
  if (r > 150 && g > 100 && b < 100) return colorMap.orange
  if (r > 150 && g < 100 && b > 100) return colorMap.purple
  if (r > 100 && g < 100 && b < 100) return colorMap.brown
  return 'multicolor'
}

/**
 * Detect patterns from labels
 */
function detectPatterns(labels: any[]): string[] {
  const patterns: string[] = []
  const patternKeywords = [
    'striped',
    'floral',
    'checkered',
    'plaid',
    'polka dot',
    'geometric',
    'paisley',
    'animal print',
    'camouflage',
    'solid',
  ]

  for (const label of labels) {
    const description = label.description?.toLowerCase() || ''
    for (const pattern of patternKeywords) {
      if (description.includes(pattern) && !patterns.includes(pattern)) {
        patterns.push(pattern)
      }
    }
  }

  return patterns.length > 0 ? patterns : ['solid']
}

/**
 * Extract clothing attributes
 */
function extractAttributes(labels: any[]): string[] {
  const attributes: string[] = []
  const attributeKeywords = [
    'casual',
    'formal',
    'vintage',
    'modern',
    'sporty',
    'elegant',
    'comfortable',
    'fitted',
    'loose',
    'cotton',
    'denim',
    'leather',
    'silk',
    'wool',
  ]

  for (const label of labels) {
    const description = label.description?.toLowerCase() || ''
    for (const attr of attributeKeywords) {
      if (description.includes(attr) && !attributes.includes(attr)) {
        attributes.push(attr)
      }
    }
  }

  return attributes
}

/**
 * Calculate overall confidence score
 */
function calculateConfidence(labels: any[]): number {
  if (labels.length === 0) return 0
  const avgScore = labels.reduce((sum, l) => sum + (l.score || 0), 0) / labels.length
  return Math.round(avgScore * 100)
}

/**
 * Fallback analysis when API is not configured
 */
function fallbackAnalysis(): ClothingAnalysis {
  return {
    detectedCategory: null,
    colors: [],
    patterns: [],
    attributes: [],
    confidence: 0,
  }
}

/**
 * Check if Vision API is configured
 */
export function isVisionAPIConfigured(): boolean {
  return !!process.env.GOOGLE_VISION_API_KEY
}
