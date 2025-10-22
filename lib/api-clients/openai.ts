import OpenAI from 'openai'
import type { WardrobeItemData } from '@/types'

export interface OutfitGenerationParams {
  wardrobeItems: WardrobeItemData[]
  occasion: string
  weather?: {
    temp: number
    condition: string
    description: string
  }
  stylePrefs?: string[]
}

export interface GeneratedOutfit {
  items: {
    top?: string
    bottom?: string
    shoes?: string
    outerwear?: string
    accessories?: string[]
  }
  stylingTips: string
  reasoning: string
  missingItem?: {
    type: string
    description: string
    searchTerms: string
  }
}

/**
 * Generate outfit recommendation using OpenAI GPT-4
 */
export async function generateOutfitRecommendation(
  params: OutfitGenerationParams
): Promise<GeneratedOutfit> {
  const apiKey = process.env.OPENAI_API_KEY

  if (!apiKey) {
    throw new Error('OpenAI API key not configured')
  }

  const openai = new OpenAI({ apiKey })

  // Build the prompt
  const prompt = buildOutfitPrompt(params)

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `You are an expert fashion stylist with years of experience in personal styling.
You help people create amazing outfits from their existing wardrobe.
You consider weather, occasion, personal style, and color coordination.
Always respond in valid JSON format.`,
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.8, // Creative but not too random
      max_tokens: 1000,
      response_format: { type: 'json_object' },
    })

    const content = response.choices[0].message.content
    if (!content) {
      throw new Error('No response from OpenAI')
    }

    const result = JSON.parse(content)
    return result as GeneratedOutfit
  } catch (error) {
    console.error('OpenAI API error:', error)
    throw new Error('Failed to generate outfit recommendation')
  }
}

/**
 * Build the prompt for outfit generation
 */
function buildOutfitPrompt(params: OutfitGenerationParams): string {
  const { wardrobeItems, occasion, weather, stylePrefs } = params

  // Group items by category
  const itemsByCategory = groupItemsByCategory(wardrobeItems)

  // Build wardrobe description
  const wardrobeDescription = Object.entries(itemsByCategory)
    .map(([category, items]) => {
      const itemList = items
        .map(
          (item) =>
            `- ID: ${item.id}, Colors: ${item.color.join(', ')}, ${
              item.pattern ? `Pattern: ${item.pattern}, ` : ''
            }Tags: ${item.tags.join(', ')}`
        )
        .join('\n  ')
      return `${category.toUpperCase()}:\n  ${itemList}`
    })
    .join('\n\n')

  const prompt = `Create a complete outfit recommendation based on the following:

WARDROBE ITEMS:
${wardrobeDescription}

OCCASION: ${occasion}

${
  weather
    ? `WEATHER: ${weather.temp}°F, ${weather.condition} (${weather.description})`
    : 'WEATHER: Not provided'
}

${stylePrefs && stylePrefs.length > 0 ? `STYLE PREFERENCES: ${stylePrefs.join(', ')}` : ''}

Please create an outfit that:
1. Matches the occasion
2. Works well with the current weather
3. Has good color coordination
4. Reflects the user's style preferences
5. Uses items from their existing wardrobe

Return a JSON object with this exact structure:
{
  "items": {
    "top": "item_id or null",
    "bottom": "item_id or null",
    "shoes": "item_id or null",
    "outerwear": "item_id or null (only if weather requires)",
    "accessories": ["item_id"] or []
  },
  "stylingTips": "2-3 sentences with styling advice for this outfit",
  "reasoning": "Brief explanation of why this outfit works for the occasion and weather",
  "missingItem": {
    "type": "category",
    "description": "what item would enhance this wardrobe",
    "searchTerms": "search terms for finding this item"
  } or null
}

IMPORTANT:
- Only use item IDs that actually exist in the wardrobe above
- If no suitable item exists for a category, use null
- Be creative but practical
- Consider color combinations
- Match formality to occasion`

  return prompt
}

/**
 * Group wardrobe items by category
 */
function groupItemsByCategory(
  items: WardrobeItemData[]
): Record<string, WardrobeItemData[]> {
  const grouped: Record<string, WardrobeItemData[]> = {}

  for (const item of items) {
    const category = item.category
    if (!grouped[category]) {
      grouped[category] = []
    }
    grouped[category].push(item)
  }

  return grouped
}

/**
 * Check if OpenAI API is configured
 */
export function isOpenAIConfigured(): boolean {
  return !!process.env.OPENAI_API_KEY
}

/**
 * Generate quick outfit suggestion (simpler, faster)
 * Uses GPT-3.5 for lower cost
 */
export async function generateQuickOutfit(
  params: OutfitGenerationParams
): Promise<GeneratedOutfit> {
  const apiKey = process.env.OPENAI_API_KEY

  if (!apiKey) {
    throw new Error('OpenAI API key not configured')
  }

  const openai = new OpenAI({ apiKey })
  const prompt = buildOutfitPrompt(params)

  const response = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: [
      {
        role: 'system',
        content: 'You are a helpful fashion stylist. Create outfit recommendations in JSON format.',
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    temperature: 0.7,
    max_tokens: 800,
    response_format: { type: 'json_object' },
  })

  const content = response.choices[0].message.content
  if (!content) {
    throw new Error('No response from OpenAI')
  }

  return JSON.parse(content) as GeneratedOutfit
}
