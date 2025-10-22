'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { ThumbsUp, ThumbsDown } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface OutfitRatingClientProps {
  outfitId: string
  currentRating: number | null
}

export function OutfitRatingClient({ outfitId, currentRating }: OutfitRatingClientProps) {
  const router = useRouter()
  const [rating, setRating] = useState<number | null>(currentRating)
  const [loading, setLoading] = useState(false)

  const handleRating = async (value: number) => {
    setLoading(true)

    try {
      const response = await fetch(`/api/outfit/${outfitId}/rate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ rating: value }),
      })

      if (!response.ok) {
        throw new Error('Failed to rate outfit')
      }

      setRating(value)
      router.refresh()
    } catch (error) {
      console.error('Error rating outfit:', error)
      alert('Failed to save rating. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-slate-600 mr-2">Rate this outfit:</span>
      <Button
        variant={rating === 1 ? 'default' : 'outline'}
        size="sm"
        onClick={() => handleRating(1)}
        disabled={loading}
        className={rating === 1 ? 'bg-green-600 hover:bg-green-700' : ''}
      >
        <ThumbsUp className="w-4 h-4 mr-1" />
        {rating === 1 ? 'Liked' : 'Like'}
      </Button>
      <Button
        variant={rating === -1 ? 'default' : 'outline'}
        size="sm"
        onClick={() => handleRating(-1)}
        disabled={loading}
        className={rating === -1 ? 'bg-red-600 hover:bg-red-700' : ''}
      >
        <ThumbsDown className="w-4 h-4 mr-1" />
        {rating === -1 ? 'Disliked' : 'Dislike'}
      </Button>
    </div>
  )
}

interface MarkAsWornClientProps {
  outfitId: string
  isWorn: boolean
}

export function MarkAsWornClient({ outfitId, isWorn }: MarkAsWornClientProps) {
  const router = useRouter()
  const [worn, setWorn] = useState(isWorn)
  const [loading, setLoading] = useState(false)

  const handleMarkAsWorn = async () => {
    setLoading(true)

    try {
      const response = await fetch(`/api/outfit/${outfitId}/worn`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      })

      if (!response.ok) {
        throw new Error('Failed to mark outfit as worn')
      }

      setWorn(true)
      router.refresh()
    } catch (error) {
      console.error('Error marking outfit as worn:', error)
      alert('Failed to mark outfit as worn. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button
      variant={worn ? 'default' : 'outline'}
      disabled={worn || loading}
      onClick={handleMarkAsWorn}
    >
      {loading ? 'Saving...' : worn ? '✓ Marked as Worn' : 'Mark as Worn'}
    </Button>
  )
}
