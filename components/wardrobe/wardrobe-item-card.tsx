'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, Trash2, Edit } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import type { WardrobeItemData } from '@/types'

interface WardrobeItemCardProps {
  item: WardrobeItemData
  onDelete?: (id: string) => void
  onToggleFavorite?: (id: string, isFavorite: boolean) => void
}

export function WardrobeItemCard({
  item,
  onDelete,
  onToggleFavorite,
}: WardrobeItemCardProps) {
  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (onDelete && confirm('Are you sure you want to delete this item?')) {
      onDelete(item.id)
    }
  }

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (onToggleFavorite) {
      onToggleFavorite(item.id, !item.isFavorite)
    }
  }

  return (
    <Link href={`/wardrobe/${item.id}`}>
      <Card className="group overflow-hidden hover:shadow-lg transition-shadow">
        {/* Image */}
        <div className="relative aspect-square bg-slate-100">
          <Image
            src={item.thumbnailUrl || item.imageUrl}
            alt={item.category}
            fill
            className="object-cover"
          />

          {/* Overlay actions */}
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <Button
              size="icon"
              variant="secondary"
              onClick={handleToggleFavorite}
              className="rounded-full"
            >
              <Heart
                className={`w-4 h-4 ${
                  item.isFavorite ? 'fill-red-500 text-red-500' : ''
                }`}
              />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="rounded-full"
            >
              <Edit className="w-4 h-4" />
            </Button>
            <Button
              size="icon"
              variant="destructive"
              onClick={handleDelete}
              className="rounded-full"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>

          {/* Favorite badge */}
          {item.isFavorite && (
            <div className="absolute top-2 right-2 bg-white rounded-full p-1.5 shadow-lg">
              <Heart className="w-4 h-4 fill-red-500 text-red-500" />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-slate-900 capitalize">
              {item.category}
            </h3>
            {item.brand && (
              <span className="text-xs text-slate-500 uppercase">
                {item.brand}
              </span>
            )}
          </div>

          {/* Colors */}
          {item.color.length > 0 && (
            <div className="flex gap-1 mb-2">
              {item.color.slice(0, 3).map((color, index) => (
                <div
                  key={index}
                  className="text-xs px-2 py-1 bg-slate-100 rounded-full text-slate-700"
                >
                  {color}
                </div>
              ))}
              {item.color.length > 3 && (
                <div className="text-xs px-2 py-1 bg-slate-100 rounded-full text-slate-700">
                  +{item.color.length - 3}
                </div>
              )}
            </div>
          )}

          {/* Tags */}
          {item.tags.length > 0 && (
            <div className="flex gap-1 flex-wrap">
              {item.tags.slice(0, 2).map((tag, index) => (
                <span
                  key={index}
                  className="text-xs px-2 py-0.5 bg-slate-50 border border-slate-200 rounded text-slate-600"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Stats */}
          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Worn {item.timesWorn} times</span>
            {item.lastWorn && (
              <span>
                Last: {new Date(item.lastWorn).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>
      </Card>
    </Link>
  )
}
