'use client'

import Image from 'next/image'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Star, ThumbsUp, ThumbsDown, Share2 } from 'lucide-react'

interface OutfitItem {
  position: string
  wardrobeItem: {
    id: string
    imageUrl: string
    category: string
    color: string[]
    brand?: string | null
  }
}

interface OutfitDisplayProps {
  outfit: {
    id: string
    occasion: string
    stylingTips?: string | null
    rating?: number | null
    generatedAt: Date
    items: OutfitItem[]
  }
  weather?: {
    temp: number
    condition: string
    icon: string
    city: string
  } | null
  onRate?: (rating: number) => void
  onWear?: () => void
}

export function OutfitDisplay({ outfit, weather, onRate, onWear }: OutfitDisplayProps) {
  // Group items by position
  const itemsByPosition = outfit.items.reduce((acc, item) => {
    acc[item.position] = item.wardrobeItem
    return acc
  }, {} as Record<string, any>)

  const handleThumbsUp = () => onRate?.(5)
  const handleThumbsDown = () => onRate?.(1)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold capitalize">{outfit.occasion}</h2>
          <p className="text-sm text-slate-500">
            Generated {new Date(outfit.generatedAt).toLocaleDateString()}
          </p>
        </div>
        {weather && (
          <div className="flex items-center gap-2 text-sm">
            <img
              src={`https://openweathermap.org/img/wn/${weather.icon}.png`}
              alt={weather.condition}
              className="w-10 h-10"
            />
            <div>
              <p className="font-semibold">{weather.temp}°F</p>
              <p className="text-slate-500">{weather.city}</p>
            </div>
          </div>
        )}
      </div>

      {/* Outfit Items Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Top */}
        {itemsByPosition.top && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-slate-500">Top</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative aspect-square rounded-lg overflow-hidden bg-slate-100">
                <Image
                  src={itemsByPosition.top.imageUrl}
                  alt={itemsByPosition.top.category}
                  fill
                  className="object-cover"
                />
              </div>
              <p className="mt-2 text-sm font-medium capitalize">
                {itemsByPosition.top.category}
              </p>
              <p className="text-xs text-slate-500">
                {itemsByPosition.top.color.join(', ')}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Bottom */}
        {itemsByPosition.bottom && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-slate-500">Bottom</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative aspect-square rounded-lg overflow-hidden bg-slate-100">
                <Image
                  src={itemsByPosition.bottom.imageUrl}
                  alt={itemsByPosition.bottom.category}
                  fill
                  className="object-cover"
                />
              </div>
              <p className="mt-2 text-sm font-medium capitalize">
                {itemsByPosition.bottom.category}
              </p>
              <p className="text-xs text-slate-500">
                {itemsByPosition.bottom.color.join(', ')}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Shoes */}
        {itemsByPosition.shoes && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-slate-500">Shoes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative aspect-square rounded-lg overflow-hidden bg-slate-100">
                <Image
                  src={itemsByPosition.shoes.imageUrl}
                  alt={itemsByPosition.shoes.category}
                  fill
                  className="object-cover"
                />
              </div>
              <p className="mt-2 text-sm font-medium capitalize">
                {itemsByPosition.shoes.category}
              </p>
              <p className="text-xs text-slate-500">
                {itemsByPosition.shoes.color.join(', ')}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Outerwear */}
        {itemsByPosition.outerwear && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-slate-500">Outerwear</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative aspect-square rounded-lg overflow-hidden bg-slate-100">
                <Image
                  src={itemsByPosition.outerwear.imageUrl}
                  alt={itemsByPosition.outerwear.category}
                  fill
                  className="object-cover"
                />
              </div>
              <p className="mt-2 text-sm font-medium capitalize">
                {itemsByPosition.outerwear.category}
              </p>
              <p className="text-xs text-slate-500">
                {itemsByPosition.outerwear.color.join(', ')}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Accessories */}
        {outfit.items.filter(i => i.position === 'accessory').map((item) => (
          <Card key={item.wardrobeItem.id}>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-slate-500">Accessory</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative aspect-square rounded-lg overflow-hidden bg-slate-100">
                <Image
                  src={item.wardrobeItem.imageUrl}
                  alt={item.wardrobeItem.category}
                  fill
                  className="object-cover"
                />
              </div>
              <p className="mt-2 text-sm font-medium capitalize">
                {item.wardrobeItem.category}
              </p>
              <p className="text-xs text-slate-500">
                {item.wardrobeItem.color.join(', ')}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Styling Tips */}
      {outfit.stylingTips && (
        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-lg">Styling Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-700">{outfit.stylingTips}</p>
          </CardContent>
        </Card>
      )}

      {/* Actions */}
      <div className="flex gap-3 flex-wrap">
        {onRate && (
          <>
            <Button
              variant="outline"
              size="lg"
              onClick={handleThumbsUp}
              className="flex-1"
            >
              <ThumbsUp className="w-4 h-4 mr-2" />
              Love It
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={handleThumbsDown}
              className="flex-1"
            >
              <ThumbsDown className="w-4 h-4 mr-2" />
              Not For Me
            </Button>
          </>
        )}
        {onWear && (
          <Button
            size="lg"
            onClick={onWear}
            className="flex-1"
          >
            <Star className="w-4 h-4 mr-2" />
            Mark as Worn
          </Button>
        )}
        <Button variant="outline" size="lg">
          <Share2 className="w-4 h-4 mr-2" />
          Share
        </Button>
      </div>

      {/* Rating Display */}
      {outfit.rating && (
        <div className="text-center text-sm text-slate-500">
          You rated this outfit: {outfit.rating}/5 stars
        </div>
      )}
    </div>
  )
}
