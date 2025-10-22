// Wardrobe Types
export type ClothingCategory =
  | 'shirt'
  | 'pants'
  | 'dress'
  | 'shoes'
  | 'outerwear'
  | 'accessories'
  | 'skirt'
  | 'shorts'
  | 'jacket'

export type Season = 'spring' | 'summer' | 'fall' | 'winter' | 'all-season'

export type Occasion =
  | 'casual'
  | 'formal'
  | 'sport'
  | 'party'
  | 'work'
  | 'date'
  | 'beach'
  | 'outdoor'

export type Pattern =
  | 'solid'
  | 'striped'
  | 'floral'
  | 'checkered'
  | 'polka-dot'
  | 'geometric'
  | 'animal-print'

export interface WardrobeItemData {
  id: string
  imageUrl: string
  thumbnailUrl?: string | null
  category: string
  subCategory?: string | null
  color: string[]
  pattern?: string | null
  brand?: string | null
  tags: string[]
  season: string[]
  occasion: string[]
  isFavorite: boolean
  timesWorn: number
  lastWorn?: Date | null
  createdAt: Date
  updatedAt: Date
}

// Outfit Types
export interface OutfitRecommendationData {
  id: string
  occasion: string
  weather?: WeatherData | null
  temperature?: number | null
  stylingTips?: string | null
  rating?: number | null
  worn: boolean
  wornDate?: Date | null
  generatedAt: Date
  items: OutfitItemData[]
}

export interface OutfitItemData {
  id: string
  position: string
  wardrobeItem: WardrobeItemData
}

// Weather Types
export interface WeatherData {
  temp: number
  feels_like: number
  temp_min: number
  temp_max: number
  humidity: number
  condition: string
  description: string
  icon: string
  windSpeed: number
  city: string
}

// AI Response Types
export interface AIOutfitResponse {
  outfit: {
    top?: string
    bottom?: string
    shoes?: string
    outerwear?: string
    accessories?: string[]
  }
  styling_tips: string
  missing_item?: {
    type: string
    description: string
    search_terms: string
  }
}

// Vision API Types
export interface VisionAPIResponse {
  labels: Array<{
    description: string
    score: number
  }>
  colors: Array<{
    color: {
      red: number
      green: number
      blue: number
    }
    score: number
    pixelFraction: number
  }>
  objects?: Array<{
    name: string
    score: number
  }>
}

// Subscription Types
export type SubscriptionStatus =
  | 'active'
  | 'canceled'
  | 'past_due'
  | 'trialing'
  | 'incomplete'

export type SubscriptionPlan = 'free' | 'premium'

export interface SubscriptionData {
  id: string
  plan: SubscriptionPlan
  status: SubscriptionStatus
  currentPeriodStart?: Date | null
  currentPeriodEnd?: Date | null
  cancelAtPeriodEnd: boolean
}

// API Response Types
export interface APIResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

// Form Types
export interface RegisterFormData {
  name: string
  email: string
  password: string
  confirmPassword: string
}

export interface LoginFormData {
  email: string
  password: string
}

export interface ProfileFormData {
  name: string
  email: string
  stylePrefs: string[]
  location?: {
    city: string
    country: string
  }
}
